export function EditorialBackground() {
	return (
		<div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
			{/* Subtle architectural grid */}
			<div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.07)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_80%_60%_at_50%_0%,#000_55%,transparent_100%)]" />

			{/* Subtle animated editorial guide beams aligned to the grid (hidden on mobile) */}
			<div className="hidden sm:block absolute inset-x-0 top-0 h-[560px] mask-[radial-gradient(ellipse_75%_65%_at_50%_15%,#000_40%,transparent_100%)]">
				{/* Vertical margin-rule beams (aligned to 48px grid lines from left: 0) */}
				<div className="animate-grid-beam-y motion-reduce:animate-none absolute top-0 left-[96px] h-40 w-px bg-linear-to-b from-transparent via-emerald-400/35 to-transparent sm:left-[240px] lg:left-[336px]" />
				<div
					className="animate-grid-beam-y motion-reduce:animate-none absolute top-0 left-[288px] h-44 w-px bg-linear-to-b from-transparent via-indigo-400/35 to-transparent md:left-[624px] lg:left-[960px]"
					style={{ animationDelay: '3.5s', animationDuration: '11s' }}
				/>

				{/* Horizontal prose-line beams */}
				<div
					className="animate-grid-beam-x motion-reduce:animate-none absolute top-[144px] left-0 h-px w-48 bg-linear-to-r from-transparent via-emerald-400/30 to-transparent"
					style={{ animationDelay: '1.5s' }}
				/>
				<div
					className="animate-grid-beam-x motion-reduce:animate-none absolute top-[336px] left-0 h-px w-56 bg-linear-to-r from-transparent via-indigo-400/30 to-transparent"
					style={{ animationDelay: '6s', animationDuration: '14s' }}
				/>
			</div>

			{/* Ambient top spotlights with gentle drift */}
			<div className="animate-glow-drift motion-reduce:animate-none absolute -top-40 left-1/2 h-[420px] w-[760px] rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/12" />
			<div
				className="animate-glow-drift motion-reduce:animate-none absolute -top-24 left-1/3 h-[320px] w-[520px] rounded-full bg-indigo-500/8 blur-[110px] dark:bg-indigo-500/12"
				style={{ animationDelay: '4s', animationDuration: '13s' }}
			/>
		</div>
	);
}
