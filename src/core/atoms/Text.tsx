import { Text as TText, styled } from 'tamagui';

export const Text = styled(TText, {
    color: '$color',
    fontSize: '$4',
});

export const Title = styled(TText, {
    color: '$color',
    fontSize: '$8',
    fontWeight: 'bold',
});
