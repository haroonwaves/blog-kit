'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

type TabKey = 'server' | 'client' | 'markdown';
type TokenKind = 'plain' | 'kw' | 'str' | 'type' | 'fn' | 'num' | 'comment' | 'prop' | 'tag';
type Token = readonly [text: string, kind?: TokenKind];

const TOKEN_CLASSES: Record<TokenKind, string> = {
	plain: 'text-foreground/90',
	kw: 'text-purple-600 dark:text-purple-400',
	str: 'text-emerald-600 dark:text-emerald-400',
	type: 'text-amber-600 dark:text-amber-300',
	fn: 'text-blue-600 dark:text-blue-400',
	num: 'text-orange-600 dark:text-orange-400',
	comment: 'italic text-muted-foreground',
	prop: 'text-sky-700 dark:text-sky-300',
	tag: 'text-rose-600 dark:text-rose-400',
};

interface TabConfig {
	key: TabKey;
	label: string;
	filename: string;
	lines: ReadonlyArray<ReadonlyArray<Token>>;
}

const TABS: TabConfig[] = [
	{
		key: 'server',
		label: 'Server (RSC / SSG)',
		filename: 'app/blog/[slug]/page.tsx',
		lines: [
			[
				['import', 'kw'],
				[' { '],
				['getAllContentMeta', 'fn'],
				[', '],
				['getContent', 'fn'],
				[' } '],
				['from', 'kw'],
				[' '],
				["'@haroonwaves/blog-kit-core'", 'str'],
				[';'],
			],
			[
				['import', 'kw'],
				[' { '],
				['ContentRenderer', 'type'],
				[' } '],
				['from', 'kw'],
				[' '],
				["'@haroonwaves/blog-kit-react'", 'str'],
				[';'],
			],
			[
				['import', 'kw'],
				[' { '],
				['notFound', 'fn'],
				[' } '],
				['from', 'kw'],
				[' '],
				["'next/navigation'", 'str'],
				[';'],
			],
			[],
			[
				['export', 'kw'],
				[' '],
				['function', 'kw'],
				[' '],
				['generateStaticParams', 'fn'],
				['() {'],
			],
			[['  '], ['return', 'kw'], [' '], ['getAllContentMeta', 'fn'], ['({']],
			[
				['    '],
				['contentDirectory', 'prop'],
				[': '],
				['process', 'type'],
				['.', 'plain'],
				['cwd', 'fn'],
				['(),'],
			],
			[['    '], ['contentSubdirectory', 'prop'], [': '], ["'content/blog'", 'str'], [',']],
			[
				['  }).'],
				['map', 'fn'],
				['(('],
				['post', 'plain'],
				[') => ({ '],
				['slug', 'prop'],
				[': post.slug }));'],
			],
			[['}']],
			[],
			[
				['export default async function', 'kw'],
				[' '],
				['BlogPostPage', 'fn'],
				['({ '],
				['params', 'prop'],
				[' }: { '],
				['params', 'prop'],
				[': '],
				['Promise', 'type'],
				['<{ '],
				['slug', 'prop'],
				[': '],
				['string', 'type'],
				[' }> }) {'],
			],
			[['  '], ['const', 'kw'], [' { slug } = '], ['await', 'kw'], [' params;']],
			[['  '], ['const', 'kw'], [' post = '], ['getContent', 'fn'], ['(slug, {']],
			[
				['    '],
				['contentDirectory', 'prop'],
				[': '],
				['process', 'type'],
				['.'],
				['cwd', 'fn'],
				['(),'],
			],
			[['    '], ['contentSubdirectory', 'prop'], [': '], ["'content/blog'", 'str'], [',']],
			[['  });']],
			[],
			[['  '], ['if', 'kw'], [' (!post) '], ['notFound', 'fn'], ['();']],
			[],
			[
				['  '],
				['return', 'kw'],
				[' <'],
				['ContentRenderer', 'tag'],
				[' '],
				['body', 'prop'],
				['={post.body} '],
				['metadata', 'prop'],
				['={post.metadata} />;'],
			],
			[['}']],
		],
	},
	{
		key: 'client',
		label: 'Search & Filter',
		filename: 'app/blog/content-list.tsx',
		lines: [
			[["'use client'", 'str'], [';']],
			[],
			[
				['import', 'kw'],
				[' { '],
				['ContentList', 'type'],
				[', '],
				['Filter', 'type'],
				[', '],
				['useContent', 'fn'],
				[' } '],
				['from', 'kw'],
				[' '],
				["'@haroonwaves/blog-kit-react'", 'str'],
				[';'],
			],
			[
				['import type', 'kw'],
				[' { '],
				['ContentMeta', 'type'],
				[' } '],
				['from', 'kw'],
				[' '],
				["'@haroonwaves/blog-kit-react'", 'str'],
				[';'],
			],
			[
				['import', 'kw'],
				[' '],
				['Link', 'type'],
				[' '],
				['from', 'kw'],
				[' '],
				["'next/link'", 'str'],
				[';'],
			],
			[],
			[
				['export function', 'kw'],
				[' '],
				['BlogIndex', 'fn'],
				['({ '],
				['posts', 'prop'],
				[' }: { '],
				['posts', 'prop'],
				[': '],
				['ContentMeta', 'type'],
				['[] }) {'],
			],
			[
				['  '],
				['const', 'kw'],
				[
					' { metadata, searchTerm, setSearchTerm, selectedCategory, setSelectedCategory, categories } =',
				],
			],
			[['    '], ['useContent', 'fn'], ['(posts);']],
			[],
			[['  '], ['return', 'kw'], [' (']],
			[
				['    <'],
				['div', 'tag'],
				[' '],
				['className', 'prop'],
				['='],
				['"space-y-8"', 'str'],
				['>'],
			],
			[['      <'], ['Filter', 'tag']],
			[
				['        '],
				['searchTerm', 'prop'],
				['={searchTerm}'],
				[' '],
				['setSearchTerm', 'prop'],
				['={setSearchTerm}'],
			],
			[
				['        '],
				['selectedCategory', 'prop'],
				['={selectedCategory}'],
				[' '],
				['setSelectedCategory', 'prop'],
				['={setSelectedCategory}'],
			],
			[
				['        '],
				['categories', 'prop'],
				['={categories}'],
				[' '],
				['contentCount', 'prop'],
				['={metadata.length}'],
			],
			[['      />']],
			[['      <'], ['ContentList', 'tag']],
			[['        '], ['metadata', 'prop'], ['={metadata}']],
			[
				['        '],
				['renderLink', 'prop'],
				['={(href, children) => <'],
				['Link', 'tag'],
				[' '],
				['href', 'prop'],
				['={href}>{children}</'],
				['Link', 'tag'],
				['>}'],
			],
			[['      />']],
			[['    </'], ['div', 'tag'], ['>']],
			[['  );']],
			[['}']],
		],
	},
	{
		key: 'markdown',
		label: 'Markdown Post',
		filename: 'content/blog/hello-world.md',
		lines: [
			[['---', 'comment']],
			[['title', 'prop'], [': '], ['Shipping Fast with Next.js & Blog Kit', 'str']],
			[
				['description', 'prop'],
				[': '],
				['Build a static, SEO-friendly markdown blog in minutes.', 'str'],
			],
			[['date', 'prop'], [': '], ['2026-01-15', 'num']],
			[['categories', 'prop'], [':']],
			[['  - '], ['Next.js', 'str']],
			[['  - '], ['TypeScript', 'str']],
			[['---', 'comment']],
			[],
			[['## Why Markdown + App Router?', 'kw']],
			[],
			[['Write locally in plain Markdown with '], ['**GitHub Flavored Markdown**', 'fn'], [',']],
			[
				['automatic '],
				['**reading time**', 'fn'],
				[', heading anchor links, and '],
				['**Prism**', 'fn'],
				[' syntax'],
			],
			[['highlighting—zero database or CMS lock-in required.']],
		],
	},
];

export function CodeExample() {
	const [activeTab, setActiveTab] = useState<TabKey>('server');
	const [copied, setCopied] = useState(false);
	const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		return () => {
			if (timerRef.current) clearTimeout(timerRef.current);
		};
	}, []);

	const current = TABS.find((t) => t.key === activeTab) ?? TABS[0];
	const rawCode = current.lines.map((line) => line.map(([text]) => text).join('')).join('\n');

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(rawCode);
			setCopied(true);
			if (timerRef.current) clearTimeout(timerRef.current);
			timerRef.current = setTimeout(() => setCopied(false), 2000);
		} catch {
			// Clipboard API may be unavailable in restricted contexts.
		}
	};

	return (
		<div className="overflow-hidden rounded-2xl border border-border/60 bg-card/80 shadow-2xl backdrop-blur-sm">
			{/* Window bar */}
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 bg-muted/30 px-4 py-3">
				<div className="flex items-center gap-3">
					<div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
						<span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
						<span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
						<span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
					</div>
					<div className="flex flex-wrap items-center gap-1">
						{TABS.map((tab) => (
							<button
								key={tab.key}
								type="button"
								onClick={() => {
									setActiveTab(tab.key);
									setCopied(false);
								}}
								className={cn(
									'cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
									activeTab === tab.key
										? 'bg-foreground text-background'
										: 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground'
								)}
							>
								{tab.label}
							</button>
						))}
					</div>
				</div>

				<div className="flex items-center gap-3">
					<span className="hidden font-mono text-xs text-muted-foreground sm:inline">
						{current.filename}
					</span>
					<button
						type="button"
						onClick={() => void handleCopy()}
						aria-label="Copy code snippet"
						className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border/60 bg-background/60 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
					>
						{copied ? (
							<>
								<Check className="h-3.5 w-3.5 text-emerald-500" />
								<span>Copied</span>
							</>
						) : (
							<>
								<Copy className="h-3.5 w-3.5" />
								<span>Copy</span>
							</>
						)}
					</button>
				</div>
			</div>

			{/* Code body */}
			<div className="overflow-x-auto p-5 sm:p-6">
				<pre className="font-mono text-xs leading-relaxed sm:text-sm">
					<code>
						{current.lines.map((line, lineIdx) => (
							<span key={lineIdx} className="block min-h-[1.4em]">
								{line.map(([text, kind = 'plain'], tokenIdx) => (
									<span key={tokenIdx} className={TOKEN_CLASSES[kind]}>
										{text}
									</span>
								))}
							</span>
						))}
					</code>
				</pre>
			</div>
		</div>
	);
}
