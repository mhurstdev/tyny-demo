import type { TCell, TCellId, TCellValue } from '../graph/types';

import { produce } from 'immer';
import { createStore } from 'zustand';
import { immer } from 'zustand/middleware/immer';

import { inverseComputations } from '../graph/computation';
import {
	buildDependencies,
	buildDependents,
	buildEvaluationOrder,
	evaluate,
} from '../graph/evaluation';
import { CellType } from '../graph/types';

type TMarketStoreState = {
	cells: Record<TCellId, TCell>;
	dependencies: Record<TCellId, Set<TCellId>>;
	dependents: Record<TCellId, Set<TCellId>>;
	selectedCellId: TCellId | null;
};

export type TMarketStoreInitialState = Pick<TMarketStoreState, 'cells'>;

type TMarketStoreActions = {
	setSelectedCellId: (cellId: TCellId | null) => void;
	setCellValue: ({
		cellId,
		value,
	}: {
		cellId: TCellId;
		value: TCellValue;
	}) => void;
};

export type TMarketStore = TMarketStoreState & TMarketStoreActions;

export const createMarketStore = ({
	cells,
	...initialStoreState
}: TMarketStoreInitialState) => {
	const evaluationOrder = buildEvaluationOrder(cells);
	const dependencies = buildDependencies(cells);
	const dependents = buildDependents(dependencies);

	const initialCells = produce(cells, (draft) =>
		evaluate(draft, evaluationOrder),
	);

	const store = createStore<TMarketStore>()(
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
		immer((set, _get) => {
			return {
				...initialStoreState,
				cells: initialCells,
				dependencies,
				dependents,
				selectedCellId: null,
				setSelectedCellId: (cellId) => set({ selectedCellId: cellId }),
				setCellValue: ({ cellId, value }) =>
					set(({ cells }) => {
						const cell = cells[cellId];

						if (!cell) return;

						if (cell.type === CellType.Input) {
							cell.value = value;
						}

						if (cell.type === CellType.Computed) {
							const inverse =
								inverseComputations[cell.computationType];

							if (!inverse) return;

							const dependencyCells = cell.dependencies.map(
								(dependencyId) => cells[dependencyId],
							);

							const solved = inverse({
								target: value,
								dependencies: dependencyCells,
							});

							if (!solved.ok) {
								cell.error = solved.error;
								cell.warning = undefined;
								return;
							}

							const targetInput =
								cells[solved.value.dependencyId];

							if (
								!targetInput ||
								targetInput.type !== CellType.Input
							)
								return;

							targetInput.value = solved.value.value;
						}

						evaluate(cells, evaluationOrder);
					}),
			};
		}),
	);

	return { ...store };
};

export type TMarketStoreApi = ReturnType<typeof createMarketStore>;
