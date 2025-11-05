export type TNameScreen = 'Home' | 'Detail';
import { ICountryProps } from '@wizCore/portAdapters/domain/entities/Country';

export type TSource = 'topHeader';
export type RootStackParams = {
  /** SCREENS: Splash */
  LoadingInitial: undefined;

  /**
   * SCREENS: Dashboard
   */
  Dashboard: { source: 'splash' | 'home' };
  FavoritesIndex: undefined;
  HomeIndex: undefined;
  SettingIndex: undefined;
  CountryDetail: { country: ICountryProps };
};

export interface IUseWizNavigation {
  nameScreen: TNameScreen;
}
