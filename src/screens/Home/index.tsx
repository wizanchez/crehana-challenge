import { PageHomeProvider } from './context';
import { ListCountries } from './components';

export const Home = () => {
  return (
    <PageHomeProvider>
      <ListCountries />
    </PageHomeProvider>
  );
};

export default Home;
