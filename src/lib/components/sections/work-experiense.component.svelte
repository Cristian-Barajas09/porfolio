<script lang="ts">
	import type { Dayjs } from 'dayjs';
	import { workExperience, type WorkExperience } from '$lib/data/work-experience';

	const workExperienceReversed = [...workExperience].reverse();
</script>

{#snippet showDate(date: Dayjs | undefined)}
	{#if !date}
		Actualidad
	{:else}
		{date.format('MMM YYYY')}
	{/if}
{/snippet}

{#snippet workExperienceItem(experience: WorkExperience)}
	<article class="group">
		<div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
			<h3 class="font-headline-sm text-headline-sm text-on-surface">
				{experience.title}
			</h3>
			<span class="font-label-sm text-label-sm text-secondary tabular-nums whitespace-nowrap">
				{@render showDate(experience.from)} – {@render showDate(experience.to)}
			</span>
		</div>
		<p class="font-body-md text-body-md text-secondary mb-2">
			{experience.description}
		</p>
		<ul class="space-y-1.5 pl-4 list-disc text-secondary marker:text-tertiary-container">
			{#each experience.highlights as highlight, index (`${experience.id}-${index}`)}
				<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
					{highlight}
				</li>
			{/each}
		</ul>
	</article>
{/snippet}

<section class="mb-space-xl scroll-mt-24" id="experiencia">
	<div class="mb-space-lg">
		<h2 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">
			Experiencia laboral
		</h2>
	</div>
	<div class="space-y-space-lg">
		{#each workExperienceReversed as experience, index (experience.id)}
			{@render workExperienceItem(experience)}
			{#if index < workExperienceReversed.length - 1}
				<div class="w-full h-px bg-surface-container-high"></div>
			{/if}
		{/each}
	</div>
</section>
