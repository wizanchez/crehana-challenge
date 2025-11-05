import { StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { LinearGradient } from 'react-native-linear-gradient';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

export const WizIconFlag = (props: { emoji: string; isLoading?: boolean }) => {
  const { emoji, isLoading = false } = props;

  return (
    <LinearGradient
      start={{ x: 0.0, y: 0.0 }}
      end={{ x: 1.0, y: 1.0 }}
      locations={[0, 0.4, 0.6, 1.0]}
      colors={bgContainerFlag}
      style={sty.flagContainer}
    >
      {isLoading ? (
        <SkeletonFlag />
      ) : (
        <Text style={{ ...sty.flagContainerText, ...sty.shadowText }}>
          {emoji}
        </Text>
      )}
    </LinearGradient>
  );
};

/**TODO: Change to tailwind */
const bgContainerFlag = ['#B5BDC8', '#828c95', '#828c95', '#28343b'];

const sty = StyleSheet.create({
  flagContainer: {
    display: 'flex',
    flexDirection: 'row',
    borderRadius: 50,
    height: 50,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'red',
  },
  flagContainerText: {
    fontSize: 30,
  },
  shadowText: {
    fontSize: 24,
    color: '#fff',
    textShadowColor: '#23323A',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
});

const SkeletonFlag = () => {
  return (
    <SkeletonPlaceholder
      borderRadius={0}
      speed={1500}
      backgroundColor="rgba(255,255,255,0.2)"
      highlightColor="rgba(255,255,255,0.9)"
    >
      <SkeletonPlaceholder.Item width={30} height={30} borderRadius={50} />
    </SkeletonPlaceholder>
  );
};
