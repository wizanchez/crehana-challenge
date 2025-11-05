import React, { useState } from 'react';
import {
  View,
  Searchbar,
  StyleSheet,
  useHomeStore,
  useWizStoreSelector,
  SkeletonPlaceholder,
} from '../../library';
import { usePageContext } from '../../context';
import { FilterDropdown } from './FilterDropdown';

export const SmartSearchBox = () => {
  const onFilterSearch = usePageContext().events.onFilterSearch;
  const onFilterLanguages = usePageContext().events.onFilterLanguages;
  const onFilterContinents = usePageContext().events.onFilterContinents;
  const [searchQuery, setSearchQuery] = useState('');
  const { listLanguages, listContinents, isLoading } = useWizStoreSelector(
    useHomeStore,
    ['isLoading', 'listLanguages', 'listContinents'],
  );

  const onChangeSearch = (query: string) => {
    setSearchQuery(query);
    onFilterSearch(query);
  };

  return (
    <View style={sty.smartSearchBox}>
      {isLoading ? (
        <SkeletonRenderSmartSearchBox height={36} />
      ) : (
        <Searchbar
          placeholder="Buscar país..."
          onChangeText={onChangeSearch}
          value={searchQuery}
          style={sty.searchbar}
          placeholderTextColor="#5B5D69"
          inputStyle={sty.inputStyle}
        />
      )}
      <FilterDropdown
        icon="globe"
        data={listContinents}
        isLoading={isLoading}
        onChange={onFilterContinents}
      />
      <FilterDropdown
        data={listLanguages}
        icon="earth-americas"
        isLoading={isLoading}
        onChange={onFilterLanguages}
      />
    </View>
  );
};

/**TODO: Change to tailwind */
const sty = StyleSheet.create({
  smartSearchBox: {
    width: '100%',
    height: 35, //35
    display: 'flex',
    flexDirection: 'row',
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 5,
    marginBottom: 10,
  },
  searchbar: {
    backgroundColor: '#121627',
    height: 36,
    alignSelf: 'flex-start',
    borderRadius: 8,
    flex: 1,
    paddingHorizontal: 0,
  },
  inputStyle: {
    fontSize: 14,
    paddingVertical: 10,
    textAlignVertical: 'top',
    backgroundColor: 'transparent',
  },
});

const SkeletonRenderSmartSearchBox = (props: { height: number }) => {
  const { height } = props;
  return (
    <SkeletonPlaceholder
      borderRadius={0}
      speed={1500}
      backgroundColor="rgba(255,255,255,0.2)"
      highlightColor="rgba(255,255,255,0.9)"
    >
      <SkeletonPlaceholder.Item width={300} height={height} borderRadius={20} />
    </SkeletonPlaceholder>
  );
};
