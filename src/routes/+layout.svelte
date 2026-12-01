<script>
	import '../app.css';
	import { cart } from '$lib/cifteli.svelte.js';

	let { children } = $props();
</script>

<svelte:head>
	<title>Zanati · Handcrafted Çifteli</title>
</svelte:head>

<div class="paper min-h-screen">
	<div class="pattern-band h-4"></div>

	<nav class="border-b border-ink/20">
		<div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
			<a href="/" class="flex items-center gap-3">
				<svg viewBox="0 0 40 120" class="h-10 text-kuq" aria-hidden="true">
					<rect x="18" y="2" width="4" height="70" fill="currentColor" />
					<path d="M20 64c11 0 16 14 16 26a16 16 0 0 1-32 0c0-12 5-26 16-26z" fill="currentColor" />
				</svg>
				<span class="leading-none">
					<span class="block font-display text-3xl font-bold tracking-wide">Zanati</span>
					<span class="text-[10px] tracking-[0.3em] text-ink/60 uppercase">Punishte çiftelish · Shkodër</span>
				</span>
			</a>
			<ul class="hidden gap-8 text-xs tracking-[0.25em] uppercase md:flex">
				<li><a href="#configure" class="hover:text-kuq">Configure</a></li>
				<li><a href="#instrument" class="hover:text-kuq">The Instrument</a></li>
				<li><a href="#workshop" class="hover:text-kuq">Workshop</a></li>
			</ul>
			<a href="#configure" class="relative text-ink hover:text-kuq" aria-label="Cart">
				<svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.5">
					<path d="M5 7h14l-1.5 11h-11z" /><path d="M9 7a3 3 0 0 1 6 0" />
				</svg>
				{#if cart.count}
					<span class="absolute -top-2 -right-2 grid h-5 w-5 place-items-center rounded-full bg-kuq text-[11px] text-parchment">
						{cart.count}
					</span>
				{/if}
			</a>
		</div>
	</nav>

	{@render children()}

	<footer class="mt-24 bg-ink text-parchment">
		<div class="pattern-band h-4"></div>
		<div class="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
			<div>
				<p class="font-display text-3xl font-bold">Zanati</p>
				<p class="mt-2 text-sm text-parchment/60">
					“Zanat” — the craft passed from master to apprentice.<br />A school project, not a real shop.
				</p>
			</div>
			<div>
				<h4 class="mb-2 text-xs tracking-[0.25em] text-gold uppercase">Workshop</h4>
				<p class="text-sm text-parchment/70">Rruga e Zanatçinjve 7<br />Shkodër, Shqipëri</p>
			</div>
			<div>
				<h4 class="mb-2 text-xs tracking-[0.25em] text-gold uppercase">Open</h4>
				<p class="text-sm text-parchment/70">E hënë – E shtunë · 9:00 – 18:00</p>
			</div>
		</div>
		<p class="pb-6 text-center text-xs text-parchment/40">
			© {new Date().getFullYear()} Zanati · SvelteKit, Tailwind, Three.js &amp; Threlte
		</p>
	</footer>
</div>
