import type { ComponentProps } from 'react';
import { Text } from './text.tsx';

type TTextProps = ComponentProps<typeof Text>;

export const TextMock: TTextProps = {
    variant: 'body',
    children: 'Mocked standard typography text snippet',
};