<!-- Loading screen shown while the .glb file downloads (useProgress = real progress). -->
<script>
	import { useProgress } from '@threlte/extras';
	import { fade } from 'svelte/transition';

	let { visible = true } = $props();
	const { progress } = useProgress();
	const percent = $derived(Math.round($progress * 100));
</script>

{#if visible}
	<div
		out:fade={{ duration: 500 }}
		class="paper absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 bg-linen"
	>
		<svg viewBox="0 0 40 120" class="h-28 animate-pulse text-wood" aria-hidden="true">
			<rect x="18" y="2" width="4" height="70" fill="currentColor" />
			<path d="M20 64c11 0 16 14 16 26a16 16 0 0 1-32 0c0-12 5-26 16-26z" fill="currentColor" />
			<circle cx="20" cy="88" r="3" fill="#f3ead8" />
		</svg>
		<p class="font-display text-2xl italic">Duke akorduar… <span class="text-ink/60">tuning</span></p>
		<div class="h-1 w-56 overflow-hidden rounded bg-ink/10">
			<div class="h-full bg-kuq transition-all duration-300" style="width:{percent}%"></div>
		</div>
		<p class="text-xs tracking-[0.3em] text-ink/60">{percent}%</p>
	</div>
{/if}
