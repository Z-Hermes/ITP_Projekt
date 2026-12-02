// Makes every material of the model configurable, without needing names:
//  - metal materials (strings, frets…)  -> "Strings & metal" option
//  - all other materials (wood, inlays…) -> wood stain + finish
// Your own textures (e.g. from BlenderKit) are kept and only tinted.
import * as THREE from 'three';
import { woods, finishes, metals } from './cifteli.svelte.js';

/** Copy of a glTF material as MeshPhysicalMaterial (needed for the lacquer clearcoat). */
function toPhysical(mat) {
	const keep = [
		'map', 'normalMap', 'normalScale', 'roughnessMap', 'metalnessMap', 'aoMap',
		'emissive', 'emissiveMap', 'roughness', 'metalness', 'color', 'side',
		'transparent', 'opacity', 'alphaTest'
	];
	const params = { name: mat.name };
	for (const key of keep) if (mat[key] !== undefined && mat[key] !== null) params[key] = mat[key];
	const phys = new THREE.MeshPhysicalMaterial(params);
	phys.userData.originalColor = mat.color ? mat.color.clone() : new THREE.Color('#ffffff');
	phys.userData.originalRoughness = mat.roughness ?? 0.5;
	return phys;
}

/** Sorts one material into "metal" or "wood" and returns the configurable copy. */
export function prepareMaterial(mat, groups) {
	const phys = toPhysical(mat);
	if ((mat.metalness ?? 0) >= 0.5) groups.metal.push(phys);
	else groups.wood.push(phys);
	return phys;
}

const tmp = new THREE.Color();

/** Puts the current choices onto the materials. */
export function applyConfig(groups, c) {
	const wood = woods.find((w) => w.id === c.wood) ?? woods[0];
	const finish = finishes.find((f) => f.id === c.finish) ?? finishes[0];
	const metal = metals.find((m) => m.id === c.metal) ?? metals[0];

	for (const m of groups.wood) {
		// original color × stain  (white stain = original look)
		m.color.copy(m.userData.originalColor).multiply(tmp.set(wood.tint));
		m.roughness = Math.min(m.userData.originalRoughness, 1) * (finish.roughness / 0.62);
		m.clearcoat = finish.clearcoat;
		m.clearcoatRoughness = 0.1;
	}
	for (const m of groups.metal) {
		m.color.set(metal.color);
		m.roughness = 0.3;
	}
}
