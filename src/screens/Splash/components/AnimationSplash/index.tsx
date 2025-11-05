import React from 'react';
import { LottieView, stylesSplash } from '../../library';

export const AnimationSplash = () => {
  return (
    <LottieView
      source={require('../../../../assets/animations/welcome3.json')}
      autoPlay
      loop
      style={stylesSplash.imgLogo}
    />
  );
};

export default AnimationSplash;
