import { Button as TButton, styled } from 'tamagui';

export const Button = styled(TButton, {
    backgroundColor: '$blue10',
    borderRadius: '$4',
    hoverStyle: {
        backgroundColor: '$blue11',
    },
    pressStyle: {
        backgroundColor: '$blue9',
    },
});
