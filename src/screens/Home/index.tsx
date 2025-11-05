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

/**
 *
export const Home = () => {
  const countryCases = useWizDependency<CountryCases>('CountryCases');

  const test = async () => {
    const countries = await countryCases.getAllCountries();
    // console.log('countriesList==', countries[0].name);
    console.log('countriesList==', countries);
  };

  useEffect(() => {
    test();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#343434',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ color: 'white' }}>SettingScreen</Text>
    </View>
  );
};

 */
