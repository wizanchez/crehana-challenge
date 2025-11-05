export type TAppName = 'CREHANA';
import { TStyleImage } from '@wizInterfaces';

export type TNameLogoPNG =
  | 'logo-h.blue'
  | 'logo-h.white'
  | 'logo-v.blue'
  | 'logo-v.white'
  | 'logo-crehana-B'
  | 'logo-crehana-W';

export interface IinfoApp {
  appName: string;
  dbCode: string;
  companyName: string;
  initialLogo: TNameLogoPNG;
  initialLogoBlack: TNameLogoPNG;
  appNameDescription?: string;
}

interface IBtnStyles {
  textColor: string;
  rippleColor: string;
  borderColor?: string;
  bgGradientAlpha: string[];
  bgGradient: string[];
}

export interface IRespInfoStyleApp {
  bgColorLogin: string;
  loginLabelColor: string;
  bgColorLoginList: string[];
  bgColorHomeList: string[];
  styLogoLogin: TStyleImage;
  input: {
    login: {
      bgColor: string;
      textColor: string;
    };
  };
  btn: {
    primary: IBtnStyles;
    white: IBtnStyles;
    black: IBtnStyles;
    colorCustom: IBtnStyles;
  };
  bottomTab: {
    bgColor: string;
    activeColor: string;
    inactiveColor: string;
  };
  indicator: {
    bgColor: string;
    borderColor: string;
    shadowColor: string;
    borderWidth: number;
    shadowOpacity: number;
  };
  header: {
    bgColor: string;
    logo: {
      height: number;
      width: number;
    };
  };
  tabs: {
    bgColor: string;
    tabActiveColor: string;
    tabInactive: string;
  };
}
