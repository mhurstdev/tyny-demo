import type { TCell, TCellId, TResolvedCellValue } from './types';
import type { TAsConstEnum } from '~/types/global-types';

import { computations } from './computation';
import { CellType } from './types';
import { validateCell } from './validation';

const CellEvaluationState = {
	Visiting: 'visiting',
	Resolved: 'resolved',
} as const;

type TCellEvaluationState = TAsConstEnum<typeof CellEvaluationState>;

export const buildEvaluationOrder = (cells: Record<TCellId, TCell>) => {
	const evaluationOrder: TCellId[] = [];
	const evaluationState: Record<TCellId, TCellEvaluationState> = {};

	const visit = (cellId: TCellId) => {
		const cell = cells[cellId];

		if (!cell) return;

		if (evaluationState[cellId] === CellEvaluationState.Resolved) return;
		if (evaluationState[cellId] === CellEvaluationState.Visiting)
			throw new Error(`Circular dependency detected at cell ${cellId}`);

		evaluationState[cellId] = CellEvaluationState.Visiting;

		if (cell.type === CellType.Computed) {
			for (const dependencyCellId of cell.dependencies) {
				visit(dependencyCellId);
			}
		}

		evaluationState[cellId] = CellEvaluationState.Resolved;

		evaluationOrder.push(cellId);
	};

	for (const cellId of Object.keys(cells) as TCellId[]) {
		visit(cellId);
	}

	return evaluationOrder;
};

export const buildDependencies = (
	cells: Record<TCellId, TCell>,
): Record<TCellId, Set<TCellId>> => {
	const dependencies: Record<TCellId, Set<TCellId>> = {};

	const collect = (cellId: TCellId, accumulator: Set<TCellId>) => {
		const cell = cells[cellId];

		if (!cell || cell.type !== CellType.Computed) return;

		for (const dependencyId of cell.dependencies) {
			if (accumulator.has(dependencyId)) continue;
			accumulator.add(dependencyId);
			collect(dependencyId, accumulator);
		}
	};

	for (const cellId of Object.keys(cells) as TCellId[]) {
		const accumulator = new Set<TCellId>();
		collect(cellId, accumulator);
		dependencies[cellId] = accumulator;
	}

	return dependencies;
};

export const buildDependents = (
	dependencies: Record<TCellId, Set<TCellId>>,
): Record<TCellId, Set<TCellId>> => {
	const dependents: Record<TCellId, Set<TCellId>> = {};

	for (const cellId of Object.keys(dependencies) as TCellId[]) {
		dependents[cellId] = new Set();
	}

	for (const cellId of Object.keys(dependencies) as TCellId[]) {
		for (const dependencyId of dependencies[cellId]!) {
			dependents[dependencyId]?.add(cellId);
		}
	}

	return dependents;
};

export const evaluate = (
	cells: Record<TCellId, TCell>,
	evaluationOrder: TCellId[],
) => {
	for (const cellId of evaluationOrder) {
		const cell = cells[cellId];

		if (!cell) continue;

		if (cell.type !== CellType.Computed) {
			validateCell(cell);
			continue;
		}

		const resolvedDependencyValues: TResolvedCellValue[] = [];

		let hasInvalidDependency = false;

		for (const dependencyId of cell.dependencies) {
			const dependency = cells[dependencyId];

			if (
				!dependency ||
				dependency.value === undefined ||
				dependency.error !== undefined
			) {
				hasInvalidDependency = true;
				break;
			}

			resolvedDependencyValues.push(dependency.value);
		}

		if (hasInvalidDependency) {
			cell.value = undefined;
			cell.error = 'Depends on an empty or invalid cell';
			cell.warning = undefined;
			continue;
		}

		const result = computations[cell.computationType](
			resolvedDependencyValues,
		);

		if (!result.ok) {
			cell.value = undefined;
			cell.error = result.error;
			cell.warning = undefined;
			continue;
		}

		cell.value = result.value;

		validateCell(cell);
	}
};
