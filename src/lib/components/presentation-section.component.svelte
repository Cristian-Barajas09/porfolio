<script>
	import GithubIcon from './icons/github-icon.svelte';
	import LinkendinIcon from './icons/linkendin-icon.svelte';
</script>

<section class="max-w-[1120px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12" id="inicio">
	<!-- Outer Framed Neobrutalist Container -->
	<div
		class="bg-white border-3 border-black shadow-brutal-lg p-6 sm:p-10 lg:p-12 relative overflow-hidden"
	>
		<!-- Decorative corner accent -->
		<div
			class="absolute top-0 right-0 w-16 h-16 bg-amarillo border-l-2.5 border-b-2.5 border-black -mr-8 -mt-8 rotate-45 pointer-events-none"
		></div>
		<div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
			<!-- Left Column (7 cols): Bio, Pitch & Links -->
			<div class="lg:col-span-7 flex flex-col gap-5">
				<!-- Monospace Status Pill -->
				<div
					class="inline-flex items-center gap-2 self-start px-3 py-1.5 bg-[#4ADE80] border-2 border-black shadow-brutal-sm font-mono text-xs font-bold uppercase tracking-wider"
				>
					<span class="w-2.5 h-2.5 rounded-full bg-black animate-pulse"></span>
					<span>👋 DISPONIBLE PARA TRABAJAR</span>
				</div>
				<!-- Main Headlines -->
				<div class="flex flex-col gap-2">
					<h1
						class="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-black tracking-tight leading-tight"
					>
						Hola, soy <span
							class="bg-amarillo px-2 py-0.5 border-2 border-black inline-block shadow-[3px_3px_0px_#000]"
							>Cristian</span
						>
					</h1>
					<p
						class="font-mono text-sm sm:text-base font-bold text-neutral-800 uppercase tracking-wide"
					>
						Desarrollador de Software Full Stack
					</p>
				</div>
				<!-- Exact Copy -->
				<p class="font-body text-base sm:text-lg text-neutral-900 leading-relaxed font-medium">
					Con tres años de experiencia trabajando como desarrollador de software. Tengo una sólida
					experiencia en lenguajes como javascript, php, python y sus frameworks tales como express
					js en javascript, Laravel en php y Fast API en python.
				</p>
				<!-- Metrics Pills -->
				<div class="grid grid-cols-3 gap-3 pt-1">
					<div class="p-3 bg-crema border-2 border-black shadow-[3px_3px_0px_#000]">
						<div class="font-display font-extrabold text-2xl text-black">3+</div>
						<div class="font-mono text-xs font-bold text-neutral-700">Años Exp.</div>
					</div>
					<div class="p-3 bg-cyan border-2 border-black shadow-[3px_3px_0px_#000]">
						<div class="font-display font-extrabold text-2xl text-black">9+</div>
						<div class="font-mono text-xs font-bold text-neutral-900">Tech Stack</div>
					</div>
					<div class="p-3 bg-lima border-2 border-black shadow-[3px_3px_0px_#000]">
						<div class="font-display font-extrabold text-2xl text-black">100%</div>
						<div class="font-mono text-xs font-bold text-neutral-900">Compromiso</div>
					</div>
				</div>
				<!-- Action Buttons (Original & Neobrutalist buttons) -->
				<div class="flex flex-wrap items-center gap-3 pt-3">
					<!-- Github Button (Neobrutalist as in original screenshot) -->
					<a
						class="content-container__medium border-2 inline-flex items-center gap-2 px-4 py-2.5 bg-white border-2.5 border-black shadow-brutal font-mono font-bold text-sm text-black"
						href="https://github.com/Cristian-Barajas09"
						rel="noopener noreferrer"
						target="_blank"
					>
						<span class="w-[20px] h-[20px] flex items-center justify-center">
							<GithubIcon />
						</span>
						<span>Github</span>
					</a>
					<!-- LinkedIn Button -->
					<a
						class="content-container__medium border-2 inline-flex items-center gap-2 px-4 py-2.5 bg-[#0077B5] text-white border-2.5 border-black shadow-brutal font-mono font-bold text-sm"
						href="https://www.linkedin.com/in/cristian-alejandro-barajas-bol%C3%ADvar/"
						rel="noopener noreferrer"
						target="_blank"
					>

						<span class="w-[20px] h-[20px] flex items-center justify-center">
							<LinkendinIcon />
						</span>
						<span>LinkedIn</span>
					</a>
					<!-- Direct Contact Button -->
					<a
						class="brutal-btn inline-flex items-center gap-1.5 px-4 py-2.5 bg-amarillo text-black border-2.5 border-black shadow-brutal font-mono font-bold text-sm"
						href="#contacto"
					>
						<span class="material-symbols-outlined text-[18px]">mail</span>
						<span>Escríbeme</span>
					</a>
				</div>
			</div>
			<!-- Right Column (5 cols): Photo in Neobrutalist Frame (Original Photo) -->
			<div class="lg:col-span-5 flex justify-center">
				<div class="relative w-full max-w-[340px]">
					<!-- Solid offset decorative backing card -->
					<div
						class="absolute inset-0 bg-cyan border-3 border-black translate-x-3 translate-y-3"
					></div>
					<!-- Actual image card -->
					<div class="relative bg-white border-3 border-black p-3">
						<div class="border-2 border-black overflow-hidden bg-neutral-100 aspect-[4/5]">
							<img
								alt="Cristian Barajas - Desarrollador de Software"
								class="w-full h-full object-cover object-center"
								src="/photo_portfolio.jpg"
							/>
						</div>
						<!-- Card caption badge -->
						<div
							class="mt-2.5 pt-2 border-t-2 border-black flex items-center justify-between font-mono text-xs font-bold"
						>
							<span class="flex items-center gap-1.5">
								<span class="w-2 h-2 rounded-full bg-lima border border-black"></span>
								Cristian Barajas
							</span>
							<span class="bg-amarillo px-1.5 py-0.5 border border-black text-[10px]"
								>Full Stack Eng. 🚀</span
							>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
