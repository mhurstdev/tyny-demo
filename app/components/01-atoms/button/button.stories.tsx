import type { Meta, StoryObj } from '@storybook/react-vite';

import { ButtonLinkMock } from './button.mock.ts';
import { ButtonLink } from './button.tsx';

const meta = {
	title: '01-atoms/Button Link',
	component: ButtonLink,
	parameters: {
		layout: 'centered',
	},
	tags: ['autodocs'],
	argTypes: {
		variant: {
			control: 'select',
			options: ['primary', 'secondary', 'declined', 'approved'],
		},
		openNewWindow: {
			control: 'boolean',
		},
	},
} satisfies Meta<typeof ButtonLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
	args: {
		...ButtonLinkMock,
	},
};

export const Secondary: Story = {
	args: {
		...ButtonLinkMock,
		text: 'Secondary Button',
		variant: 'secondary',
	},
};

export const Declined: Story = {
	args: {
		...ButtonLinkMock,
		text: 'Declined Button',
		variant: 'declined',
	},
};

export const Approved: Story = {
	args: {
		...ButtonLinkMock,
		text: 'Approved Button',
		variant: 'approved',
	},
};

export const OpenInNewWindow: Story = {
	args: {
		...ButtonLinkMock,
		text: 'External Link',
		href: 'https://example.com',
		variant: 'primary',
		openNewWindow: true,
	},
};
