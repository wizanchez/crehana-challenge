import { APP_NAME } from '@env';
import { TAppName, IinfoApp, IRespInfoStyleApp } from './interfaces';

export const infoApp = (): IinfoApp => {
  const appName = APP_NAME as TAppName;

  switch (appName) {
    case 'CREHANA':
      return {
        appName: 'CREHANA-TEST',
        dbCode: 'crehana',
        initialLogo: 'logo-v.blue',
        initialLogoBlack: 'logo-v.blue',
        companyName: 'Crehana Challenge',
      };
  }
};

export const hasAppCrehana = () => {
  const appName = APP_NAME as TAppName;
  return appName === 'CREHANA';
};

export const infoStyleApp = (): IRespInfoStyleApp => {
  const appName = APP_NAME as TAppName;

  switch (appName) {
    case 'CREHANA':
      return {
        bgColorLogin: '#FFFFFF',
        loginLabelColor: '#303958',
        bgColorLoginList: ['#ffffff', '#f6f7fa', '#4820ed'],
        bgColorHomeList: ['#211D49', '#211D49', '#343434'],
        styLogoLogin: { width: 200, height: 56, marginBottom: 24 },
        input: {
          login: {
            bgColor: '#FFFFFF',
            textColor: '#231a1a',
          },
        },
        btn: {
          primary: {
            textColor: '#fff',
            rippleColor: '#192f6a',
            bgGradientAlpha: [],
            bgGradient: ['#4c669f', '#3b5998', '#4c669f'],
          },
          white: {
            textColor: '#FFF',
            rippleColor: '#192f6a',
            bgGradientAlpha: [],
            bgGradient: ['#ffffff', '#ffffff', '#ffffff'],
          },
          black: {
            textColor: '#000',
            rippleColor: '#000',
            bgGradientAlpha: [],
            bgGradient: ['#000', '#000', '#000'],
          },
          colorCustom: {
            textColor: '#000',
            rippleColor: '#000',
            bgGradientAlpha: [],
            bgGradient: ['#000', '#000', '#000'],
          },
        },
        bottomTab: {
          bgColor: '#343434',
          activeColor: '#ffffff',
          inactiveColor: 'gray',
        },
        indicator: {
          bgColor: '#343434',
          borderColor: '#343434',
          shadowColor: 'gray',
          borderWidth: 1.5,
          shadowOpacity: 0.5,
        },
        header: {
          bgColor: '#FFFFFF',
          logo: {
            height: 30,
            width: 105,
          },
        },
        tabs: {
          bgColor: '#fff',
          tabActiveColor: 'orange',
          tabInactive: 'black',
        },
      };
  }
};
