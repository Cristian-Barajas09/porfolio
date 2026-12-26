import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';

import 'dayjs/locale/es';

dayjs.locale('es');

export type WorkExperience = {
	id: number;
	from: Dayjs;
	to?: Dayjs;
	description: string;
	title: string;
	highlights: string[];
};

export const workExperience: WorkExperience[] = [
	{
		id: 1,
		title: 'Maquetador de paginas web',
		from: dayjs('2022-01-01'),
		to: dayjs('2023-09-01'),
		description:
			'Preparación de contenidos para publicación con wordpress. Optimización de imágenes y análisis de datos.',
		highlights: [
			'Preparación de contenidos para publicación con wordpress. Optimización de imágenes y análisis de datos.'
		]
	},
	{
		id: 2,
		title: 'Kunaisoft',
		from: dayjs('2023-06-01'),
		to: dayjs('2026-01-01'),
		description: 'Desarrollador Full Stack',
		highlights: [
			'Desarrollo de los sistemas centrales de CRM y comisiones de Templaris S.R.L. con Laravel y Vue.js (80% del código base en 6 meses) y posterior mantenimiento.',
			'Diseño e implementación de la API principal de Centro Clínico Betel con .NET 9 y C#, mejorando los tiempos de respuesta.',
			'Co-liderazgo de la migración del sistema central de Templaris S.R.L. de PHP 7.2 a PHP 8.4 (50% de la contribución).',
			'Desarrollo de bots en Python y JavaScript para Templaris S.R.L., aumentando la productividad operativa en un 75%.',
			'Participación en la migración de la plataforma social Workplace (Meta) a WordPress (50% del proyecto en 2 meses).'
		]
	},
	{
		id: 3,
		title: 'Remax Momentum',
		from: dayjs('2026-01-01'),
		to: dayjs('2026-08-01'),
		description: 'Desarrollador Full Stack',
		highlights: [
			'Construcción y mantenimiento de aplicaciones web Full Stack con Next.js, React y Python (Django).',
			'Diseño y optimización de consultas SQL de alto tráfico en bases de datos relacionales (PostgreSQL).',
			'Creación y mantenimiento de flujos de trabajo automatizados con n8n y scripts en Python.',
			'Soporte y mantenimiento de servicios desplegados en AWS.'
		]
	},
	{
		id: 4,
		title: 'Dialect4u',
		from: dayjs('2026-10-01'),
		description: 'Desarrollador Python',
		highlights: [
			'Desarrollo de una herramienta de línea de comandos (CLI) en Python para interpretar fechas expresadas en lenguaje natural hablado, integrada con Jev.',
			'Mantenimiento y desarrollo de nuevas funcionalidades mediante la integración con la API de Jev.'
		]
	}
];
