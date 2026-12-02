// Prepares ANY çifteli model from Blender, no special names needed:
//  1. finds out how the model is turned (long side = neck, wide end = body,
//     flat side = front) and turns it upright, front to the camera
//  2. creates a MORPH TARGET "BodyWide" on every part: the bowl gets wider,
//     the neck stays the same  -> used by the "Body size" slider
import * as THREE from 'three';

const smoothstep = (a, b, x) => {
	const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
	return t * t * (3 - 2 * t);
};

/** All vertex positions of the model in "model space" (sampled for speed). */
function collectPoints(root) {
	const pts = [];
	const v = new THREE.Vector3();
	root.traverse((obj) => {
		if (!obj.isMesh) return;
		const pos = obj.geometry.attributes.position;
		const step = Math.max(1, Math.floor(pos.count / 4000));
		const m = relativeMatrix(root, obj);
		for (let i = 0; i < pos.count; i += step) {
			pts.push(v.fromBufferAttribute(pos, i).applyMatrix4(m).clone());
		}
	});
	return pts;
}

/** Matrix of a part relative to the model root (ignores where the model sits in the scene). */
function relativeMatrix(root, obj) {
	return root.matrixWorld.clone().invert().multiply(obj.matrixWorld);
}

/**
 * Main directions of the point cloud (works even if the model is tilted):
 * L = along the instrument, W = across (width), D = depth.
 */
function principalAxes(points) {
	const c = new THREE.Vector3();
	for (const p of points) c.add(p);
	c.divideScalar(points.length);
	let xx = 0, xy = 0, xz = 0, yy = 0, yz = 0, zz = 0;
	for (const p of points) {
		const x = p.x - c.x, y = p.y - c.y, z = p.z - c.z;
		xx += x * x; xy += x * y; xz += x * z; yy += y * y; yz += y * z; zz += z * z;
	}
	const mul = (v) => new THREE.Vector3(
		xx * v.x + xy * v.y + xz * v.z,
		xy * v.x + yy * v.y + yz * v.z,
		xz * v.x + yz * v.y + zz * v.z
	);
	// power iteration: finds the direction with the biggest spread
	const strongest = (exclude) => {
		let v = new THREE.Vector3(0.58, 0.61, 0.54);
		for (let i = 0; i < 60; i++) {
			v = mul(v);
			for (const e of exclude) v.addScaledVector(e, -v.dot(e));
			v.normalize();
		}
		return v;
	};
	const L = strongest([]);
	const W = strongest([L]);
	const D = new THREE.Vector3().crossVectors(L, W).normalize();
	return { c, L, W, D };
}

/**
 * Returns a rotation (Quaternion) that stands the instrument upright:
 * neck up (+Y), width along X, front (strings) towards +Z.
 */
function findOrientation(points) {
	const { c, L, W, D } = principalAxes(points);
	const rel = new THREE.Vector3();
	const along = (p) => rel.subVectors(p, c).dot(L);
	let min = Infinity, max = -Infinity;
	for (const p of points) {
		const a = along(p);
		min = Math.min(min, a);
		max = Math.max(max, a);
	}
	const len = max - min;

	// which end is the body? -> the end that is wider
	let lowW = 0, highW = 0;
	for (const p of points) {
		const t = (along(p) - min) / len;
		const w = Math.abs(rel.subVectors(p, c).dot(W));
		if (t < 0.3) lowW = Math.max(lowW, w);
		if (t > 0.7) highW = Math.max(highW, w);
	}
	const up = L.clone().multiplyScalar(lowW >= highW ? 1 : -1);

	// which side is the front? -> the back of the bowl bulges further
	// away from the neck than the flat soundboard does
	let neckD = 0, n = 0, dMin = Infinity, dMax = -Infinity;
	for (const p of points) {
		let t = (along(p) - min) / len;
		if (lowW < highW) t = 1 - t;
		const d = rel.subVectors(p, c).dot(D);
		if (t > 0.5 && t < 0.8) { neckD += d; n++; }
		if (t < 0.35) { dMin = Math.min(dMin, d); dMax = Math.max(dMax, d); }
	}
	neckD = n ? neckD / n : 0;
	const front = D.clone().multiplyScalar(dMax - neckD > neckD - dMin ? -1 : 1);

	// build the rotation: (side, up, front) -> (X, Y, Z)
	const side = new THREE.Vector3().crossVectors(up, front);
	const m = new THREE.Matrix4().makeBasis(side, up, front);
	return new THREE.Quaternion().setFromRotationMatrix(m).invert();
}

/**
 * Adds a morph target to every mesh: the lower ~35 % (the bowl) gets up to
 * 30 % wider, the neck and head stay as they are.
 */
function addBodyMorph(root, rotation) {
	const toUpright = new THREE.Matrix4().makeRotationFromQuaternion(rotation);
	const meshes = [];
	root.traverse((o) => o.isMesh && meshes.push(o));

	// size of the upright model
	const box = new THREE.Box3();
	const v = new THREE.Vector3();
	for (const mesh of meshes) {
		const pos = mesh.geometry.attributes.position;
		const toU = toUpright.clone().multiply(relativeMatrix(root, mesh));
		for (let i = 0; i < pos.count; i++) box.expandByPoint(v.fromBufferAttribute(pos, i).applyMatrix4(toU));
	}
	const minY = box.min.y;
	const height = box.max.y - box.min.y;
	const centerX = (box.min.x + box.max.x) / 2;
	const centerZ = (box.min.z + box.max.z) / 2;

	for (const mesh of meshes) {
		const geo = mesh.geometry.clone(); // parts can share geometry -> own copy
		const pos = geo.attributes.position;
		const toU = toUpright.clone().multiply(relativeMatrix(root, mesh));
		const fromU = toU.clone().invert();
		const wide = new Float32Array(pos.count * 3);

		for (let i = 0; i < pos.count; i++) {
			v.fromBufferAttribute(pos, i).applyMatrix4(toU);
			const t = (v.y - minY) / height; // 0 = bottom, 1 = top
			const f = 1 - smoothstep(0.2, 0.4, t); // 1 on the bowl, 0 on the neck
			v.x = centerX + (v.x - centerX) * (1 + 0.3 * f);
			v.z = centerZ + (v.z - centerZ) * (1 + 0.12 * f);
			v.applyMatrix4(fromU);
			wide[i * 3] = v.x;
			wide[i * 3 + 1] = v.y;
			wide[i * 3 + 2] = v.z;
		}
		geo.morphAttributes = { position: [new THREE.BufferAttribute(wide, 3)] };
		geo.morphTargetsRelative = false;
		mesh.geometry = geo;
		mesh.updateMorphTargets();
	}
	return box;
}

/**
 * Runs everything. Returns the rotation that stands the model upright
 * and the size box of the upright model.
 */
export function prepareModel(root) {
	root.updateWorldMatrix(true, true);
	const rotation = findOrientation(collectPoints(root));
	const box = addBodyMorph(root, rotation);
	return { rotation, box };
}
