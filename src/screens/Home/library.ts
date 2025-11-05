export { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

export { stylesHome } from './styles';
export { useWizNavigation } from '@wizHooks';
export { pageInitialState } from './constants';
export { useHomeStore } from './hooks/useHomeStore';
export { LinearGradient } from 'react-native-linear-gradient';
export { WizContainer, WizIconButton, WizIconFlag } from '@wizLib';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

export { wizSleep, wizGetRandomHslColor, useWizStoreSelector } from '@wizUtils';

/** Dependencies */
import { useWizDependency } from '../../core/hooks/useDependencyContainer';
import { CountryCases } from '../../core/portAdapters/application/usecases';

export {
  Text,
  Menu,
  Modal,
  Portal,
  Button,
  Divider,
  Surface,
  Searchbar,
} from 'react-native-paper';
export { SkeletonPlaceholder };
export const useCountryCases = (): CountryCases => {
  return useWizDependency<CountryCases>('CountryCases');
};
