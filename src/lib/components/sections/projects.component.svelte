<script lang="ts">
	import { projects, type Project } from '$lib/data/projects';
</script>

{#snippet projectCard(project: Project)}
	<article class={project.featured ? 'border-l-2 border-tertiary-container pl-5' : 'pl-5'}>
		<div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
			<div class="flex items-center gap-2">
				<h3 class="font-headline-md text-headline-md text-on-surface">{project.title}</h3>
				{#if project.inWork}
					<span class="font-label-sm text-label-sm text-tertiary font-medium">(En desarrollo)</span>
				{/if}
			</div>
			{#if project.techLabel}
				<span class="font-label-sm text-label-sm text-secondary">{project.techLabel}</span>
			{/if}
		</div>
		<p class="font-body-md text-body-md text-on-surface mb-3 leading-relaxed">
			{project.description}
		</p>
		<div class="flex flex-wrap items-center justify-between gap-y-2 pt-1">
			{#if project.stack?.length}
				<div class="font-body-sm text-body-sm text-secondary">
					<span class="text-on-surface-variant font-medium">Stack:</span>
					{project.stack.join(', ')}
				</div>
			{/if}
			<a
				class="font-label-md text-label-md text-primary hover:text-primary-container inline-flex items-center gap-1 underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-all"
				class:ml-auto={!project.stack?.length}
				href={project.link.href}
				rel={project.link.external ? 'noopener noreferrer' : undefined}
				target={project.link.external ? '_blank' : undefined}
			>
				{project.link.label} <span class="text-xs">↗</span>
			</a>
		</div>
	</article>
{/snippet}

<section class="mb-space-xl scroll-mt-24" id="proyectos">
	<div class="mb-space-lg">
		<h2 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">
			Proyectos selectos
		</h2>
	</div>
	<div class="space-y-space-xl">
		{#each projects as project (project.id)}
			{@render projectCard(project)}
		{/each}
	</div>
</section>
