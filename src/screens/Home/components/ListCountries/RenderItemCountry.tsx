import {
  Text,
  View,
  StyleSheet,
  WizIconButton,
  SkeletonPlaceholder,
} from '../../library';

interface IRenderItemCountryProps {
  countryName: string;
  isLoading?: boolean;
  continentName: string;
}

export const RenderItemCountry = (props: IRenderItemCountryProps) => {
  const { countryName, continentName, isLoading = false } = props;

  return (
    <View style={sty.centerContainer}>
      {isLoading ? (
        <SkeletonRenderContinentName height={20} />
      ) : (
        <Text>{countryName}</Text>
      )}
      <View style={sty.centerContainer__continentName}>
        <WizIconButton
          size={12}
          icon="globe"
          iconColor="#61D0C1"
          isLoading={isLoading}
        />
        {isLoading ? (
          <SkeletonRenderContinentName height={12} />
        ) : (
          <Text style={sty.continentName}>{continentName}</Text>
        )}
      </View>
    </View>
  );
};

/**TODO: Change to tailwind */
const sty = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    width: '100%',
    display: 'flex',
    padding: 10,
    gap: 3,
  },
  continentName: {
    fontSize: 13,
    color: '#666',
  },
  centerContainer__continentName: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    gap: 1,
  },
});

const SkeletonRenderContinentName = (props: { height: number }) => {
  const { height } = props;
  return (
    <SkeletonPlaceholder
      borderRadius={0}
      speed={1500}
      backgroundColor="rgba(255,255,255,0.2)"
      highlightColor="rgba(255,255,255,0.9)"
    >
      <SkeletonPlaceholder.Item width={100} height={height} borderRadius={10} />
    </SkeletonPlaceholder>
  );
};
