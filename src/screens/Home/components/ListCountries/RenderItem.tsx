import { RenderItemCode } from './RenderItemCode';
import { RenderItemCountry } from './RenderItemCountry';
import { IRenderItemProps } from '../../interfaces/context';

import {
  View,
  StyleSheet,
  WizIconFlag,
  LinearGradient,
  TouchableOpacity,
} from '../../library';

export const RenderItem = (props: IRenderItemProps) => {
  const { item, onSelectCountry, isLoading = false } = props;

  const countryName = item?.name ?? 'No name';
  const countryEmoji = item?.emoji ?? '🔥';
  const countryCode = item?.code ?? 'No code';
  const continentName = item?.continent?.name ?? 'No continent';

  return (
    <TouchableOpacity
      style={sty.btnContainer}
      onPress={() => onSelectCountry(item)}
    >
      <WizIconFlag emoji={countryEmoji} isLoading={isLoading} />
      <LinearGradient
        start={{ x: 0.0, y: 0.0 }}
        end={{ x: 1.0, y: 1.0 }}
        locations={[0, 0.3, 0.5, 0.75, 1.0]}
        colors={bgColorHomeList}
        style={sty.centerContainer}
      >
        <View style={sty.centerContainer__containerItem}>
          <RenderItemCountry
            isLoading={isLoading}
            countryName={countryName}
            continentName={continentName}
          />
          <RenderItemCode countryCode={countryCode} isLoading={isLoading} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

/**TODO: Change to tailwind */
const sty = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    display: 'flex',
    borderRadius: 10,
  },
  btnContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'center',
    gap: 5,
  },
  centerContainer__containerItem: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 1,
    width: '100%',
  },
});
const bgColorHomeList = ['#161A32', '#181C36', '#181C36', '#1C1A3D', '#4A2E5C'];
