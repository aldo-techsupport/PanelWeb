import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

//#region app/lib/utils.ts
/** Utility class merger used across components. */
function cn(...inputs) {
	return twMerge(clsx(inputs));
}

export { cn as c };
//# sourceMappingURL=utils-BfrtGQwS.mjs.map
