export { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';

export { useWizNavigation } from '@wizHooks';
export { stylesCountryDetail } from './styles';
export { useRoute } from '@react-navigation/native';
export { LinearGradient } from 'react-native-linear-gradient';
export { pageInitialState, URI_PHOTO_DEFAULT } from './constants';
export { WizContainer, WizIconButton, WizIconFlag, WizVideo } from '@wizLib';
export { useCountryDetailStore } from './hooks/useCountryDetailStore';

export {
  wizSleep,
  useWizStoreSelector,
  wizGetRandomHslColor,
  wizGetOneChannelRandom,
} from '@wizUtils';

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

export const useCountryCases = (): CountryCases => {
  return useWizDependency<CountryCases>('CountryCases');
};
