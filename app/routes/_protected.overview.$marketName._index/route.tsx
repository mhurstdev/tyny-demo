import type { TCellId } from '~/state/market/graph/types';

import { clsx } from 'clsx';
import { Fragment, useState } from 'react';

import styles from './route.module.css';

import {
	MEDIA_TYPES,
	YEARS,
	grandTotalId,
	shareId,
	totalId,
	valueId,
	yoyId,
} from '~/state/market/data/market-config';
import { useMarketStore } from '~/state/market/store/hooks';

const statusClass = (error: string | undefined, warning: string | undefined) =>
	error ? styles.cellError : warning ? styles.cellWarning : undefined;

const messageClass = (error: string | undefined) =>
	error ? styles.messageError : styles.messageWarning;

// Editable YOY — typing a percentage back-solves the same-year value via the
// store's inverse, then the whole grid re-evaluates. A local draft string is
// shown while focused so the field reflects what you type, not the value the
// engine recomputes on every keystroke.
function YoyInput({ id }: { id: TCellId }) {
	const cell = useMarketStore((s) => s.cells[id]);
	const setCellValue = useMarketStore((s) => s.setCellValue);

	const setSelectedCellId = useMarketStore(
		(store) => store.setSelectedCellId,
	);

	const [draft, setDraft] = useState<string | null>(null);
	if (!cell) return null;
	const { error, warning, value } = cell;
	const up = value !== undefined && value >= 0;
	const display = draft ?? (value === undefined ? '' : value.toFixed(1));
	return (
		<span
			className={clsx(
				styles.yoy,
				error
					? styles.yoyError
					: value === undefined
						? undefined
						: up
							? styles.yoyUp
							: styles.yoyDown,
				!error && warning && styles.messageWarning,
			)}
			title={error ?? warning ?? undefined}
		>
			<input
				className={styles.yoyInput}
				type="number"
				value={display}
				onFocus={() => setSelectedCellId(id)}
				onChange={(e) => {
					const raw = e.target.value;
					setDraft(raw);
					if (raw === '') {
						setCellValue({ cellId: id, value: undefined });
						return;
					}
					const parsed = Number(raw);
					if (Number.isNaN(parsed)) return;
					setCellValue({ cellId: id, value: parsed });
				}}
				onBlur={() => setDraft(null)}
			/>
			%
		</span>
	);
}

// Market share — read-only: this value as a % of the whole column (every media
// type and sub type for the year). Recomputes whenever any value in the column
// changes, so it always reflects the live grand total.
function ShareDisplay({ id }: { id: TCellId }) {
	const cell = useMarketStore((s) => s.cells[id]);
	if (!cell) return null;
	const { error, value } = cell;
	return (
		<span
			className={clsx(styles.share, error && styles.yoyError)}
			title={error ?? undefined}
		>
			{value === undefined ? '—' : `${value.toFixed(1)}%`} share
		</span>
	);
}

// Media-type total — one data point, so the whole cell either recomputes or not.
function TotalCell({ id }: { id: TCellId }) {
	const cell = useMarketStore((s) => s.cells[id]);
	const error = cell?.error;
	const warning = cell?.warning;
	const message = error ?? warning;
	return (
		<td
			className={clsx(
				styles.cell,
				styles.total,
				statusClass(error, warning),
			)}
			title={message ?? undefined}
		>
			<div className={styles.cellInner}>
				<span>
					{!cell || cell.value === undefined
						? '—'
						: Math.round(cell.value).toLocaleString()}
				</span>
				{message && (
					<span className={clsx(styles.message, messageClass(error))}>
						{message}
					</span>
				)}
			</div>
		</td>
	);
}

// Sub-type — an editable value, an editable YOY, and a read-only market share.
function SubTypeCell({
	valueCellId,
	yoyCellId,
	shareCellId,
}: {
	valueCellId: TCellId;
	yoyCellId: TCellId | null;
	shareCellId: TCellId;
}) {
	const valueCell = useMarketStore((s) => s.cells[valueCellId]);
	const setCellValue = useMarketStore((s) => s.setCellValue);
	const setSelectedCellId = useMarketStore((s) => s.setSelectedCellId);
	const error = valueCell?.error;
	const warning = valueCell?.warning;
	const message = error ?? warning;
	return (
		<td className={clsx(styles.cell, statusClass(error, warning))}>
			<div className={styles.cellInner}>
				<input
					className={styles.input}
					type="number"
					value={valueCell?.value ?? ''}
					title={message ?? undefined}
					onFocus={() => setSelectedCellId(valueCell?.id ?? null)}
					onChange={(e) => {
						const raw = e.target.value;
						setCellValue({
							cellId: valueCellId,
							value: raw === '' ? undefined : Number(raw),
						});
					}}
				/>
				{yoyCellId && <YoyInput id={yoyCellId} />}
				<ShareDisplay id={shareCellId} />
				{message && (
					<span className={clsx(styles.message, messageClass(error))}>
						{message}
					</span>
				)}
			</div>
		</td>
	);
}

function ValueDisplay({ selectedCellId }: { selectedCellId: TCellId }) {
	const selectedCell = useMarketStore((store) => store.cells[selectedCellId]);

	if (!selectedCell) return;

	return (
		<p>
			{selectedCell.id} - {selectedCell.value}
		</p>
	);
}

function InputReview() {
	const selectedCellId = useMarketStore((store) => store.selectedCellId);

	if (!selectedCellId) return null;

	return (
		<>
			<div>Input Review</div>
			<ValueDisplay selectedCellId={selectedCellId} />
		</>
	);
}

export default function MarketGrid() {
	return (
		<div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
			<div className={styles.wrap}>
				<p className={styles.hint}>
					Edit a value, or edit a growth % — the % back-solves that
					year&apos;s value and re-flows the grid. Each sub-type cell
					also shows its market share: that value as a % of the whole
					column (every media type and sub type that year). Clear a
					cell for the error cascade; enter a value over 10,000 for a
					warning.
					<span className={styles.legend}>
						<span className={styles.legendItem}>
							<span className={clsx(styles.dot, styles.dotError)} />{' '}
							error
						</span>
						<span className={styles.legendItem}>
							<span
								className={clsx(styles.dot, styles.dotWarning)}
							/>{' '}
							warning
						</span>
					</span>
				</p>
				<table className={styles.table}>
					<thead>
						<tr>
							<th className={styles.head}>Media Type</th>
							<th className={styles.head}>Category</th>
							{YEARS.map((year) => (
								<th
									key={year}
									className={clsx(
										styles.head,
										styles.yearHead,
									)}
								>
									{year}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						<tr className={styles.grandRow}>
							<th className={styles.mediaName}>All Media</th>
							<td className={styles.category}>Total</td>
							{YEARS.map((year) => (
								<TotalCell
									key={year}
									id={grandTotalId(year)}
								/>
							))}
						</tr>
						{MEDIA_TYPES.map((media) => (
							<Fragment key={media.key}>
								<tr className={styles.mediaRow}>
									<th className={styles.mediaName}>
										{media.name}
									</th>
									<td className={styles.category}>
										{media.category}
									</td>
									{YEARS.map((year) => (
										<TotalCell
											key={year}
											id={totalId(media.key, year)}
										/>
									))}
								</tr>
								{media.subTypes.map((sub) => (
									<tr
										key={`${media.key}:${sub.key}`}
										className={styles.subRow}
									>
										<th className={styles.subName}>
											{sub.label}
										</th>
										<td className={styles.category} />
										{YEARS.map((year, i) => (
											<SubTypeCell
												key={year}
												valueCellId={valueId(
													media.key,
													sub.key,
													year,
												)}
												yoyCellId={
													i === 0
														? null
														: yoyId(
																media.key,
																sub.key,
																year,
															)
												}
												shareCellId={shareId(
													media.key,
													sub.key,
													year,
												)}
											/>
										))}
									</tr>
								))}
							</Fragment>
						))}
					</tbody>
				</table>
			</div>
			<InputReview />
		</div>
	);
}
