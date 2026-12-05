import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/app/header';
import { BlogKitMarketing } from '@/components/blog-kit-marketing';

import '@haroonwaves/blog-kit-react/dist/index.css'; // For Prism styles
import '@haroonwaves/blog-kit-react/dist/style.css'; // For Component styles
import './globals.css';

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

const BASE_URL = 'https://blog-kit.haroonwaves.com';
const SITE_TITLE = 'Blog Kit — Markdown Blog & Docs Toolkit for Next.js';
const SITE_DESCRIPTION =
	'Ship fast, SEO-ready markdown blogs and documentation sites in Next.js App Router. Server-side frontmatter parsing, Prism syntax highlighting, and instant React search hooks.';

export const metadata: Metadata = {
	metadataBase: new URL(BASE_URL),
	title: {
		default: SITE_TITLE,
		template: '%s | Blog Kit',
	},
	description: SITE_DESCRIPTION,
	keywords: [
		'nextjs markdown blog',
		'nextjs documentation toolkit',
		'blog-kit',
		'haroonwaves blog-kit',
		'react 19 markdown renderer',
		'nextjs app router blog',
		'markdown frontmatter parser',
		'static site generator nextjs',
		'typescript blog engine',
		'react content list',
		'prism syntax highlighting nextjs',
		'developer blog template',
	],
	authors: [{ name: 'Haroon', url: 'https://github.com/haroonwaves' }],
	creator: 'Haroon',
	publisher: 'Haroon',
	alternates: {
		canonical: '/',
	},
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	openGraph: {
		type: 'website',
		locale: 'en_US',
		url: BASE_URL,
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		siteName: 'Blog Kit',
		images: [
			{
				url: `${BASE_URL}/og-image.png`,
				width: 1200,
				height: 630,
				alt: SITE_TITLE,
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		images: [`${BASE_URL}/og-image.png`],
		creator: '@haroonwaves',
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
	icons: {
		icon: '/favicon.ico',
		shortcut: '/favicon.ico',
	},
	manifest: '/site.webmanifest',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
				<ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
					<Header />
					{children}
					<BlogKitMarketing />
				</ThemeProvider>
			</body>
		</html>
	);
}
