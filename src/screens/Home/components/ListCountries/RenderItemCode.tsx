import {
  Text,
  View,
  StyleSheet,
  wizGetRandomHslColor,
  SkeletonPlaceholder,
} from '../../library';

export const RenderItemCode = (props: {
  countryCode: string;
  isLoading?: boolean;
}) => {
  const { countryCode, isLoading = false } = props;
  const countryCodeColor = wizGetRandomHslColor();

  return (
    <View
      style={{
        ...sty.centerContainer__containerItem__code,
        backgroundColor: countryCodeColor,
      }}
    >
      {isLoading ? (
        <SkeletonRenderItemCode />
      ) : (
        <Text
          style={{
            ...sty.centerContainer__containerItem__codeText,
            ...sty.shadowText,
          }}
        >
          {countryCode}
        </Text>
      )}
    </View>
  );
};

/**TODO: Change to tailwind */
const sty = StyleSheet.create({
  centerContainer__containerItem__code: {
    height: 20,
    width: 40,
    borderTopRightRadius: 10,
    paddingStart: 5,
  },
  shadowText: {
    color: '#fff',
    textShadowColor: '#23323A',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 8,
  },
  centerContainer__containerItem__codeText: {
    fontSize: 14,
  },
});

const SkeletonRenderItemCode = () => {
  return (
    <SkeletonPlaceholder
      borderRadius={0}
      speed={1500}
      backgroundColor="rgba(255,255,255,0.2)"
      highlightColor="rgba(255,255,255,0.9)"
    >
      <SkeletonPlaceholder.Item width={30} height={12} borderRadius={10} />
    </SkeletonPlaceholder>
  );
};
