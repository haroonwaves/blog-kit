'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollToTop() {
	const pathname = usePathname();

	useEffect(() => {
		const timeoutId = setTimeout(() => {
			window.scrollTo({
				top: 0,
				behavior: 'smooth',
			});
		}, 0);

		return () => clearTimeout(timeoutId);
	}, [pathname]);

	return null;
}
