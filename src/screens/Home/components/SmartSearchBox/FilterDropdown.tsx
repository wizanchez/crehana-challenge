import React, { useState, useRef } from 'react';
import {
  WizIconButton,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from '../../library';
import { Dropdown } from 'react-native-element-dropdown';
import { IListItemsProps } from '../../../../core/portAdapters/domain/entities/Country';

// const languages = [
//   { label: 'Todos', value: null },
//   { label: 'Español', value: 'es' },
//   { label: 'Inglés', value: 'en' },
//   { label: 'Francés', value: 'fr' },
//   { label: 'Alemán', value: 'de' },
//   { label: 'Italiano', value: 'it' },
//   { label: 'Portugués', value: 'pt' },
//   { label: 'Árabe', value: 'ar' },
//   { label: 'Chino', value: 'zh' },
//   { label: 'Japonés', value: 'ja' },
//   { label: 'Korean', value: 'ko' },
//   { label: 'Ruso', value: 'ru' },
//   { label: 'Turco', value: 'tr' },
//   { label: 'Portugués', value: 'pt' },
//   { label: 'Árabe', value: 'ar' },
//   { label: 'Chino', value: 'zh' },
//   { label: 'Japonés', value: 'ja' },
//   { label: 'Korean', value: 'ko' },
//   { label: 'Ruso', value: 'ru' },
//   { label: 'Turco', value: 'tr' },
// ];

interface IFilterDropdownProps {
  icon?: string;
  isLoading?: boolean;
  data: IListItemsProps[];
  onChange: (value: string) => void;
}

export const FilterDropdown = (props: IFilterDropdownProps) => {
  const { data, icon = 'filter', onChange, isLoading = false } = props;
  const [value, setValue] = useState<string | null>(null);
  // const [, setIsFocus] = useState(false);
  const dropdownRef = useRef<any>(null);

  if (data.length === 0) {
    return <></>;
  }
  return (
    <View style={styles.container}>
      <Dropdown
        mode="modal"
        ref={dropdownRef}
        dropdownPosition="auto"
        style={styles.iconStyle}
        itemContainerStyle={styles.dropdownItem}
        containerStyle={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        data={data}
        search
        maxHeight={200}
        labelField="label"
        valueField="value"
        placeholder={''}
        value={null}
        // onFocus={() => setIsFocus(true)}
        // onBlur={() => setIsFocus(false)}
        renderRightIcon={() => (
          <WizIconButton
            icon={icon} //"earth-americas"
            iconColor={value ? '#61D0C1' : '#5B5D69'}
            size={22}
            isLoading={isLoading}
          />
        )}
        renderInputSearch={() => null}
        onChange={item => {
          setValue(item.value);
          onChange(item.value ?? '');
        }}
        renderItem={item => {
          const isSelected = item.value === value;
          const color = isSelected ? '#61D0C1' : '#5B5D69';
          return (
            <TouchableOpacity
              style={styles.itemContainer}
              onPress={() => {
                setValue(item.value);
                onChange(item.value ?? '');
                dropdownRef.current?.close();
              }}
            >
              <WizIconButton
                icon="globe"
                iconColor={isSelected ? '#61D0C1' : '#5B5D69'}
                size={24}
                isLoading={isLoading}
              />
              <Text style={{ color }}>{item.label}</Text>
            </TouchableOpacity>
          );
        }}
      />
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  container: {
    // padding: 16,
    // backgroundColor: 'red',
  },
  iconStyle: {
    width: 25, // ancho del ícono trigger
    height: 40,
    borderWidth: 0,
    // backgroundColor: 'red',
  },
  dropdown: {
    // height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    width: 300, //  ancho del menú desplegable
    backgroundColor: '#28343b',
    maxHeight: 300,
  },
  dropdownItem: {
    width: '100%',

    alignItems: 'center',
  },
  placeholderStyle: {
    fontSize: 14,
    color: '#888',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: '#000',
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
  },
  selectedText: {
    // marginTop: 8,
    fontSize: 14,
    color: '#333',
  },
  itemContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
});
