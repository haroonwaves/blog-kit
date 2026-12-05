import type { LucideIcon } from 'lucide-react';
import { BookOpen, Compass, FileCode, Zap } from 'lucide-react';

export interface DocNavItem {
	title: string;
	href: string;
	description: string;
}

export interface DocSection {
	title: string;
	icon: LucideIcon;
	items: DocNavItem[];
}

export const docSections: DocSection[] = [
	{
		title: 'Introduction',
		icon: BookOpen,
		items: [
			{
				title: 'Overview',
				href: '/docs/overview',
				description: 'Architecture, packages, and why Blog Kit is built for Next.js App Router.',
			},
			{
				title: 'Getting Started',
				href: '/docs/getting-started',
				description: 'Install core & react packages and ship your first markdown site in minutes.',
			},
		],
	},
	{
		title: 'Guides & Reference',
		icon: Compass,
		items: [
			{
				title: 'Guides',
				href: '/docs/guides',
				description: 'Add instant search, category filtering, dark mode, and component overrides.',
			},
			{
				title: 'API Reference',
				href: '/docs/api-reference',
				description: 'Complete reference for core functions, React components, hooks, and types.',
			},
		],
	},
];

export const docQuickIcons: Record<string, LucideIcon> = {
	'/docs/overview': BookOpen,
	'/docs/getting-started': Zap,
	'/docs/guides': Compass,
	'/docs/api-reference': FileCode,
};

export const pageOrder: DocNavItem[] = docSections.flatMap((section) => section.items);
