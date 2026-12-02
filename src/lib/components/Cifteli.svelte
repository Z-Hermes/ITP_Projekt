<!--
  Loads the çifteli (.glb) with useGltf and makes it configurable.
  No special names are needed in Blender:
   - metal materials           -> "Strings & metal" color
   - all other materials        -> wood stain + finish (textures are kept)
   - morph target (made here)   -> "Body size" slider
  The model is turned upright, centered and scaled automatically.
-->
<script>
	import * as THREE from 'three';
	import { T, useThrelte } from '@threlte/core';
	import { useGltf } from '@threlte/extras';
	import { config, MODEL_URL } from '$lib/cifteli.svelte.js';
	import { prepareMaterial, applyConfig } from '$lib/materials.js';
	import { prepareModel } from '$lib/prepareModel.js';

	let { height = 3, onready } = $props();

	const { invalidate } = useThrelte();
	const gltf = useGltf(MODEL_URL);

	let groups = { wood: [], metal: [] };
	let morphMeshes = [];
	let loaded = $state(false); // tells effect 2 that the model is ready
	let fit = $state({ scale: 1, position: [0, 0, 0], quaternion: [0, 0, 0, 1] });

	// 1) runs once when the file has loaded
	$effect(() => {
		if (!$gltf) return;
		const root = $gltf.scene;

		// stand it upright + create the morph target
		const { rotation, box } = prepareModel(root);

		// make every material configurable (each one only once)
		groups = { wood: [], metal: [] };
		const converted = new Map();
		const convert = (mat) => {
			if (!converted.has(mat)) converted.set(mat, prepareMaterial(mat, groups));
			return converted.get(mat);
		};
		morphMeshes = [];
		root.traverse((obj) => {
			if (!obj.isMesh) return;
			obj.castShadow = true;
			obj.material = Array.isArray(obj.material) ? obj.material.map(convert) : convert(obj.material);
			morphMeshes.push(obj);
		});

		// center + scale so it is always `height` units tall
		const size = box.getSize(new THREE.Vector3());
		const center = box.getCenter(new THREE.Vector3());
		const s = height / Math.max(size.x, size.y, size.z);
		fit = {
			scale: s,
			position: [-center.x * s, -center.y * s, -center.z * s],
			quaternion: rotation.toArray()
		};

		loaded = true;
		onready?.();
	});

	// 2) runs every time an option changes
	$effect(() => {
		void loaded;
		const c = { ...config };
		applyConfig(groups, c);
		for (const mesh of morphMeshes) mesh.morphTargetInfluences[0] = c.bodyWide;
		invalidate();
	});
</script>

{#if $gltf}
	<T.Group position={fit.position} scale={fit.scale}>
		<T.Group quaternion={fit.quaternion}>
			<T is={$gltf.scene} />
		</T.Group>
	</T.Group>
{/if}