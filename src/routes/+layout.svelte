<script>
	import HeaderComponent from '$lib/components/header/header.component.svelte';
	import "../app.css";
	let { children } = $props();
</script>

<svelte:head>
	<meta content="web_standard" name="shell-type" />
	<link href="https://fonts.googleapis.com" rel="preconnect" />
	<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect" />
	<link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&amp;display=swap"
		rel="stylesheet"
	/>
	<link
		href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
		rel="stylesheet"
	/>
	<link
		href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
		rel="stylesheet"
	/>
</svelte:head>

<HeaderComponent />

<main class="w-full pt-20 bg-surface min-h-screen">
	{@render children()}
</main>

<footer class="w-full bg-surface-container-low">
	<div
		class="max-w-[760px] mx-auto px-margin py-space-xl flex flex-col sm:flex-row items-baseline justify-between gap-space-md"
	>
		<p class="text-secondary font-body-sm text-body-sm">
			San Cristóbal, Venezuela · Disponible para trabajo remoto
		</p>
		<a
			class="text-primary hover:text-primary-container font-label-md text-label-md transition-colors inline-flex items-center gap-space-xs"
			href="mailto:cristian.barajasdev@gmail.com">Correo ↗</a
		>
	</div>
</footer>
