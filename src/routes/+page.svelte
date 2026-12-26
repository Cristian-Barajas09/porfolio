<script>
	import ContactComponent from '$lib/components/sections/contact.component.svelte';
	import PresentationComponent from '$lib/components/sections/presentation.component.svelte';
	import ProjectsComponent from '$lib/components/sections/projects.component.svelte';
	import SectionDividerComponent from '$lib/components/sections/section-divider.component.svelte';
	import TechnologiesComponent from '$lib/components/sections/technologies.component.svelte';
	import WorkExperienseComponent from '$lib/components/sections/work-experiense.component.svelte';
</script>

<div class="max-w-[760px] mx-auto px-margin py-space-xl">
	<div class="flex flex-col w-full">
		<!-- PRESENTACIÓN / HERO -->
		<PresentationComponent></PresentationComponent>
		<!-- LÍNEA DIVISORIA EDITORIAL -->
		<SectionDividerComponent></SectionDividerComponent>
		<!-- EXPERIENCIA LABORAL -->
		<WorkExperienseComponent></WorkExperienseComponent>
		<!-- LÍNEA DIVISORIA EDITORIAL -->
		<SectionDividerComponent></SectionDividerComponent>
		<!-- PROYECTOS -->
		<ProjectsComponent></ProjectsComponent>
		<!-- LÍNEA DIVISORIA EDITORIAL -->
		<SectionDividerComponent></SectionDividerComponent>
		<!-- TECNOLOGÍAS -->
		<TechnologiesComponent></TechnologiesComponent>
		<!-- LÍNEA DIVISORIA EDITORIAL -->
		<SectionDividerComponent></SectionDividerComponent>
		<!-- CONTACTO -->
		<ContactComponent></ContactComponent>
	</div>
</div>
