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

<div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
	<div
		class="frame relative min-h-[560px] overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#fbf5ea_0%,#eadcc0_60%,#d9c39c_100%)] lg:min-h-[680px]"
	>
		{#if mounted}
			<div class="absolute inset-0 touch-none">
				<Canvas shadows renderMode="on-demand">
					<Scene {onready} />
				</Canvas>
			</div>
		{/if}
		<Loader visible={!ready} />
		<p class="pointer-events-none absolute top-4 left-5 text-[11px] tracking-[0.25em] text-ink/50 uppercase">
			Drag to turn · scroll to zoom
		</p>
	</div>
	<Options />
</div>
