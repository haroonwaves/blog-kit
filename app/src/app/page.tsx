import Link from 'next/link';
import type { Metadata } from 'next';
import {
	ArrowRight,
	BookOpen,
	Code2,
	ExternalLink,
	FileText,
	Filter,
	Layers,
	Palette,
	Sparkles,
	Terminal,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EditorialBackground } from '@/components/editorial-background';
import { InstallCommand } from '@/components/install-command';
import { CodeExample } from '@/components/code-example';

const BASE_URL = 'https://blog-kit.haroonwaves.com';

export const metadata: Metadata = {
	title: 'Blog Kit — Markdown Blog & Docs Toolkit for Next.js',
	description:
		'Build fast, SEO-friendly markdown blogs and documentation sites in Next.js App Router. Server-side frontmatter parsing, Prism syntax highlighting, and instant React search hooks.',
	keywords: [
		'nextjs markdown blog',
		'nextjs documentation toolkit',
		'markdown blog nextjs app router',
		'react 19 markdown renderer',
		'blog-kit',
		'static blog generator nextjs',
		'typescript markdown parser',
		'developer blog toolkit',
	],
	alternates: {
		canonical: '/',
	},
	openGraph: {
		title: 'Blog Kit — Markdown Blog & Docs Toolkit for Next.js',
		description:
			'Server-side frontmatter parsing, automatic reading time, Prism syntax highlighting, and instant search hooks—in two lightweight packages.',
		type: 'website',
		url: BASE_URL,
		images: [
			{
				url: `${BASE_URL}/og-image.png`,
				width: 1200,
				height: 630,
				alt: 'Blog Kit — Markdown Blog & Docs Toolkit for Next.js',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Blog Kit — Markdown Blog & Docs Toolkit for Next.js',
		description:
			'Build fast, SEO-friendly markdown blogs and documentation sites in Next.js App Router with zero CMS lock-in.',
		images: [`${BASE_URL}/og-image.png`],
	},
};

export default function HomePage() {
	const structuredData = {
		'@context': 'https://schema.org',
		'@type': 'SoftwareApplication',
		name: 'Blog Kit',
		applicationCategory: 'DeveloperApplication',
		operatingSystem: 'Cross-platform',
		offers: {
			'@type': 'Offer',
			price: '0',
			priceCurrency: 'USD',
		},
		description:
			'Next.js-first toolkit for building markdown-based blogs, documentation sites, and portfolios. Includes server-side frontmatter parsing and React 19 UI components.',
		url: BASE_URL,
		softwareVersion: '2.1.3',
		programmingLanguage: 'TypeScript',
		keywords:
			'nextjs markdown blog, react markdown renderer, documentation site generator, blog-kit',
		author: {
			'@type': 'Person',
			name: 'Haroon',
			url: 'https://github.com/haroonwaves',
		},
		codeRepository: 'https://github.com/haroonwaves/blog-kit',
	};

	return (
		<div className="relative min-h-screen overflow-hidden">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
			/>

			<EditorialBackground />

			<main className="relative z-10">
				{/* Hero Section */}
				<section className="px-6 pt-24 pb-28 sm:pt-32 sm:pb-36 lg:px-8">
					<div className="mx-auto max-w-5xl text-center">
						<div className="mb-10 flex justify-center">
							<div className="group inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-700 backdrop-blur-sm transition-colors hover:border-emerald-500/40 dark:text-emerald-300">
								<Sparkles className="h-3.5 w-3.5 transition-transform group-hover:rotate-12" />
								<span>Built for Next.js App Router &amp; React 19</span>
							</div>
						</div>

						<h1 className="mb-8 text-4xl font-bold leading-[1.18] tracking-tight sm:text-5xl lg:text-6xl">
							<span className="inline-block bg-linear-to-b from-foreground via-foreground to-foreground/60 bg-clip-text pb-1 text-transparent">
								Markdown Blogs &amp; Docs
								<br className="hidden sm:inline" /> Without the Boilerplate
							</span>
						</h1>

						<p className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
							Server-side frontmatter parsing, automatic reading time, Prism syntax highlighting,
							and instant client-side search—packaged into two clean, TypeScript-first libraries.
						</p>

						<div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
							<Link href="/docs/getting-started">
								<Button
									size="lg"
									className="group h-11 cursor-pointer gap-2 bg-foreground px-6 text-sm font-medium text-background transition-all hover:opacity-90 sm:text-base"
								>
									Get Started
									<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
								</Button>
							</Link>
							<a
								href="https://haroonwaves.com/blog"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex h-11 items-center gap-2 rounded-lg border border-border/70 bg-background/70 px-5 text-sm font-medium text-foreground/90 backdrop-blur-sm transition-colors hover:border-foreground/30 hover:bg-background sm:text-base"
							>
								<span>Live Demo</span>
								<ExternalLink className="h-4 w-4 text-muted-foreground" />
							</a>
						</div>

						<div className="mt-8 flex justify-center">
							<InstallCommand />
						</div>
					</div>
				</section>

				{/* Architecture: Two Focused Packages */}
				<section className="px-6 py-24 lg:px-8">
					<div className="mx-auto max-w-7xl">
						<div className="mb-12 text-center">
							<h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
								Two Focused Packages. Full Control.
							</h2>
							<p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
								Keep filesystem parsing on the server and markdown rendering in React—no heavy CMS
								or fragile MDX bundler config.
							</p>
						</div>

						<div className="grid gap-6 md:grid-cols-2">
							<div className="group relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-linear-to-br from-emerald-500/5 to-background/60 p-8 transition-[border-color,box-shadow] duration-200 hover:border-emerald-500/35 hover:shadow-[0_8px_30px_rgba(16,185,129,0.1)]">
								<div
									aria-hidden="true"
									className="pointer-events-none absolute right-0 top-0 h-28 w-28 translate-x-6 -translate-y-6 rounded-full bg-emerald-500/10 blur-2xl transition-colors group-hover:bg-emerald-500/20"
								/>
								<div className="relative">
									<div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
										@haroonwaves/blog-kit-core
									</div>
									<h3 className="mb-3 text-xl font-semibold">Server-Side Content Engine</h3>
									<p className="mb-4 leading-relaxed text-muted-foreground">
										Reads local markdown files in Node.js, parses YAML frontmatter via{' '}
										<code className="text-foreground">gray-matter</code>, computes reading time, and
										sorts posts newest-first.
									</p>
									<ul className="space-y-1.5 text-sm text-muted-foreground">
										<li>• Zero React or browser dependencies</li>
										<li>• Built for Next.js Server Components &amp; generateStaticParams</li>
									</ul>
								</div>
							</div>

							<div className="group relative overflow-hidden rounded-2xl border border-indigo-500/20 bg-linear-to-br from-indigo-500/5 to-background/60 p-8 transition-[border-color,box-shadow] duration-200 hover:border-indigo-500/35 hover:shadow-[0_8px_30px_rgba(99,102,241,0.1)]">
								<div
									aria-hidden="true"
									className="pointer-events-none absolute right-0 top-0 h-28 w-28 translate-x-6 -translate-y-6 rounded-full bg-indigo-500/10 blur-2xl transition-colors group-hover:bg-indigo-500/20"
								/>
								<div className="relative">
									<div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
										@haroonwaves/blog-kit-react
									</div>
									<h3 className="mb-3 text-xl font-semibold">Composable React UI &amp; Hooks</h3>
									<p className="mb-4 leading-relaxed text-muted-foreground">
										Renders GFM markdown with Prism code highlighting, heading anchor IDs, plus
										stateless <code className="text-foreground">ContentList</code>,{' '}
										<code className="text-foreground">Filter</code>, and{' '}
										<code className="text-foreground">useContent</code>.
									</p>
									<ul className="space-y-1.5 text-sm text-muted-foreground">
										<li>• Scoped bk: Tailwind classes never clash with your app</li>
										<li>• Override any element, card, or link renderer</li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</section>

				{/* Features Grid */}
				<section className="px-6 py-24 lg:px-8">
					<div className="mx-auto max-w-7xl">
						<div className="mb-16 text-center">
							<h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
								Why Developers Choose Blog Kit
							</h2>
							<p className="mx-auto max-w-2xl text-lg text-muted-foreground">
								Skip the repetitive remark/rehype plumbing and focus on your writing, docs, and
								design.
							</p>
						</div>

						<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
							{[
								{
									icon: Layers,
									title: 'App Router & SSG Native',
									description:
										'Designed around React Server Components and generateStaticParams so every post ships as fast static HTML.',
								},
								{
									icon: Code2,
									title: 'Prism Highlighting & GFM',
									description:
										'Out-of-the-box syntax highlighting, tables, task lists, raw HTML support, and automatic heading anchor IDs.',
								},
								{
									icon: Filter,
									title: 'Instant Search & Categories',
									description:
										'Drop in useContent, Filter, and ContentList for instant client-side search and category pills with zero backend.',
								},
								{
									icon: Palette,
									title: 'bk: Namespaced Styling',
									description:
										'Library utilities are prefixed with bk: so they never collide with your project’s Tailwind CSS config or theme.',
								},
								{
									icon: FileText,
									title: 'Auto Metadata & Reading Time',
									description:
										'Extracts title, description, date, categories, and reading time automatically from markdown frontmatter.',
								},
								{
									icon: Terminal,
									title: 'Escape Hatches Everywhere',
									description:
										'Pass custom link renderers, override markdown elements, or swap classNames—never fight rigid templates.',
								},
							].map((feature, index) => (
								<div
									key={index}
									className="group relative overflow-hidden rounded-2xl border border-border/60 bg-background/50 p-8 transition-[border-color,background-color,box-shadow] duration-200 hover:border-foreground/20 hover:bg-background/80 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.06)]"
								>
									<div
										aria-hidden="true"
										className="pointer-events-none absolute right-0 top-0 h-32 w-32 translate-x-8 -translate-y-8 rounded-full bg-emerald-500/5 blur-2xl transition-colors duration-200 group-hover:bg-emerald-500/10"
									/>
									<div className="relative">
										<div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-border/60 bg-background shadow-sm transition-[transform,border-color] duration-200 group-hover:scale-105 group-hover:border-foreground/30">
											<feature.icon className="h-5 w-5" />
										</div>
										<h3 className="mb-2.5 text-xl font-semibold">{feature.title}</h3>
										<p className="leading-relaxed text-muted-foreground">{feature.description}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Comparison Table */}
				<section className="px-6 py-20 lg:px-8">
					<div className="mx-auto max-w-7xl">
						<div className="mb-12 text-center">
							<h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
								How Blog Kit Compares
							</h2>
							<p className="text-lg text-muted-foreground">
								Own your markdown files in Git without wiring remark plugins from scratch
							</p>
						</div>

						<div className="overflow-hidden rounded-2xl border border-border/60 bg-background/85">
							<div className="overflow-x-auto">
								<table className="w-full">
									<thead>
										<tr className="border-b border-border/60">
											<th className="px-6 py-4 text-left text-sm font-semibold">Capability</th>
											<th className="px-6 py-4 text-left text-sm font-semibold">
												DIY Remark / Rehype
											</th>
											<th className="px-6 py-4 text-left text-sm font-semibold">Headless CMS</th>
											<th className="px-6 py-4 text-left text-sm font-semibold text-emerald-600 dark:text-emerald-400">
												Blog Kit
											</th>
										</tr>
									</thead>
									<tbody className="divide-y divide-border/40 text-sm">
										<tr>
											<td className="px-6 py-4 font-medium">Setup Time</td>
											<td className="px-6 py-4 text-muted-foreground">Hours of plugin wiring</td>
											<td className="px-6 py-4 text-muted-foreground">Account + SDK + schemas</td>
											<td className="px-6 py-4 font-medium text-foreground">
												Minutes with 2 packages
											</td>
										</tr>
										<tr>
											<td className="px-6 py-4 font-medium">Search &amp; Categories</td>
											<td className="px-6 py-4 text-muted-foreground">Build from scratch</td>
											<td className="px-6 py-4 text-muted-foreground">API rate limits / billing</td>
											<td className="px-6 py-4 font-medium text-foreground">
												Built-in useContent &amp; Filter
											</td>
										</tr>
										<tr>
											<td className="px-6 py-4 font-medium">CSS Isolation</td>
											<td className="px-6 py-4 text-muted-foreground">Manual prose styling</td>
											<td className="px-6 py-4 text-muted-foreground">Custom renderers needed</td>
											<td className="px-6 py-4 font-medium text-foreground">
												Scoped bk: classes + overrides
											</td>
										</tr>
										<tr>
											<td className="px-6 py-4 font-medium">Content Ownership</td>
											<td className="px-6 py-4 text-muted-foreground">Git / Markdown</td>
											<td className="px-6 py-4 text-muted-foreground">Vendor-hosted</td>
											<td className="px-6 py-4 font-medium text-foreground">
												100% Git &amp; Markdown
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</section>

				{/* Interactive Code Example */}
				<section className="px-6 py-24 lg:px-8">
					<div className="mx-auto max-w-5xl">
						<div className="mb-12 text-center">
							<h2 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
								Clean, Predictable API
							</h2>
							<p className="text-lg text-muted-foreground">
								This entire documentation site is built with Blog Kit itself
							</p>
						</div>

						<CodeExample />
					</div>
				</section>

				{/* Bottom CTA */}
				<section className="px-6 pt-12 pb-24 lg:px-8">
					<div className="mx-auto max-w-5xl">
						<div className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/85 p-10 text-center sm:p-14">
							<div
								aria-hidden="true"
								className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_0%,rgba(16,185,129,0.1),transparent)]"
							/>
							<div className="relative mx-auto max-w-2xl">
								<div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3.5 py-1 text-xs font-medium text-muted-foreground">
									<BookOpen className="h-3.5 w-3.5" />
									<span>Open Source • MIT License</span>
								</div>
								<h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
									Ready to ship your content site?
								</h2>
								<p className="mb-8 text-base leading-relaxed text-muted-foreground sm:text-lg">
									Go from an empty Next.js App Router project to a static, searchable markdown blog
									or docs site in minutes.
								</p>
								<div className="flex flex-wrap items-center justify-center gap-3">
									<Link href="/docs/getting-started">
										<Button
											size="lg"
											className="group h-11 cursor-pointer gap-2 bg-foreground px-6 text-sm font-medium text-background transition-all hover:opacity-90 sm:text-base"
										>
											Read the Guide
											<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
										</Button>
									</Link>
									<Link href="/docs">
										<Button
											size="lg"
											variant="outline"
											className="h-11 cursor-pointer border-border bg-background/60 px-6 text-sm font-medium transition-colors hover:border-foreground/40 hover:bg-background sm:text-base"
										>
											Browse Docs
										</Button>
									</Link>
								</div>
								<div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm">
									<Link href="/docs/overview" className="transition-colors hover:text-foreground">
										Overview
									</Link>
									<Link
										href="/docs/getting-started"
										className="transition-colors hover:text-foreground"
									>
										Getting Started
									</Link>
									<Link href="/docs/guides" className="transition-colors hover:text-foreground">
										Guides
									</Link>
									<Link
										href="/docs/api-reference"
										className="transition-colors hover:text-foreground"
									>
										API Reference
									</Link>
									<a
										href="https://github.com/haroonwaves/blog-kit"
										target="_blank"
										rel="noopener noreferrer"
										className="transition-colors hover:text-foreground"
									>
										GitHub
									</a>
								</div>
							</div>
						</div>
					</div>
				</section>
			</main>
		</div>
	);
}
