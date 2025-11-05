import { useState, useEffect } from 'react';
import { wizSleep, useWizNavigation } from '../library';

export const useSplash = () => {
  const [isLoading, setIsLoading] = useState(true);
  const { navigator } = useWizNavigation();

  const run = async () => {
    try {
      setIsLoading(true);
      await wizSleep(4);
      console.log('navigator', navigator);
      navigator.navigate('Dashboard', { source: 'splash' });
    } catch (error) {
      console.log('error', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    isLoading,
    events: {
      run,
    },
  };
};

export default useSplash;
