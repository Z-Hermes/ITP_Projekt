<script>
	import Configurator from '$lib/components/Configurator.svelte';

	const facts = [
		{
			title: 'Two strings',
			sq: 'Dy tela',
			text: 'Its name comes from “çift” (pair) and “tel” (string). One string carries the melody, the other holds the drone.'
		},
		{
			title: 'Carved wood',
			sq: 'Dru i gdhendur',
			text: 'The pear-shaped bowl is carved out of walnut or mulberry, then dried for months before it is finished.'
		},
		{
			title: 'Songs of the north',
			sq: 'Këngët e veriut',
			text: 'Played at weddings and gatherings in northern and central Albania, and used to accompany epic songs and ballads.'
		}
	];

	const steps = [
		{ n: 'I', title: 'Choosing the wood', text: 'Seasoned walnut and mulberry, chosen for straight grain and a warm voice.' },
		{ n: 'II', title: 'Carving & inlay', text: 'The bowl is hollowed by hand, then the soundboard gets its rosettes and diamond inlays.' },
		{ n: 'III', title: 'Frets & tuning', text: 'Frets are set by ear for the old scales, and every çifteli is played before it leaves.' }
	];
</script>

<!-- HERO -->
<header class="mx-auto max-w-4xl px-5 pt-16 pb-10 text-center md:pt-24">
	<p class="text-xs tracking-[0.35em] text-kuq uppercase">Handcrafted in Shkodër</p>
	<h1 class="mt-4 font-display text-5xl leading-[1.05] font-semibold md:text-7xl">
		The voice of the mountains, <em class="text-kuq">carved by hand.</em>
	</h1>
	<p class="mt-4 font-display text-xl text-ink/60 italic">Zëri i maleve, i gdhendur me dorë.</p>

	<!-- ornament divider -->
	<div class="my-8 flex items-center justify-center gap-3 text-kuq" aria-hidden="true">
		<span class="h-px w-24 bg-ink/30"></span>
		<span class="h-2 w-2 rotate-45 bg-ink"></span>
		<span class="h-3 w-3 rotate-45 border border-kuq bg-kuq"></span>
		<span class="h-2 w-2 rotate-45 bg-ink"></span>
		<span class="h-px w-24 bg-ink/30"></span>
	</div>

	<p class="mx-auto max-w-xl text-ink/80">
		Choose the wood stain, the finish, the strings and the size of the body. Turn it, zoom in and see your çifteli before
		the master carves it.
	</p>
	<a
		href="#configure"
		class="mt-8 inline-block border border-kuq px-7 py-3 text-xs tracking-[0.3em] text-kuq uppercase transition hover:bg-kuq hover:text-parchment"
		>Build your çifteli ↓</a
	>
</header>

<!-- CONFIGURATOR -->
<section id="configure" class="mx-auto max-w-6xl scroll-mt-6 px-5 pt-10">
	<h2 class="mb-8 text-center font-display text-4xl font-semibold">
		<span class="text-kuq">❖</span> Konfiguruesi <span class="text-kuq">❖</span>
	</h2>
	<Configurator />
</section>

<!-- ABOUT THE INSTRUMENT -->
<section id="instrument" class="mx-auto max-w-6xl scroll-mt-6 px-5 pt-24">
	<h2 class="mb-10 text-center font-display text-4xl font-semibold">The Instrument</h2>
	<div class="grid gap-6 md:grid-cols-3">
		{#each facts as f}
			<article class="frame bg-linen/60 p-7 text-center">
				<span class="mx-auto mb-4 block h-4 w-4 rotate-45 bg-kuq"></span>
				<h3 class="font-display text-2xl font-semibold">{f.title}</h3>
				<p class="mb-3 text-sm text-kuq italic">{f.sq}</p>
				<p class="text-sm leading-relaxed text-ink/75">{f.text}</p>
			</article>
		{/each}
	</div>
</section>

<!-- WORKSHOP -->
<section id="workshop" class="mx-auto max-w-6xl scroll-mt-6 px-5 pt-24">
	<div class="grid items-start gap-12 md:grid-cols-2">
		<div>
			<p class="text-xs tracking-[0.35em] text-kuq uppercase">Punishtja</p>
			<h2 class="mt-3 font-display text-5xl leading-tight font-semibold">
				Three generations of carving, one instrument at a time.
			</h2>
		</div>
		<ol class="space-y-8">
			{#each steps as s}
				<li class="flex gap-5">
					<span class="font-display text-3xl text-kuq italic">{s.n}</span>
					<div>
						<h3 class="text-lg font-medium">{s.title}</h3>
						<p class="text-sm text-ink/70">{s.text}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>
