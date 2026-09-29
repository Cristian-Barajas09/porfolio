<script>
	import { browser } from '$app/environment';
	import NavbarItem from './navbar-item.component.svelte';

	const ComponentConstructor = browser
		? import('./theme-button.component.svelte').then((m) => m.default)
		: new Promise(() => {});
</script>

<header class="p-4">


	<div
		class="flex justify-between items-center content-container border-2 p-3 bg-white dark:bg-[#1a1a1a]"
	>
		<div class="flex gap-5 items-center">
			<span
				class="content-container__medium px-2 py-1 bg-[#FFE600] border border-black dark:bg-yellow-600 text-gray-800 dark:text-gray-100 font-bold"
			>
				DEV
			</span>
			<h3>Cristian.dev</h3>
		</div>
		<nav>
			<ul class="flex items-center justify-center gap-10">
				<NavbarItem>
					<a href="/#experience"> Experiencia </a>
				</NavbarItem>
				<NavbarItem>
					<a href="/#skill"> Habilidades </a>
				</NavbarItem>
				<NavbarItem>
					<a href="/#projects"> Proyectos </a>
				</NavbarItem>
			</ul>
		</nav>
		<div class="flex gap-2 items-center">
			{#await ComponentConstructor}
				...
			{:then ThemeButton}
				<ThemeButton />
			{/await}
			<div class="content-container__medium hovered-container transition-all duration-300 ease-in-out border-2 border-black px-4 py-1 bg-[#FFE600] dark:bg-yellow-600 dark:text-gray-100">
				<a href="/#contact">CONTACTO</a>
			</div>
		</div>
	</div>
</header>
