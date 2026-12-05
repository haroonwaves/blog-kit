import { getAllContentMeta, getContent } from '@haroonwaves/blog-kit-core';
import { ContentRenderer } from '@haroonwaves/blog-kit-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocsNavigation } from '@/components/docs-navigation';

const BASE_URL = 'https://blog-kit.haroonwaves.com';
const OG_IMAGE_URL = `${BASE_URL}/og-image.png`;
const DEFAULT_DOC_DESCRIPTION =
	'Documentation for Blog Kit — learn server-side markdown parsing, React rendering, search & filtering, and API reference.';

export const dynamicParams = false;

export function generateStaticParams() {
	const allContentMeta = getAllContentMeta({
		contentDirectory: './content',
		contentSubdirectory: 'docs',
	});
	return allContentMeta.map((meta) => ({ slug: meta.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;

	const doc = getContent(slug, {
		contentDirectory: './content',
		contentSubdirectory: 'docs',
	});

	if (!doc) {
		return {
			title: 'Documentation Not Found',
			description: 'The requested documentation page could not be found.',
		};
	}

	const description = doc.metadata.description || DEFAULT_DOC_DESCRIPTION;

	return {
		title: doc.metadata.title,
		description,
		keywords: [
			'blog-kit',
			'nextjs markdown blog',
			'react markdown renderer',
			'documentation',
			doc.metadata.title,
		],
		alternates: {
			canonical: `/docs/${slug}`,
		},
		openGraph: {
			title: `${doc.metadata.title} | Blog Kit Documentation`,
			description,
			type: 'article',
			publishedTime: doc.metadata.date,
			url: `${BASE_URL}/docs/${slug}`,
			siteName: 'Blog Kit',
			images: [
				{
					url: OG_IMAGE_URL,
					width: 1200,
					height: 630,
					alt: `${doc.metadata.title} | Blog Kit Documentation`,
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title: `${doc.metadata.title} | Blog Kit`,
			description,
			images: [OG_IMAGE_URL],
		},
	};
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;

	const doc = getContent(slug, {
		contentDirectory: './content',
		contentSubdirectory: 'docs',
	});

	if (!doc) notFound();

	const breadcrumbData = {
		'@context': 'https://schema.org',
		'@type': 'BreadcrumbList',
		itemListElement: [
			{
				'@type': 'ListItem',
				position: 1,
				name: 'Home',
				item: BASE_URL,
			},
			{
				'@type': 'ListItem',
				position: 2,
				name: 'Documentation',
				item: `${BASE_URL}/docs`,
			},
			{
				'@type': 'ListItem',
				position: 3,
				name: doc.metadata.title,
				item: `${BASE_URL}/docs/${slug}`,
			},
		],
	};

	return (
		<article className="space-y-8">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
			/>
			<ContentRenderer
				body={doc.body}
				metadata={doc.metadata}
				showDate={false}
				showReadingTime={false}
				showCategory={false}
			/>
			<DocsNavigation />
		</article>
	);
}
