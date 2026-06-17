import type { ComponentPropsWithoutRef, ElementType, ReactNode } from 'react';

import styles from './text.module.css';

export type TextVariant = 'h1' | 'h2' | 'h3' | 'body' | 'caption';

type TextProps<T extends ElementType = 'p'> = {
	variant: TextVariant;
	as?: T;
	children: ReactNode;
} & ComponentPropsWithoutRef<T>;

export const Text = <T extends ElementType = 'p'>({
	variant,
	as,
	children,
	className = '',
	...restProps
}: TextProps<T>) => {
	const Component = as || (variant.startsWith('h') ? variant : 'p');

	const combinedClasses =
		`${styles.base} ${styles[variant]} ${className}`.trim();

	return (
		<Component className={combinedClasses} {...restProps}>
			{children}
		</Component>
	);
};
