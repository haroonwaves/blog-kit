export function EditorialBackground() {
	return (
		<div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
			{/* Subtle architectural grid */}
			<div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(128,128,128,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.07)_1px,transparent_1px)] bg-size-[48px_48px] mask-[radial-gradient(ellipse_80%_60%_at_50%_0%,#000_55%,transparent_100%)]" />

			{/* Ambient top spotlights */}
			<div className="absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/12" />
			<div className="absolute -top-24 left-1/3 h-[320px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/8 blur-[110px] dark:bg-indigo-500/12" />
		</div>
	);
}
