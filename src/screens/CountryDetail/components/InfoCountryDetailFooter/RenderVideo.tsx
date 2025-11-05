import React from 'react';
import { WizVideo } from '../../library';

interface IRenderVideoProps {
  uri: string;
}

export const RenderVideo = (props: IRenderVideoProps) => {
  const { uri } = props;

  return <WizVideo uri={uri} title="Video:" />;
};
