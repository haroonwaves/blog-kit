import React from 'react';

export interface BlogKitBadgeProps {
	className?: string;
}

/**
 * Floating "Built with Blog-kit" badge rendered by ContentRenderer when `showBuiltWith` is true.
 */
export function BlogKitBadge({ className = '' }: BlogKitBadgeProps) {
	return (
		<div
			className={`bk:fixed bk:bottom-4 bk:right-4 bk:z-50 bk:m-0 ${className}`}
			style={{ position: 'fixed', bottom: '1rem', right: '1rem', zIndex: 50, margin: 0 }}
		>
			<a
				href="https://blog-kit.haroonwaves.com/"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Built with Blog-kit"
				className="bk:group bk:flex bk:items-center bk:rounded-full bk:border bk:border-zinc-200 bk:dark:border-zinc-800 bk:bg-white/80 bk:dark:bg-zinc-900/80 bk:p-1 bk:shadow-sm bk:backdrop-blur-sm bk:opacity-50 bk:hover:opacity-100 bk:hover:pr-4 bk:transition-all bk:duration-500 bk:ease-in-out"
			>
				<div className="bk:flex bk:h-7 bk:w-7 bk:shrink-0 bk:items-center bk:justify-center bk:rounded-full bk:bg-zinc-950 bk:dark:bg-zinc-50 bk:shadow-sm bk:transition-transform bk:duration-500 bk:group-hover:rotate-360">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="14"
						height="14"
						viewBox="0 0 24 24"
						fill="none"
						aria-hidden="true"
						className="bk:text-white bk:dark:text-black"
					>
						<rect x="3" y="3" width="7.5" height="18" rx="2.5" fill="currentColor" />
						<rect x="12.5" y="3" width="8.5" height="10.5" rx="2.5" fill="currentColor" />
						<rect
							x="12.5"
							y="15.5"
							width="8.5"
							height="5.5"
							rx="2.5"
							fill="currentColor"
							fillOpacity="0.45"
						/>
					</svg>
				</div>
				<div className="bk:max-w-0 bk:overflow-hidden bk:opacity-0 bk:transition-all bk:duration-500 bk:ease-in-out bk:group-hover:max-w-xs bk:group-hover:pl-2 bk:group-hover:opacity-100">
					<span className="bk:whitespace-nowrap bk:text-[11px] bk:font-bold bk:text-zinc-700 bk:dark:text-zinc-300">
						Built with Blog-kit
					</span>
				</div>
			</a>
		</div>
	);
}
