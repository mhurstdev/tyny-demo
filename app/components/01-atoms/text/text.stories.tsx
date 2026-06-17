import type { Meta, StoryObj } from '@storybook/react-vite';

import { TextMock } from './text.mock.ts';
import { Text } from './text.tsx';

const meta = {
    title: '01-atoms/Text',
    component: Text,
    parameters: {
        layout: 'centered',
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['h1', 'h2', 'body', 'caption'],
            description: 'The visual styling variant applied via CSS Modules.',
        },
        as: {
            control: 'select',
            options: ['p', 'h1', 'h2', 'h3', 'span', 'div', 'a', 'button'],
            description: 'The underlying semantic HTML element to render.',
        },
        children: {
            control: 'text',
            description: 'The text content or inline React nodes.',
        },
    },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultBody: Story = {
    args: {
        ...TextMock,
    },
};

export const Heading1: Story = {
    args: {
        ...TextMock,
        variant: 'h1',
        children: 'Heading 1 Variant',
    },
};

export const Heading2: Story = {
    args: {
        ...TextMock,
        variant: 'h2',
        children: 'Heading 2 Variant',
    },
};

export const Caption: Story = {
    args: {
        ...TextMock,
        variant: 'caption',
        children: 'Caption variant for footnotes or secondary metadata',
    },
};

export const PolymorphicAsSpan: Story = {
    args: {
        ...TextMock,
        variant: 'h1',
        as: 'span',
        children: 'Visually an H1, but fundamentally a <span> tag',
    },
};

export const InteractiveAsLink: Story = {
    args: {
        ...TextMock,
        variant: 'body',
        as: 'a',
        href: 'https://reactrouter.com',
        target: '_blank',
        children: 'Rendered semantically as an external anchor link',
    },
};