<svelte:head>
	<meta charset="utf-8" />
	<meta content="width=device-width, initial-scale=1.0" name="viewport" />
	<meta content="web_standard" name="shell-type" /><link
		href="https://fonts.googleapis.com"
		rel="preconnect"
	/><link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect" /><link
		href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&amp;display=swap"
		rel="stylesheet"
	/><link
		href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
		rel="stylesheet"
	/>
	<link
		href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
		rel="stylesheet"
	/><style>
		@layer base {
			html,
			body {
				margin: 0;
				padding: 0;
			}
			body {
				overscroll-behavior: none;
			}
			main > :first-child {
				margin-top: 0 !important;
			}
			main > :last-child {
				margin-bottom: 0 !important;
			}
		}
		::-webkit-scrollbar {
			display: none;
		}
	</style><script src="https://cdn.tailwindcss.com"></script><script id="tailwind-config">
		tailwind.config = {
			darkMode: 'class',
			theme: {
				extend: {
					colors: {
						'on-error': '#ffffff',
						background: '#fff8f5',
						error: '#ba1a1a',
						'surface-tint': '#0053db',
						'on-secondary-fixed-variant': '#4a4641',
						'tertiary-fixed': '#ffdbcd',
						'on-tertiary-fixed': '#360f00',
						'surface-container-low': '#faf2ee',
						'tertiary-container': '#bc4800',
						'inverse-primary': '#b4c5ff',
						'on-tertiary-fixed-variant': '#7d2d00',
						'inverse-surface': '#33302d',
						'primary-fixed': '#dbe1ff',
						'surface-container': '#f4ece8',
						'primary-fixed-dim': '#b4c5ff',
						'on-background': '#1e1b19',
						'primary-container': '#2563eb',
						secondary: '#625e59',
						primary: '#004ac6',
						'error-container': '#ffdad6',
						'on-surface-variant': '#434655',
						outline: '#737686',
						'surface-container-highest': '#e9e1dd',
						'on-secondary-container': '#66625d',
						'on-primary-fixed-variant': '#003ea8',
						'on-tertiary-container': '#ffede6',
						'secondary-fixed': '#e8e1db',
						'surface-bright': '#fff8f5',
						'surface-dim': '#e0d8d5',
						'on-primary-fixed': '#00174b',
						'on-tertiary': '#ffffff',
						surface: '#fff8f5',
						'inverse-on-surface': '#f7efeb',
						'surface-container-lowest': '#ffffff',
						'on-primary': '#ffffff',
						'tertiary-fixed-dim': '#ffb596',
						'surface-container-high': '#eee7e3',
						'outline-variant': '#c3c6d7',
						'secondary-container': '#e5ded8',
						'on-error-container': '#93000a',
						'surface-variant': '#e9e1dd',
						tertiary: '#943700',
						'on-secondary-fixed': '#1e1b17',
						'secondary-fixed-dim': '#ccc5bf',
						'on-primary-container': '#eeefff',
						'on-surface': '#1e1b19',
						'on-secondary': '#ffffff'
					},
					borderRadius: { DEFAULT: '0.125rem', lg: '0.25rem', xl: '0.5rem', full: '0.75rem' },
					spacing: {
						'space-lg': '1.75rem',
						'space-sm': '0.5rem',
						margin: '1.5rem',
						'space-md': '1rem',
						'gutter-desktop': '2.5rem',
						gutter: '1.5rem',
						'space-xl': '3rem',
						'space-xs': '0.25rem',
						'margin-desktop': '3rem'
					},
					fontFamily: {
						'display-mobile': ['Newsreader'],
						'headline-md': ['Newsreader'],
						'body-sm': ['Inter'],
						'label-md': ['Inter'],
						'body-lg': ['Inter'],
						'headline-lg-mobile': ['Newsreader'],
						'body-md': ['Inter'],
						'headline-lg': ['Newsreader'],
						display: ['Newsreader'],
						'label-sm': ['Inter'],
						'headline-sm': ['Inter']
					},
					fontSize: {
						'display-mobile': [
							'32px',
							{ lineHeight: '38px', letterSpacing: '-0.015em', fontWeight: '400' }
						],
						'headline-md': [
							'24px',
							{ lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '400' }
						],
						'body-sm': ['14px', { lineHeight: '22px', letterSpacing: '0em', fontWeight: '400' }],
						'label-md': [
							'13px',
							{ lineHeight: '18px', letterSpacing: '0.01em', fontWeight: '500' }
						],
						'body-lg': [
							'19px',
							{ lineHeight: '32px', letterSpacing: '-0.005em', fontWeight: '400' }
						],
						'headline-lg-mobile': [
							'26px',
							{ lineHeight: '32px', letterSpacing: '-0.01em', fontWeight: '400' }
						],
						'body-md': ['16px', { lineHeight: '28px', letterSpacing: '0em', fontWeight: '400' }],
						'headline-lg': [
							'32px',
							{ lineHeight: '40px', letterSpacing: '-0.015em', fontWeight: '400' }
						],
						display: ['44px', { lineHeight: '52px', letterSpacing: '-0.02em', fontWeight: '400' }],
						'label-sm': [
							'12px',
							{ lineHeight: '16px', letterSpacing: '0.02em', fontWeight: '500' }
						],
						'headline-sm': [
							'18px',
							{ lineHeight: '26px', letterSpacing: '-0.01em', fontWeight: '600' }
						]
					}
				}
			}
		};
	</script></svelte:head
>
<header
	class="fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.03)]"
>
	<div class="h-20 max-w-[760px] mx-auto px-margin flex items-center justify-between">
		<a
			class="font-headline-sm text-headline-sm text-on-surface tracking-tight hover:text-primary transition-colors"
			data-path="inicio"
			href="#inicio">Cristian Barajas</a
		>
		<div class="flex items-center gap-space-md">
			<nav
				class="flex items-center gap-space-md"
				data-active-classes="text-on-surface underline underline-offset-4 decoration-1"
			>
				<a
					class="text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
					data-path="experiencia"
					href="#experiencia">Experiencia</a
				><a
					class="text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
					data-path="proyectos"
					href="#proyectos">Proyectos</a
				><a
					class="text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
					data-path="tecnologias"
					href="#tecnologias">Tecnologías</a
				><a
					class="text-on-surface-variant hover:text-on-surface font-label-md text-label-md transition-colors"
					data-path="contacto"
					href="#contacto">Contacto</a
				>
			</nav>
			<div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
				<span class="material-symbols-outlined text-on-primary text-[18px]">person</span>
			</div>
		</div>
	</div>
</header>
<main class="w-full pt-20 bg-surface min-h-screen">
	<div class="max-w-[760px] mx-auto px-margin py-space-xl">
		<div class="flex flex-col w-full">
			<!-- PRESENTACIÓN / HERO -->
			<section class="mb-space-xl" id="inicio">
				<div class="flex flex-col-reverse md:flex-row md:items-start justify-between gap-space-lg">
					<div class="flex-1">
						<h1 class="font-display text-display text-on-surface mb-space-md tracking-tight">
							Hola, soy Cristian.
						</h1>
						<div class="border-l-2 border-tertiary-container pl-5 space-y-space-sm mb-space-lg">
							<p class="font-body-lg text-body-lg text-on-surface leading-relaxed">
								Desarrollador de software con 3 años de experiencia construyendo backends, APIs y
								aplicaciones web. Trabajo principalmente con Python (FastAPI), PHP (Laravel),
								JavaScript/TypeScript, React y Angular.
							</p>
							<p class="font-body-md text-body-md text-secondary leading-relaxed">
								Fuera de las pantallas, me gusta la ciencia ficción, los videojuegos y entrenar
								Sanda/artes marciales.
							</p>
						</div>
						<div class="flex items-center gap-space-md pt-space-xs">
							<a
								class="font-label-md text-label-md text-primary hover:text-primary-container inline-flex items-center gap-1 underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-all"
								href="https://github.com"
								rel="noopener noreferrer"
								target="_blank"
							>
								GitHub <span class="text-xs">↗</span>
							</a>
							<span class="text-outline-variant font-light">·</span>
							<a
								class="font-label-md text-label-md text-primary hover:text-primary-container inline-flex items-center gap-1 underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-all"
								href="https://linkedin.com"
								rel="noopener noreferrer"
								target="_blank"
							>
								LinkedIn <span class="text-xs">↗</span>
							</a>
							<span class="text-outline-variant font-light">·</span>
							<a
								class="font-label-md text-label-md text-primary hover:text-primary-container inline-flex items-center gap-1 underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-all"
								href="mailto:cristian@example.com"
							>
								Correo <span class="text-xs">↗</span>
							</a>
						</div>
					</div>
					<div
						class="w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-full overflow-hidden bg-surface-container relative"
					>
						<img
							class="w-full h-full object-cover"
							alt="Retrato de Cristian Barajas"
							data-alt="Close-up authentic photographic portrait of Cristian, a young Latino software developer with glasses, relaxed expression, ambient natural indoor daylight, soft neutral tones echoing warm off-white and charcoal editorial palette"
							src="https://lh3.googleusercontent.com/aida-public/AB6AXuByqRBJ2mAirmqlg8MGnfPoIgcuqSZbYV1ckZPqBkSXvzZLeMA8R-P9S8seWJnS2u2pSVbIH9pZRawXqd-xBcIksfHOBnQv0dL3uGsE5l3WP5y3lcKUKcPHAS3QNDd0n2gjnfNnrGL8ZWsTACfwN0ZDAPpJBOtvvD0qWkvSuBKh1u6iTAFRvm6u2QTh0L2DXTwuhUd2A3xwIW54lQIN2ZZfEoDXJDAVkjjBtND_L6k"
						/>
					</div>
				</div>
			</section>
			<!-- LÍNEA DIVISORIA EDITORIAL -->
			<div class="w-full h-px bg-surface-container-highest my-space-lg"></div>
			<!-- EXPERIENCIA LABORAL -->
			<section class="mb-space-xl scroll-mt-24" id="experiencia">
				<div class="mb-space-lg">
					<h2 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">
						Experiencia laboral
					</h2>
				</div>
				<div class="space-y-space-lg">
					<!-- Rol 1 -->
					<article class="group">
						<div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
							<h3 class="font-headline-sm text-headline-sm text-on-surface">
								Remax Momentum <span class="font-body-md text-body-md text-secondary font-normal"
									>— Desarrollador Backend y Bases de Datos</span
								>
							</h3>
							<span
								class="font-label-sm text-label-sm text-secondary tabular-nums whitespace-nowrap"
							>
								Ene 2026 – Sep 2026
							</span>
						</div>
						<ul class="space-y-1.5 pl-4 list-disc text-secondary marker:text-tertiary-container">
							<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
								Administración de bases de datos relacionales, optimización de consultas SQL y
								migraciones sin tiempo de inactividad.
							</li>
							<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
								Desarrollo y mantenimiento de endpoints para sistemas transaccionales inmobiliarios
								de alta demanda.
							</li>
						</ul>
					</article>
					<div class="w-full h-px bg-surface-container-high"></div>
					<!-- Rol 2 -->
					<article class="group">
						<div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
							<h3 class="font-headline-sm text-headline-sm text-on-surface">
								Kunaisoft <span class="font-body-md text-body-md text-secondary font-normal"
									>— Desarrollador Full-Stack</span
								>
							</h3>
							<span
								class="font-label-sm text-label-sm text-secondary tabular-nums whitespace-nowrap"
							>
								Jun 2023 – Ene 2026
							</span>
						</div>
						<ul class="space-y-1.5 pl-4 list-disc text-secondary marker:text-tertiary-container">
							<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
								Desarrollo de plataformas CRM y sistemas de gestión de expedientes para clínicas
								médicas usando Laravel, FastAPI y Express.js.
							</li>
							<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
								Integración de interfaces reactivas, autenticación segura y sincronización de datos
								con servicios externos.
							</li>
						</ul>
					</article>
					<div class="w-full h-px bg-surface-container-high"></div>
					<!-- Rol 3 -->
					<article class="group">
						<div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
							<h3 class="font-headline-sm text-headline-sm text-on-surface">Maquetador Web</h3>
							<span
								class="font-label-sm text-label-sm text-secondary tabular-nums whitespace-nowrap"
							>
								Ene 2022 – Sep 2023
							</span>
						</div>
						<ul class="space-y-1.5 pl-4 list-disc text-secondary marker:text-tertiary-container">
							<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
								Maquetación responsive, optimización de rendimiento y buenas prácticas de Core Web
								Vitals en WordPress.
							</li>
							<li class="font-body-md text-body-md text-on-surface-variant leading-relaxed pl-1">
								Mantenimiento y publicación estructurada de contenidos digitales para diversos
								clientes.
							</li>
						</ul>
					</article>
				</div>
			</section>
			<!-- LÍNEA DIVISORIA EDITORIAL -->
			<div class="w-full h-px bg-surface-container-highest my-space-lg"></div>
			<!-- PROYECTOS -->
			<section class="mb-space-xl scroll-mt-24" id="proyectos">
				<div class="mb-space-lg">
					<h2 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">
						Proyectos selectos
					</h2>
				</div>
				<div class="space-y-space-xl">
					<!-- Proyecto 1: HealthChecker -->
					<article class="border-l-2 border-tertiary-container pl-5">
						<div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
							<div class="flex items-center gap-2">
								<h3 class="font-headline-md text-headline-md text-on-surface">HealthChecker</h3>
								<span class="font-label-sm text-label-sm text-tertiary font-medium">
									(En desarrollo)
								</span>
							</div>
							<span class="font-label-sm text-label-sm text-secondary"> Laravel · Angular </span>
						</div>
						<p class="font-body-md text-body-md text-on-surface mb-3 leading-relaxed">
							Aplicación para monitorear en tiempo real la disponibilidad, latencias y códigos de
							respuesta de sitios web y APIs críticas, emitiendo alertas ante anomalías.
						</p>
						<div class="flex flex-wrap items-center justify-between gap-y-2 pt-1">
							<div class="font-body-sm text-body-sm text-secondary">
								<span class="text-on-surface-variant font-medium">Stack:</span> Laravel, Angular, HTTP
								Ping Worker, REST API
							</div>
							<a
								class="font-label-md text-label-md text-primary hover:text-primary-container inline-flex items-center gap-1 underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-all"
								href="https://github.com"
								rel="noopener noreferrer"
								target="_blank"
							>
								Ver en GitHub <span class="text-xs">↗</span>
							</a>
						</div>
					</article>
					<!-- Proyecto 2: Centro Médico Ser -->
					<article class="pl-5">
						<div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
							<h3 class="font-headline-md text-headline-md text-on-surface">Centro Médico Ser</h3>
							<span class="font-label-sm text-label-sm text-secondary"> PHP · Tailwind CSS </span>
						</div>
						<p class="font-body-md text-body-md text-on-surface mb-3 leading-relaxed">
							Portal web y sistema de gestión de citas para clínica médica, permitiendo la reserva
							digital de consultas por especialidad médica y visualización accesible de servicios.
						</p>
						<div class="flex flex-wrap items-center justify-between gap-y-2 pt-1">
							<div class="font-body-sm text-body-sm text-secondary">
								<span class="text-on-surface-variant font-medium">Stack:</span> PHP, MySQL, JavaScript,
								Tailwind CSS
							</div>
							<a
								class="font-label-md text-label-md text-primary hover:text-primary-container inline-flex items-center gap-1 underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-all"
								href="/"
							>
								Visitar sitio <span class="text-xs">↗</span>
							</a>
						</div>
					</article>
				</div>
			</section>
			<!-- LÍNEA DIVISORIA EDITORIAL -->
			<div class="w-full h-px bg-surface-container-highest my-space-lg"></div>
			<!-- TECNOLOGÍAS -->
			<section class="mb-space-xl scroll-mt-24" id="tecnologias">
				<div class="mb-space-lg">
					<h2 class="font-headline-lg text-headline-lg text-on-surface tracking-tight">
						Tecnologías
					</h2>
				</div>
				<div class="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
					<!-- Columna Backend -->
					<div>
						<h3
							class="font-headline-sm text-headline-sm text-on-surface mb-space-sm pb-1.5 border-b border-surface-container-high"
						>
							Backend
						</h3>
						<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
							Python, FastAPI, PHP, Laravel, Node.js, Express.js, .NET Core, APIs REST &amp;
							autenticación JWT.
						</p>
					</div>
					<!-- Columna Frontend y Datos -->
					<div>
						<h3
							class="font-headline-sm text-headline-sm text-on-surface mb-space-sm pb-1.5 border-b border-surface-container-high"
						>
							Frontend y Datos
						</h3>
						<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
							TypeScript, JavaScript (ES6+), React, Angular, Tailwind CSS, PostgreSQL, MySQL.
						</p>
					</div>
					<!-- Columna Herramientas y Sistemas -->
					<div>
						<h3
							class="font-headline-sm text-headline-sm text-on-surface mb-space-sm pb-1.5 border-b border-surface-container-high"
						>
							Herramientas
						</h3>
						<p class="font-body-md text-body-md text-on-surface-variant leading-relaxed">
							Git, GitHub, Docker, Linux CLI, Nginx, pruebas y optimización web.
						</p>
					</div>
				</div>
			</section>
			<!-- LÍNEA DIVISORIA EDITORIAL -->
			<div class="w-full h-px bg-surface-container-highest my-space-lg"></div>
			<!-- CONTACTO -->
			<section class="mb-space-lg scroll-mt-24" id="contacto">
				<h2 class="font-headline-lg text-headline-lg text-on-surface tracking-tight mb-space-md">
					Contacto
				</h2>
				<p class="font-body-lg text-body-lg text-on-surface leading-relaxed mb-space-md">
					Disponible para posiciones a tiempo completo, desarrollo backend o proyectos de ingeniería
					de software. Puedes escribirme directamente a <a
						class="text-primary hover:text-primary-container underline underline-offset-4 decoration-primary/40 hover:decoration-primary transition-all"
						href="mailto:cristian@example.com">cristian@example.com</a
					> o conectar a través de mis redes.
				</p>
				<div class="flex items-center gap-space-md pt-space-xs">
					<a
						class="bg-inverse-surface hover:bg-on-background text-inverse-on-surface font-label-md text-label-md px-4 py-2 rounded transition-colors inline-flex items-center gap-2"
						href="mailto:cristian@example.com"
					>
						<span>Enviar correo</span>
						<span class="text-xs">↗</span>
					</a>
					<a
						class="font-label-md text-label-md text-secondary hover:text-on-surface transition-colors"
						href="https://linkedin.com"
						rel="noopener noreferrer"
						target="_blank"
					>
						LinkedIn
					</a>
					<a
						class="font-label-md text-label-md text-secondary hover:text-on-surface transition-colors"
						href="https://github.com"
						rel="noopener noreferrer"
						target="_blank"
					>
						GitHub
					</a>
				</div>
			</section>
		</div>
	</div>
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
			href="mailto:cristian@example.com">Correo ↗</a
		>
	</div>
</footer>
