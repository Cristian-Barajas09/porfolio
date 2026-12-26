export type Project = {
	id: number;
	title: string;
	description: string;
	techLabel?: string;
	stack?: string[];
	inWork: boolean;
	featured?: boolean;
	link: {
		href: string;
		label: string;
		external?: boolean;
	};
};

export const projects: Project[] = [
	{
		id: 1,
		title: 'HealthChecker',
		techLabel: 'Laravel · Angular',
		description:
			'Aplicación para monitorear en tiempo real la disponibilidad, latencias y códigos de respuesta de sitios web y APIs críticas, emitiendo alertas ante anomalías.',
		stack: ['Laravel', 'Angular', 'HTTP Ping Worker', 'REST API'],
		inWork: true,
		featured: true,
		link: {
			href: 'https://github.com/Cristian-Barajas09',
			label: 'Ver en GitHub',
			external: true
		}
	},
	{
		id: 2,
		title: 'Centro Médico Ser',
		techLabel: 'PHP · Tailwind CSS',
		description:
			'Portal web y sistema de gestión de citas para clínica médica, permitiendo la reserva digital de consultas por especialidad médica y visualización accesible de servicios.',
		inWork: false,
		link: {
			href: 'https://centromedicoser.cl/',
			label: 'Visitar sitio',
			external: true
		}
	},
	{
		id: 3,
		title: 'Cv Reader',
		techLabel: 'Python',
		description:
			'API para leer currículums vitae (actualmente solo PDF) y retornar información útil para páginas que requieran obtener los datos de una persona de forma automática.',
		stack: ['Python', 'PDF parsing', 'REST API'],
		inWork: true,
		link: {
			href: 'https://github.com/Cristian-Barajas09/cv_reader',
			label: 'Ver en GitHub',
			external: true
		}
	}
];
