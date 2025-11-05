import { WizContainerSplash } from './library';
import { PageSplashProvider } from './context';
import { TitleOwner } from './components/TitleOwner';
import { AnimationSplash } from './components/AnimationSplash';

export const Splash = () => {
  return (
    <PageSplashProvider>
      <WizContainerSplash>
        <AnimationSplash />
        <TitleOwner />
      </WizContainerSplash>
    </PageSplashProvider>
  );
};

export default Splash;
