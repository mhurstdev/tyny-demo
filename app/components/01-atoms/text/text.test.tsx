import type { TextVariant } from './text.tsx';
import type { UserEvent } from '@testing-library/user-event';
import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';

import { cleanup, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createRoutesStub } from 'react-router';
import { checkA11y } from 'tests/test-utils.ts';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { TextMock } from './text.mock.ts';
import { Text } from './text.tsx';

describe('~/components/01-atoms/text', () => {
    afterEach(() => {
        vi.clearAllMocks();
        cleanup();
    });

    test('passes accessibility checks', async () => {
        const { container } = setupTest();
        await checkA11y(container);
    });

    test('should render content correctly', () => {
        const { props } = setupTest();

        expect(screen.getByText(props.children as string)).toBeTruthy();
    });

    test('should default to a paragraph element for body variant', () => {
        setupTest({ props: { variant: 'body', children: 'Body Text' } });

        const textElement = screen.getByText('Body Text');
        expect(textElement.tagName).toBe('P');
    });

    test('should correctly infer heading tags from the variant', () => {
        setupTest({ props: { variant: 'h1', children: 'Heading 1' } });

        const headingElement = screen.getByRole('heading', { level: 1 });
        expect(headingElement.tagName).toBe('H1');
    });

    test('should change the HTML tag dynamically when "as" prop is provided', () => {
        setupTest({ props: { variant: 'h1', as: 'span', children: 'Span Variant' } });

        const textElement = screen.getByText('Span Variant');
        expect(textElement.tagName).toBe('SPAN');
        expect(screen.queryByRole('heading')).toBeNull();
    });

    test('should support element interactions when configured as an interactive element', async () => {
        const onClickMock = vi.fn();
        const { user } = setupTest({ 
            props: { 
                variant: 'caption', 
                as: 'button', 
                onClick: onClickMock,
                children: 'Click Me'
            } 
        });

        const clickableText = screen.getByRole('button', { name: 'Click Me' });
        await user.click(clickableText);

        expect(onClickMock).toHaveBeenCalledTimes(1);
    });
});

// Generic props wrapper to handle polymorphic dynamic props in setup typing
type TTextWithChildren<T extends ElementType = ElementType> = {
    variant: TextVariant;
    as?: T;
    children: ReactNode;
} & ComponentPropsWithoutRef<T>;

type TestOverrides = {
    props?: Partial<TTextWithChildren>;
};

type TReturn = {
    props: TTextWithChildren;
    user: UserEvent;
    container: HTMLElement;
    baseElement: HTMLElement;
};

const getDefaultProps = (
    overrides: Partial<TTextWithChildren> = {},
): TTextWithChildren => ({
    ...TextMock,
    ...overrides,
} as TTextWithChildren);

const setupTest = (overrides: TestOverrides = {}): TReturn => {
    const props = getDefaultProps(overrides.props);
    const Stub = createRoutesStub([
        {
            path: '/',
            Component: () => <Text {...props} />,
        },
    ]);
    const utils = render(<Stub />);

    return {
        ...utils,
        props,
        user: userEvent.setup(),
    };
};