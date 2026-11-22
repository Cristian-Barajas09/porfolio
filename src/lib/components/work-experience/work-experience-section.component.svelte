<script lang="ts">
	import { workExperience } from '$lib/data/work-experience';
	import WorkExperinceItem from './work-experince-item.component.svelte';
</script>

<!-- SECTION: EXPERIENCIA LABORAL -->
<section class="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 py-10" id="experiencia">
	<!-- Section Header -->
	<div class="text-center mb-8">
		<h2
			class="inline-block font-display font-extrabold text-3xl sm:text-4xl text-black bg-white px-6 py-2 border-3 border-black shadow-brutal"
		>
			Experiencia laboral
		</h2>
	</div>
	<!-- Experience Cards Stack -->
	<div class="flex flex-col gap-6">
		<!-- Experience Item 1: Remax Momentum -->
		<div class="brutal-card bg-white border-2.5 border-black shadow-brutal-md p-6 sm:p-8">
			<div
				class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b-2 border-black pb-3 mb-3"
			>
				<h3 class="font-display font-bold text-2xl sm:text-3xl text-black">Remax Momentum</h3>
				<span
					class="font-mono text-xs sm:text-sm font-bold bg-amarillo border border-black px-2.5 py-1 self-start sm:self-auto shadow-[2px_2px_0px_#000]"
				>
					ene. 2026 - sep. 2026 • 8 meses
				</span>
			</div>
			<p class="font-body text-base sm:text-lg text-neutral-800 font-medium mb-4">
				Administrar la base de datos, creacion y mantenimiento de nuevas caracteriscas
			</p>
			<div class="flex flex-wrap gap-2">
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>SQL</span
				>
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>Bases de datos</span
				>
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>Mantenimiento de features</span
				>
			</div>
		</div>
		<!-- Experience Item 2: Kunaisoft -->
		<div class="brutal-card bg-white border-2.5 border-black shadow-brutal-md p-6 sm:p-8">
			<div
				class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b-2 border-black pb-3 mb-3"
			>
				<h3 class="font-display font-bold text-2xl sm:text-3xl text-black">Kunaisoft</h3>
				<span
					class="font-mono text-xs sm:text-sm font-bold bg-cyan border border-black px-2.5 py-1 self-start sm:self-auto shadow-[2px_2px_0px_#000]"
				>
					jun. 2023 - ene. 2026 • 2 años 8 meses
				</span>
			</div>
			<p class="font-body text-base sm:text-lg text-neutral-800 font-medium mb-4">
				Desarrollar cualquier Software desde un CRM hasta un software para una clinica
			</p>
			<div class="flex flex-wrap gap-2">
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>Sistemas CRM</span
				>
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>Software Clínico</span
				>
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>Full Stack</span
				>
			</div>
		</div>
		<!-- Experience Item 3: Maquetador de paginas web -->
		<div class="brutal-card bg-white border-2.5 border-black shadow-brutal-md p-6 sm:p-8">
			<div
				class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b-2 border-black pb-3 mb-3"
			>
				<h3 class="font-display font-bold text-2xl sm:text-3xl text-black">
					Maquetador de paginas web
				</h3>
				<span
					class="font-mono text-xs sm:text-sm font-bold bg-lima border border-black px-2.5 py-1 self-start sm:self-auto shadow-[2px_2px_0px_#000]"
				>
					ene. 2022 - sep. 2023 • 1 año 8 meses
				</span>
			</div>
			<p class="font-body text-base sm:text-lg text-neutral-800 font-medium mb-4">
				Preparación de contenidos para publicación con wordpress. Optimización de imágenes y
				análisis de datos.
			</p>
			<div class="flex flex-wrap gap-2">
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>WordPress</span
				>
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>Optimización Web</span
				>
				<span
					class="font-mono text-xs font-bold px-2.5 py-1 bg-crema border border-black shadow-[2px_2px_0px_#000]"
					>Análisis de Datos</span
				>
			</div>
		</div>
	</div>
</section>
