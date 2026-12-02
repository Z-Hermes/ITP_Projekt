<!--
  The 3D scene: camera + OrbitControls (zoom / rotate), lights,
  reflections, a soft shadow and the çifteli.
-->
<script>
	import * as THREE from 'three';
	import { T, useThrelte, useTask } from '@threlte/core';
	import { OrbitControls, ContactShadows } from '@threlte/extras';
	import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
	import { config } from '$lib/cifteli.svelte.js';
	import Cifteli from './Cifteli.svelte';

	let { onready } = $props();
	const { renderer, scene, invalidate } = useThrelte();

	// soft reflections so the lacquer and brass look real
	const pmrem = new THREE.PMREMGenerator(renderer);
	scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environmentIntensity = 0.4;

	// The instrument is 3 units tall and leans a little (TILT).
	const HEIGHT = 3;
	const TILT = 0.28;
	// a point on the instrument: 0 = bottom of the body, 1 = top of the head
	const along = (f) => {
		const d = (f - 0.5) * HEIGHT;
		return [-Math.sin(TILT) * d, Math.cos(TILT) * d, 0];
	};

	// camera presets for the buttons
	const views = {
		full: { position: [2.2, 0.6, 6.4], target: [0, 0, 0] },
		body: { position: [1.4, -0.6, 2.4], target: along(0.15) },
		head: { position: [-1.5, 1.7, 1.6], target: along(0.86) }
	};

	let camera = $state();
	let controls = $state();
	let animating = false;
	const goalPos = new THREE.Vector3();
	const goalTarget = new THREE.Vector3();

	$effect(() => {
		void config.viewTick;
		const v = views[config.view];
		goalPos.set(...v.position);
		goalTarget.set(...v.target);
		animating = true;
		invalidate();
	});

	// smooth camera flight to the chosen view
	useTask((delta) => {
		if (!animating || !camera || !controls) return;
		const k = 1 - Math.pow(0.003, delta);
		camera.position.lerp(goalPos, k);
		controls.target.lerp(goalTarget, k);
		controls.update();
		if (camera.position.distanceTo(goalPos) < 0.01) animating = false;
	});
</script>

<T.PerspectiveCamera makeDefault bind:ref={camera} position={[2.2, 0.6, 6.4]} fov={32}>
	<OrbitControls
		bind:ref={controls}
		enableDamping
		enablePan={false}
		minDistance={1.2}
		maxDistance={10}
		autoRotate={config.autoRotate}
		autoRotateSpeed={0.8}
		onstart={() => (animating = false)}
	/>
</T.PerspectiveCamera>

<!-- warm "window" light, soft fill, rim from behind -->
<T.DirectionalLight position={[3, 5, 4]} intensity={2} color="#ffe2b8" castShadow />
<T.DirectionalLight position={[-4, 2, -3]} intensity={1.2} color="#fff4e6" />
<T.AmbientLight intensity={0.35} color="#fff0dc" />

<ContactShadows position.y={-1.6} scale={5} blur={2.4} far={2.5} opacity={0.35} color="#3a2414" />

<T.Group rotation.z={TILT}>
	<Cifteli height={HEIGHT} {onready} />
</T.Group>
