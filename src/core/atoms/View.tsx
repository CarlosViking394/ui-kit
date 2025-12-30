import { View as TView, styled } from 'tamagui';

export const View = styled(TView, {
    // basic view
});

export const Card = styled(TView, {
    backgroundColor: '$background',
    borderRadius: '$4',
    padding: '$4',
    shadowColor: '$shadowColor',
    shadowRadius: '$4',
});
