import { RenderItem } from './RenderItem';
import { usePageContext } from '../../context';
import { SmartSearchBox } from '../SmartSearchBox';

import {
  View,
  FlatList,
  StyleSheet,
  WizContainer,
  useHomeStore,
  useWizStoreSelector,
} from '../../library';

const ItemSeparator = () => <View style={sty.separator} />;

export const ListCountries = () => {
  const onSelectCountry = usePageContext().events.onSelectCountry;
  const { isLoading, countries } = useWizStoreSelector(useHomeStore, [
    'isLoading',
    'countries',
  ]);

  return (
    <>
      <WizContainer hasScroll={false}>
        <SmartSearchBox />
        <FlatList
          ItemSeparatorComponent={ItemSeparator}
          data={countries}
          style={sty.flatStyle}
          keyExtractor={item => item.code}
          renderItem={({ item }) => (
            <RenderItem
              item={item}
              isLoading={isLoading}
              onSelectCountry={onSelectCountry}
            />
          )}
        />
      </WizContainer>
    </>
  );
};
/**TODO: Change to tailwind */
const sty = StyleSheet.create({
  separator: {
    height: 12,
  },
  flatStyle: {
    width: '100%',
    paddingHorizontal: 23,
    // paddingTop: 40,
  },
});
