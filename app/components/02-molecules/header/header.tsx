import type { IBook } from '../book/book.tsx';

import { clsx } from 'clsx';

import { Logo } from '~/components/01-atoms/logo/logo.tsx';

import styles from './header.module.css';

export interface IHeader extends React.PropsWithChildren {
	books: IBook[];
	className?: string;
}

export const Header: React.FC<IHeader> = ({ className, books, ...rest }) => {
	return (
		<header
			className={clsx(styles.base, 'wrapper', className)}
			data-e2e-id="header"
			{...rest}
		>
			<Logo />
			<nav>
				<ul>
					<li>
						<a href="/">Dashboard</a>
					</li>
					<li>
						<a href="/">Market Overview</a>
					</li>
					<li>
						<a href="/">Forecasts</a>
					</li>
					<li>
						<a href="/">Compare</a>
					</li>
				</ul>
			</nav>
			<p>User management dropdown</p>
		</header>
	);
};
