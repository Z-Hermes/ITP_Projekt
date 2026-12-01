<script>
	import { onMount } from 'svelte';
	import { Canvas } from '@threlte/core';
	import Scene from './Scene.svelte';
	import Loader from './Loader.svelte';
	import Options from './Options.svelte';

	// WebGL only exists in the browser, so the canvas is created after mount
	let mounted = $state(false);
	let ready = $state(false);
	onMount(() => (mounted = true));

	// keep the loader a moment so it doesn't just flash
	const onready = () => setTimeout(() => (ready = true), 600);
</script>