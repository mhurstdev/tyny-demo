import { clsx } from 'clsx';
import { Link } from 'react-router';

import { type FlagId, type IconId, Svg } from '../svg/svg.tsx';

import styles from './button.module.css';

export type CommonProps = {
	id?: string;
	text?: string;
	variant?: 'primary' | 'secondary' | 'declined' | 'approved';
	className?: string;
	onClick?: () => void;
	icon?: { category: 'flags' | 'icons'; name: FlagId | IconId };
};

export type ButtonProps = {
	type: 'button' | 'submit' | 'reset';
};

export type ButtonLinkProps = {
	href: string;
	openNewWindow?: boolean;
};

export type TButtonWithChildren = CommonProps &
	ButtonProps &
	React.PropsWithChildren;
export type TButtonLinkWithChildren = CommonProps &
	ButtonLinkProps &
	React.PropsWithChildren;

export const Button: React.FC<TButtonWithChildren> = ({
	text,
	type,
	variant = 'primary',
	className = '',
	children,
	onClick,
	icon,
	...rest
}) => {
	return (
		<button
			type={type}
			onClick={onClick}
			className={clsx(styles.button, styles[variant], className)}
			{...rest}
		>
			{icon ? (
				<Svg
					category={icon.category}
					name={icon.name}
					className={styles.icon}
				/>
			) : null}
			{text}
			{children ? children : null}
		</button>
	);
};

export const ButtonLink: React.FC<TButtonLinkWithChildren> = ({
	text,
	href,
	openNewWindow,
	variant = 'primary',
	className = '',
	children,
	onClick,
	icon,
	...rest
}) => {
	return (
		<Link
			to={href}
			onClick={onClick}
			className={clsx(styles.button, styles[variant], className)}
			{...rest}
			target={openNewWindow ? '_blank' : undefined}
		>
			{icon ? (
				<Svg
					category={icon.category}
					name={icon.name}
					className={styles.icon}
				/>
			) : null}
			{text}
			{children ? children : null}
		</Link>
	);
};
