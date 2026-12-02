<!-- The option panel. It only changes `config`; the 3D model reacts by itself. -->
<script>
	import {
		config,
		cart,
		setView,
		woods,
		finishes,
		metals,
		price,
		formatLek
	} from '$lib/cifteli.svelte.js';

	const total = $derived(price(config));
	let added = $state(false);

	function addToCart() {
		cart.count++;
		added = true;
		setTimeout(() => (added = false), 1600);
	}

	// shared Tailwind classes for the small buttons
	const chip = 'border border-ink/30 px-3 py-1.5 text-sm transition hover:border-kuq';
	const active = 'border-kuq bg-kuq text-parchment';
</script>

<aside class="flex flex-col border border-ink/20 bg-parchment">
	<div class="pattern-band h-5"></div>
	<div class="flex flex-col gap-5 p-6">
		<header>
			<p class="text-xs tracking-[0.3em] text-kuq uppercase">Çifteli · two strings</p>
			<h2 class="font-display text-4xl font-semibold">Çiftelia e Shkodrës</h2>
		</header>

		<!-- 1. WOOD (color) -->
		<section>
			<h3 class="mb-2 flex justify-between text-xs tracking-[0.2em] uppercase text-ink/60">
				Wood stain <span class="normal-case tracking-normal text-ink">
					{woods.find((w) => w.id === config.wood).label}
					<i class="text-ink/50">({woods.find((w) => w.id === config.wood).sq})</i>
				</span>
			</h3>
			<div class="flex gap-2">
				{#each woods as w}
					<button
						class="h-10 w-10 rounded-full border-2 transition hover:scale-105 {config.wood === w.id
							? 'border-kuq ring-2 ring-kuq ring-offset-2 ring-offset-parchment'
							: 'border-ink/20'}"
						style="background: repeating-linear-gradient(100deg, {w.swatch} 0 6px, color-mix(in srgb, {w.swatch} 80%, black) 6px 8px)"
						title={w.label}
						aria-label={w.label}
						onclick={() => (config.wood = w.id)}
					></button>
				{/each}
			</div>
		</section>

		<!-- 2. FINISH (material) -->
		<section>
			<h3 class="mb-2 text-xs tracking-[0.2em] uppercase text-ink/60">Finish</h3>
			<div class="flex flex-wrap gap-2">
				{#each finishes as f}
					<button class="{chip} {config.finish === f.id ? active : ''}" onclick={() => (config.finish = f.id)}>
						{f.label}
					</button>
				{/each}
			</div>
		</section>

		<!-- 3. STRINGS & METAL PARTS (equipment) -->
		<section>
			<h3 class="mb-2 text-xs tracking-[0.2em] uppercase text-ink/60">Strings &amp; frets</h3>
			<div class="flex flex-wrap gap-2">
				{#each metals as mt}
					<button
						class="{chip} flex items-center gap-2 {config.metal === mt.id ? active : ''}"
						onclick={() => {
							config.metal = mt.id;
							setView('head');
						}}
					>
						<span class="h-3 w-3 rounded-full border border-ink/30" style="background:{mt.color}"></span>
						{mt.label}
						{#if mt.price}<small class="opacity-70">+{formatLek(mt.price)}</small>{/if}
					</button>
				{/each}
			</div>
		</section>

		<!-- 4. BODY SIZE (geometry = morph target) -->
		<section>
			<h3 class="mb-2 flex justify-between text-xs tracking-[0.2em] uppercase text-ink/60">
				Body size <span class="normal-case tracking-normal text-ink">{Math.round(config.bodyWide * 100)}%</span>
			</h3>
			<input
				type="range"
				min="0"
				max="1"
				step="0.01"
				bind:value={config.bodyWide}
				onpointerdown={() => setView('body')}
				class="w-full accent-kuq"
				aria-label="Body size"
			/>
			<div class="flex justify-between text-xs text-ink/60">
				<span>Slim · bright</span><span>Wide · deep sound</span>
			</div>
		</section>

		<!-- camera -->
		<section>
			<h3 class="mb-2 text-xs tracking-[0.2em] uppercase text-ink/60">View</h3>
			<div class="flex flex-wrap gap-2">
				{#each [['full', 'Whole'], ['body', 'Body'], ['head', 'Head']] as [id, label]}
					<button class="{chip} {config.view === id && !config.autoRotate ? active : ''}" onclick={() => setView(id)}>
						{label}
					</button>
				{/each}
				<button
					class="{chip} {config.autoRotate ? active : ''}"
					onclick={() => (config.autoRotate = !config.autoRotate)}>⟳ Turn</button
				>
			</div>
		</section>

		<footer class="mt-2 flex items-end justify-between border-t border-ink/20 pt-4">
			<div>
				<p class="text-xs tracking-[0.2em] uppercase text-ink/60">Price</p>
				<p class="font-display text-4xl font-semibold">{formatLek(total)}</p>
			</div>
			<button
				class="bg-kuq px-5 py-3 text-sm tracking-widest text-parchment uppercase transition hover:bg-kuq-dark"
				onclick={addToCart}
			>
				{added ? '✓ Added' : 'Add to cart'}
			</button>
		</footer>
	</div>
</aside>
