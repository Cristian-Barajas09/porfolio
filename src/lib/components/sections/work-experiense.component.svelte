<script lang="ts">
    import type { Dayjs } from "dayjs";
    import { workExperience } from '$lib/data/work-experience';


    let workExperienceReversed = workExperience.reverse()

</script>

{#snippet showDate(date: Dayjs | undefined)}

    {#if !date}
        Actualidad
    {:else}
        {date.format('MMM YYYY')}
    {/if}

{/snippet}


<section class="mb-space-xl scroll-mt-24" id="experiencia">
	<div class="mb-space-lg">
		<h2 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">
			Experiencia laboral
		</h2>
	</div>
	<div class="space-y-space-lg">
		<!-- Rol 1 -->
		{#each workExperienceReversed as experience (experience.id)}
    		<article class="group">
    			<div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
    				<h3 class="font-headline-sm text-headline-sm text-on-surface">
    					{experience.title}
    					<span class="font-body-md text-body-md text-secondary font-normal">
    						— Desarrollador Backend y Bases de Datos
    					</span>
    				</h3>
    				<span class="font-label-sm text-label-sm text-secondary tabular-nums whitespace-nowrap">
    					{@render showDate(experience.from)} – {@render showDate(experience.to)}
    				</span>
    			</div>
    			<ul class="space-y-1.5 pl-4 list-disc text-secondary marker:text-tertiary-container">
    				<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
    					Administración de bases de datos relacionales, optimización de consultas SQL y migraciones
    					sin tiempo de inactividad.
    				</li>
    				<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
    					Desarrollo y mantenimiento de endpoints para sistemas transaccionales inmobiliarios de
    					alta demanda.
    				</li>
    			</ul>
    		</article>
    		<div class="w-full h-px bg-surface-container-high"></div>
		{/each}
	</div>
</section>
