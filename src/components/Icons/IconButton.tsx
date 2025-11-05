import { IconButton, IconButtonProps } from 'react-native-paper';
import Icon from '@react-native-vector-icons/fontawesome6';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

interface IWizIconButtonProps extends IconButtonProps {
  isFocused?: boolean;
  isLoading?: boolean;
}

const renderIcon = (props: IWizIconButtonProps) => {
  const { iconColor, isFocused, icon, size } = props;
  const sizeIcon = size ?? (isFocused ? 20 : 18);

  if (typeof icon === 'string') {
    return (
      <Icon
        name={icon as any}
        size={sizeIcon}
        color={iconColor}
        iconStyle="solid"
      />
    );
  }

  return null;
};

export const WizIconButton = (props: IWizIconButtonProps) => {
  const { isFocused = false, isLoading = false, ...rest } = props;

  const size = props.size ?? (isFocused ? 22 : 22);

  if (isLoading) {
    return <SkeletonIconButton size={size} />;
  }

  const styles = { width: size, height: size, ...props.style };

  // const color = props?.iconColor || 'black';
  return (
    <IconButton
      {...rest}
      style={styles}
      icon={() => renderIcon({ ...props })}
    />
  );
};

export default WizIconButton;

const SkeletonIconButton = (props: { size: number }) => {
  const { size } = props;
  return (
    <SkeletonPlaceholder
      borderRadius={0}
      speed={1500}
      backgroundColor="rgba(255,255,255,0.2)"
      highlightColor="rgba(255,255,255,0.9)"
    >
      <SkeletonPlaceholder.Item
        width={size}
        height={size}
        borderRadius={size}
      />
    </SkeletonPlaceholder>
  );
};
