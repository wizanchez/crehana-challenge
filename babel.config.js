module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    ['module:react-native-dotenv'],
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@wizScreens': './src/screens',
          '@wizUtils': './src/utils/index',
          '@wizHooks': './src/hooks',
          '@wizLib': './src/components',
          '@wizInterfaces': './src/interfaces/index',
          '@wizCore': './src/core',
        },
      },
    ],
    'react-native-worklets/plugin',
  ],
  env: {
    production: {
      plugins: ['react-native-paper/babel'],
    },
  },
};
