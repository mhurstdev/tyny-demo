import styles from './svg.module.css';

export type IconId =
	| 'lock'
	| 'unlock'
	| 'three-dots'
	| 'download'
	| 'compare'
	| 'external-link'
	| 'cross'
	| 'chevron-left'
	| 'arrow-up'
	| 'arrow-down'
	| 'sort-arrows'
	| 'check';

export type FlagId =
	| 'argentina'
	| 'australia'
	| 'austria'
	| 'bangladesh'
	| 'belgium'
	| 'brazil'
	| 'bulgaria'
	| 'canada'
	| 'chile'
	| 'china'
	| 'colombia'
	| 'croatia'
	| 'czech-republic'
	| 'denmark'
	| 'ecuador'
	| 'estonia'
	| 'finland'
	| 'france'
	| 'germany'
	| 'hong-kong'
	| 'hungary'
	| 'india'
	| 'indonesia'
	| 'ireland'
	| 'israel'
	| 'italy'
	| 'japan'
	| 'kenya'
	| 'latvia'
	| 'lithuania'
	| 'malaysia'
	| 'mena'
	| 'mexico'
	| 'montenegro'
	| 'netherlands'
	| 'new-zealand'
	| 'nigeria'
	| 'norway'
	| 'pakistan'
	| 'peru'
	| 'philippines'
	| 'poland'
	| 'portugal'
	| 'romania'
	| 'serbia'
	| 'singapore'
	| 'slovakia'
	| 'slovenia'
	| 'south-africa'
	| 'south-korea'
	| 'spain'
	| 'sri-lanka'
	| 'sweden'
	| 'switzerland'
	| 'taiwan'
	| 'thailand'
	| 'turkey'
	| 'ukraine'
	| 'united-kingdom'
	| 'united-states'
	| 'uruguay'
	| 'vietnam'
	| 'unselected'
	| 'north-america'
	| 'latin-america'
	| 'europe-middle-east-africa'
	| 'asia-pacific'
	| 'global';

type SvgProps = Omit<React.SVGAttributes<SVGElement>, 'width' | 'height'> & {
	size?: number;
	width?: number;
	height?: number;
	title?: string;
	titleId?: string;
	category: 'flags' | 'icons';
	name: FlagId | IconId;
};

export const Svg: React.FC<SvgProps> = ({
	name,
	category,
	size,
	width = category === 'flags' ? 32 : 20,
	height = category === 'flags' ? 24 : 20,
	title,
	titleId,
	...rest
}) => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		aria-hidden="true"
		focusable="false"
		pointerEvents="none"
		width={width ? width : size}
		height={height ? height : size}
		aria-labelledby={titleId}
		className={styles.base}
		{...rest}
	>
		{title && titleId ? <title id={titleId}>{title}</title> : null}
		<use
			xlinkHref={`/app/components/01-atoms/svg/${category}/sprite.svg#${name}`}
		></use>
	</svg>
);
