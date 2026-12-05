import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { docQuickIcons, docSections } from '../../config/docs';

const BASE_URL = 'https://blog-kit.haroonwaves.com';
const OG_IMAGE_URL = `${BASE_URL}/og-image.png`;
const DOCS_DESCRIPTION =
	'Complete documentation for Blog Kit — learn server-side markdown parsing, React rendering, search & category filtering, and API reference.';

export const metadata: Metadata = {
	title: 'Documentation',
	description: DOCS_DESCRIPTION,
	alternates: {
		canonical: '/docs',
	},
	openGraph: {
		title: 'Documentation | Blog Kit',
		description: DOCS_DESCRIPTION,
		type: 'website',
		url: `${BASE_URL}/docs`,
		images: [
			{
				url: OG_IMAGE_URL,
				width: 1200,
				height: 630,
				alt: 'Blog Kit Documentation',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Documentation | Blog Kit',
		description: DOCS_DESCRIPTION,
		images: [OG_IMAGE_URL],
	},
};

export default function DocsPage() {
	return (
		<div className="mx-auto max-w-5xl">
			{/* Hero Section */}
			<div className="mb-14 text-center">
				<div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/50 px-4 py-1.5 text-sm font-medium text-muted-foreground backdrop-blur-sm">
					<BookOpen className="h-4 w-4" />
					<span>Documentation</span>
				</div>
				<h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
					<span className="bg-linear-to-b from-foreground to-foreground/60 bg-clip-text text-transparent">
						Blog Kit Docs
					</span>
				</h1>
				<p className="mx-auto max-w-2xl text-base text-muted-foreground sm:text-lg">
					Everything you need to build a fast, SEO-ready markdown blog or documentation site with
					Next.js App Router.
				</p>
			</div>

			{/* Quick Start Banner */}
			<div className="mb-14 overflow-hidden rounded-2xl border border-emerald-500/20 bg-linear-to-br from-emerald-500/5 to-indigo-500/5 p-8 backdrop-blur-sm">
				<div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
					<div>
						<h2 className="mb-2 text-2xl font-bold">New to Blog Kit?</h2>
						<p className="text-muted-foreground">
							Install core &amp; react and ship your first markdown site in minutes.
						</p>
					</div>
					<Link href="/docs/getting-started">
						<Button
							size="lg"
							className="group cursor-pointer gap-2 bg-foreground text-background transition-all hover:opacity-90"
						>
							Get Started
							<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
						</Button>
					</Link>
				</div>
			</div>

			{/* Documentation Sections */}
			<div className="space-y-12">
				{docSections.map((section) => (
					<div key={section.title}>
						<div className="mb-6 flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/60 bg-background shadow-sm">
								<section.icon className="h-5 w-5" />
							</div>
							<h2 className="text-2xl font-bold">{section.title}</h2>
						</div>
						<div className="grid gap-4 sm:grid-cols-2">
							{section.items.map((item) => {
								const ItemIcon = docQuickIcons[item.href] ?? section.icon;
								return (
									<Link
										key={item.href}
										href={item.href}
										className="group relative overflow-hidden rounded-xl border border-border/60 bg-background/50 p-6 backdrop-blur-sm transition-all hover:border-foreground/20 hover:bg-background/80 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.06)]"
									>
										<div
											aria-hidden="true"
											className="pointer-events-none absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-emerald-500/5 blur-2xl transition-all group-hover:bg-emerald-500/10"
										/>
										<div className="relative flex items-start justify-between gap-4">
											<div className="space-y-2">
												<div className="flex items-center gap-2.5">
													<ItemIcon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
													<h3 className="text-lg font-semibold">{item.title}</h3>
												</div>
												<p className="text-sm text-muted-foreground">{item.description}</p>
											</div>
											<ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-foreground" />
										</div>
									</Link>
								);
							})}
						</div>
					</div>
				))}
			</div>

			{/* Footer CTA */}
			<div className="mt-16 rounded-2xl border border-border/60 bg-background/50 p-8 text-center backdrop-blur-sm">
				<h2 className="mb-3 text-2xl font-bold">Need Help?</h2>
				<p className="mb-6 text-muted-foreground">
					Can&apos;t find what you&apos;re looking for? Check out our GitHub repository or open an
					issue.
				</p>
				<a
					href="https://github.com/haroonwaves/blog-kit/issues"
					target="_blank"
					rel="noopener noreferrer"
				>
					<Button variant="outline" className="cursor-pointer gap-2">
						View on GitHub
						<ArrowRight className="h-4 w-4" />
					</Button>
				</a>
			</div>
		</div>
	);
}
