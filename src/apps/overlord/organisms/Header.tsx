import { XStack } from 'tamagui';
import { Title } from '../../../core/atoms/Text';
import { Button } from '../../../core/atoms/Button';

export const OverlordHeader = () => (
    <XStack alignItems="center" justifyContent="space-between" padding="$4" backgroundColor="$background">
        <Title>Overlord</Title>
        <Button>Settings</Button>
    </XStack>
);
