# Challenge Creahana

- **By**: Luis Fernando Sáchez García
- **Phone**: (+57) 314 293 01 79
- **Email**: <wizanchez@gmail.com>
- **City**: Bogota

## Requerimientos

Requerimientos solicitados por Catalina Angel de Creahana

### Requisitos Técnicos

● React Native con TypeScript
● GraphQL para consumo de API
● Sistema de navegación entre pantallas
● Implementación de un componente de reproducción de video HLS
● UI Components Framework (nativewind, tamagui, react native paper, etc.)

### API a utilizar

● Para información de países: [countries.trevorblades.com](https://countries.trevorblades.com) (GraphQL)
● Para el componente de reproduction de video con HLS, puedes revisar los endpoints usados en las demos la libreria hls.js: [github.com/video-dev/hls.js/tree/master/demo](https://github.com/video-dev/hls.js/tree/master/demo)

## Funcionalidades Requeridas

1. Pantalla de Listado de Países
   ● Implementar una barra de búsqueda para filtrar países por nombre
   ● Incluir un filtro por continente (mediante un selector/dropdown)
   ● Incluir un filtro por moneda (currency)
   ● Cada ítem de la lista debe mostrar:

   - Nombre del país
   - Código del país
   - Continente
   - Una imagen o icono representativo (opcional)

2. Pantalla de Detalle de País
   Al hacer tap en un país, la app debe navegar a una pantalla de detalle que tenga:

   2.1 Información básica:

   - Código del país
   - Nombre
   - Moneda (currency)
   - Continente
   - Idiomas
   - Capital

     2.2 Reproducción de video en formato HLS.

   - Junto a la información básica, implementar un componente adicional que contenga un reproductor de video. El video a reproducir puede ser de cualquier tema, puedes revisar los endpoints usados en las demos de la librería hls.js: [github.com/video-dev/hls.js/tree/master/demo](https://github.com/video-dev/hls.js/tree/master/demo) .
   - El reproductor debe ser capaz de reproducir contenido en formato HLS
   - Incluir controles básicos (play/pause, progreso)

## 📂 Estructura de Archivos

A continuación la estructura usada para el reto:

```bash
./📂src
├── App.tsx
├── 📂assets # Carpeta publica
│   ├── 📂animations
│   │   └── welcome3.json
│   ├── index.ts
│   ├── 📂json
│   └── 📂logos
│       ├── Crehana-Isologotype-MoraBlue.png
│       ├── icon.png
│       ├── logo-challenger-transparent.png
│       ├── logo-challenger.png
│       └── only-logo.png
├── 🧩components # Componentes transversales
│   ├── 🗂️Container
│   │   ├── 🗂️Container
│   │   │   └── index.tsx
│   │   ├── 🗂️ContainerSplash
│   │   │   └── index.tsx
│   │   └── index.ts
│   ├── 🗂️Icons
│   │   ├── Icon.tsx
│   │   ├── IconButton.tsx
│   │   ├── IconFlag.tsx
│   │   └── index.ts
│   ├── index.ts
│   ├── 🗂️styles
│   │   ├── index.ts
│   │   └── tw.styles.ts
│   └── 🗂️Video
│       └── index.tsx
├── ⚙️core #Todo el core de la App, Todo los casos de usos
│   ├── 🗂️container
│   │   └── DependencyContainer.ts
│   ├── 🗂️hooks
│   │   └── useDependencyContainer.ts
│   ├── index.ts
│   └── 🗂️portAdapters # Core de puertos y adaptadores
│       ├── 📂application #Capa de Aplicación
│       │   ├── 🗂️services
│       │   │   └── HttpService.ts
│       │   └── 🗂️usecases
│       │       ├── CountryCases.ts
│       │       └── index.ts
│       ├── 📂domain # Capa de Dominio
│       │   ├── 🗂️entities
│       │   │   └── Country.ts
│       │   ├── index.ts
│       │   └── 🗂️repositories
│       │       ├── CountryRepository.ts
│       │       └── HttpRepository.interface.ts
│       ├── index.ts
│       ├── 📂infrastructure # Capa de instraestructura
│       │   ├── 🗂️graphql
│       │   │   ├── ApolloAdapter.ts
│       │   │   └── index.ts
│       │   ├── 🗂️http
│       │   │   ├── HttpService.ts
│       │   │   └── index.ts
│       │   ├── index.ts
│       │   ├── 🗂️repositories
│       │   │   ├── countryRepository.impl.ts
│       │   │   └── index.ts
│       │   └── 🗂️rest
│       │       ├── AxiosAdapter.ts
│       │       └── index.ts
│       └── 📂main
│           └── index.ts
├── 📂hooks
│   ├── index.ts
│   └── useNavigation.ts
├── 📂interfaces
│   ├── index.ts
│   ├── navigation.ts
│   └── styles.ts
├── 📂routes # Rutas o Stack del los screen
│   ├── 📂DashboardBottomTabsStack
│   │   ├── BottomTabsNavigatorIndicator.tsx
│   │   ├── DashboardBottomTabs.stack.tsx
│   │   └── index.ts
│   ├── Home.stack.tsx
│   ├── Routes.stack.tsx
│   └── styles
│       ├── dashboard.styles.ts
│       └── index.ts
├── 📂screens # Screen o pantallas de la App
│   ├── 📂CountryDetail
│   │   ├── 📂components
│   │   │   ├── 📂DetLanguagesAndCode
│   │   │   │   ├── index.tsx
│   │   │   │   ├── RenderCode.tsx
│   │   │   │   └── RenderLanguages.tsx
│   │   │   ├── index.ts
│   │   │   ├── 📂InfoCountryDetail
│   │   │   │   ├── BgImagen.tsx
│   │   │   │   └── index.tsx
│   │   │   ├── 📂InfoCountryDetailFooter
│   │   │   │   ├── index.tsx
│   │   │   │   ├── RenderSummary.tsx
│   │   │   │   └── RenderVideo.tsx
│   │   │   └── 📂InfoCountryDetailHeader
│   │   │       └── index.tsx
│   │   ├── 📂constants
│   │   │   ├── context.ts
│   │   │   └── index.ts
│   │   ├── 📂context
│   │   │   └── index.tsx
│   │   ├── 📂hooks
│   │   │   ├── index.ts
│   │   │   └── useCountryDetailStore.ts
│   │   ├── index.tsx
│   │   ├── 📂interfaces
│   │   │   ├── context.ts
│   │   │   └── index.ts
│   │   ├── library.ts
│   │   └── 📂styles
│   │       └── index.ts
│   ├── 📂Dashboard
│   │   └── index.ts
│   ├── 📂Favorites
│   │   ├── Favorites.index.tsx
│   │   └── Favorites.stack.tsx
│   ├── 📂Home
│   │   ├── 📂components
│   │   │   ├── index.ts
│   │   │   ├── 📂ListCountries
│   │   │   │   ├── index.tsx
│   │   │   │   ├── RenderItem.tsx
│   │   │   │   ├── RenderItemCode.tsx
│   │   │   │   └── RenderItemCountry.tsx
│   │   │   └── 📂SmartSearchBox
│   │   │       ├── FilterDropdown.tsx
│   │   │       └── index.tsx
│   │   ├── 📂constants
│   │   │   ├── context.ts
│   │   │   ├── dummy.ts
│   │   │   └── index.ts
│   │   ├── 📂context
│   │   │   └── index.tsx
│   │   ├── 📂hooks
│   │   │   ├── index.ts
│   │   │   └── useHomeStore.ts
│   │   ├── index.tsx
│   │   ├── 📂interfaces
│   │   │   ├── context.ts
│   │   │   └── index.ts
│   │   ├── library.ts
│   │   └── 📂styles
│   │       └── index.ts
│   ├── index.ts
│   ├── 📂Settings
│   │   ├── Setting.index.tsx
│   │   └── Setting.stack.tsx
│   └── 📂Splash
│       ├── 📂components
│       │   ├── AnimationSplash
│       │   │   └── index.tsx
│       │   ├── index.tsx
│       │   └── 📂TitleOwner
│       │       └── index.tsx
│       ├── 📂constants
│       │   ├── context.ts
│       │   └── index.ts
│       ├── 📂context
│       │   └── index.tsx
│       ├── 📂hooks
│       │   └── index.ts
│       ├── index.tsx
│       ├── 📂interfaces
│       │   ├── context.ts
│       │   └── index.ts
│       ├── library.ts
│       └── 📂styles
│           └── index.ts
├── 📂types
│   └── env.d.ts
└── 📂utils
    ├── channel.utils.ts
    ├── colors.utils.ts
    ├── environment.ts
    ├── index.ts
    ├── 📂interfaces
    │   ├── environment.ts
    │   └── index.ts
    ├── sleep.ts
    └── store.utils.ts
```

### 🗺️Estructura Grafica

![Texto alternativo](./assets/arquitectura.png)

### 📦Librerias Usada

```bash
crehanaTestWiz@0.0.1
├── @apollo/client@4.0.9
├── @babel/core@7.28.5
├── @babel/preset-env@7.28.5
├── @babel/runtime@7.28.4
├── @react-native-community/cli-platform-android@20.0.0
├── @react-native-community/cli-platform-ios@20.0.0
├── @react-native-community/cli@20.0.0
├── @react-native-community/slider@5.1.0
├── @react-native-masked-view/masked-view@0.3.2
├── @react-native-vector-icons/evil-icons@12.4.0
├── @react-native-vector-icons/fontawesome6@12.3.0
├── @react-native-vector-icons/material-design-icons@12.4.0
├── @react-native/babel-preset@0.82.1
├── @react-native/eslint-config@0.82.1
├── @react-native/metro-config@0.82.1
├── @react-native/new-app-screen@0.82.1
├── @react-native/typescript-config@0.82.1
├── @react-navigation/bottom-tabs@7.7.3
├── @react-navigation/native-stack@7.6.2
├── @react-navigation/native@7.1.19
├── @tailwindcss/postcss@4.1.16
├── @tamagui/config@1.135.7
├── @tamagui/core@1.135.7
├── @tamagui/theme@1.135.7
├── @types/jest@29.5.14
├── @types/react-test-renderer@19.1.0
├── @types/react@19.2.2
├── axios@1.13.1
├── babel-plugin-module-resolver@5.0.2
├── eslint@8.57.1
├── graphql@16.12.0
├── jest@29.7.0
├── lottie-react-native@7.3.4
├── metro-react-native-babel-preset@0.77.0
├── postcss@8.5.6
├── prettier@2.8.8
├── react-native-dotenv@3.4.11
├── react-native-element-dropdown@2.12.4
├── react-native-gesture-handler@2.29.0
├── react-native-linear-gradient@2.8.3
├── react-native-paper@5.14.5
├── react-native-reanimated@4.1.3
├── react-native-safe-area-context@5.6.2
├── react-native-screens@4.18.0
├── react-native-skeleton-placeholder@5.2.4
├── react-native-video@6.17.0
├── react-native-worklets@0.6.1
├── react-native@0.82.1
├── react-test-renderer@19.1.1
├── react@19.1.1
├── tailwindcss@4.1.16
├── tamagui@1.135.7
├── typescript@5.9.3
└── zustand@5.0.8
```

### Explicacion de la lógica

Para cada Screen/modulo, se usa un **Context** para envolver cada modulo y así por medio de un **CustomHook** centralizar todos los datos y handler de cada Screen , Ejemplo

```js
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
```

Cuando hay mas componentes a usar del modulo

```js
export const CountryDetail = () => {
  return (
    <CountryDetailProvider>
      <InfoCountryDetailHeader />
      <WizContainer
        hasScroll={true}
        containerStyle={stylesCountryDetail.containerStyle}
      >
        <InfoCountryDetail />
        <DetLanguagesAndCode />
        <InfoCountryDetailFooter />
      </WizContainer>
    </CountryDetailProvider>
  );
};
```

El **CustomHook** de cada módulo se centraliza todo los datos, este _Hook_ es el unico que tiene la responsabilidad de poder conectarse con los distintos **Casos de Usos** a usar,

```js
export const useModuleName = () => {
  const { navigator } = useWizNavigation();
  const onState = useStore((s) => s.onChangeState);
  const { params } = useRoute<RouteProp<RootStackParams, "CountryDetail">>();
  const countryCases = useCountryCases();

  const changeThisState = useCallback(
    async (states: Partial<IpageInitialState>) => {
      $this.state = {
        ...$this.state,
        ...states,
      };
      onState(states);
    },
    [onState]
  );

  const getCountryByCode = async (code: string) => {
    await countryCases.loadCountryDetail(code);
    const countryDetail = countryCases.getCountryDetail();
    const countryDetailPhoto = countryCases.getCountryDetailPhoto();
    changeThisState({ countryDetail, countryDetailPhoto });
  };

  const run = async () => {
    try {
      if (!params.country.code) {
        throw new Error("Country code is required");
      }
      await getCountryByCode(params.country.code);
    } catch (error) {
      console.log("error", error);
    } finally {
      changeThisState({ isLoading: false });
    }
  };

  useEffect(() => {
    run();
  }, []);

  return {
    events: {
      run,
      onGoBack,
    },
  };
};

export default useCountryDetail;
```

Aca podemos ver como nos conectamos a un **Caso de Uso** llamado `CountryCases` :

```js
export const useCountryCases = (): CountryCases => {
  return useWizDependency < CountryCases > 'CountryCases';
};
const countryCases = useCountryCases();
```

Para la actualización de datos, ya sea `string`, `number`, `array`, `object`, se trabaja con la libreria **Zusand**,
con una sublibreria **zustand/shallow**, para evitar rerenderizados innecesario,
Se usa de la siguiente forma:

```js
const { isLoading, countryDetail } = useWizStoreSelector(
  useCountryDetailStore,
  ['isLoading', 'countryDetail'],
);
```

Aca podemos obtener las vairables que solo son modificadas en mi **CustomHook** para cumplir con el **State management / Global state**,
Con esto evitamos estar pasando parametros entre componentes padres a Hijos o llamado **Prop Drilling**

El **Context** solo se usa para registrar eventos que necesitemos y poder comunicarnos con el **CustomHook**
Ejemplo:

```js
export const InfoCountryDetailHeader = () => {
  const onGoBack = usePageContext().events.onGoBack;

return (
  <TouchableOpacity onPress={onGoBack}>Atras</TouchableOpacity>
)
```

## Casos de uso

Para los Recrear los **Casos de Uso**, nos apalancamos con el patron **Hexagonal** o **Puertos y adaptadores**, esta dentro de la carpeta **Core**
donde tenemos las capas de **Aplicación**, **Dominio** e ,**Infraestructura**, donde vamos a tener toda la logica sin importar que tipo de **UI** implementemos

Ejemplo Caso de uso:

```js

export class CountryCases {
  private listCountries: ICountryProps[] = [];
  private listLanguages: IListItemsProps[] = [];
  private listContinents: IListItemsProps[] = [];
  private countryDetail: ICountryProps = {} as ICountryProps;
  private countryDetailPhoto: IPhotoProps = {} as IPhotoProps;

  constructor(private readonly countryRepository: CountryRepository) {}

  /**
   * Get a country by id
   * @param id
   * @returns Promise<ICountryProps>
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async getCountry(id: string): Promise<ICountryProps> {
    return await this.countryRepository.getCountry(id);
  }

  /**
   * Get all countries
   * @returns Promise<ICountryProps[]>
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async loadAllCountries() {
    const response = await this.countryRepository.getAll();
    this.loadListLanguages(response);
    this.loadListContinents(response);
    this.listCountries = response;
  }

  getListCountries(): ICountryProps[] {
    return this.listCountries;
  }

  /**
   * Get a country by code
   * @param code
   * @returns Promise<ICountryProps>
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async getCountryByCode(code: string): Promise<ICountryProps> {
    const response = await this.countryRepository.getCountry(code);
    this.countryDetail = response;
    return response;
  }

  /**
   * Get the country detail
   * @returns ICountryProps | undefined
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  getCountryDetail(): ICountryProps | undefined {
    return this.countryDetail;
  }

  /**
   * Get a country detail
   * @param query
   * @returns Promise<string>
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  async loadCountryDetail(query: string) {
    if (!query) {
      throw new Error('Query is required');
    }
    const infoCountry = await this.getCountryByCode(query);
    const response = await this.countryRepository.getRandomPhotoByCountry(
      infoCountry.name,
    );
    const phoSelected =
      response?.find(
        item =>
          item.description !== null && item.description !== 'Unknown cage',
      ) ?? response[0];

    this.countryDetailPhoto = phoSelected;
  }

  /**
   * Get the country detail photo
   * @returns IPhotoProps | undefined
   * @author wizanchez
   * @version 1.0.0
   * @date 2025-11-04
   */
  getCountryDetailPhoto(): IPhotoProps | undefined {
    return this.countryDetailPhoto;
  }
}

```

## Show UI

A continuación vamos a ver algunas imagenes de la app para el Reto

### Video

[![Demo en YouTube](https://img.youtube.com/vi/k-0OucjArxU/0.jpg)](https://youtube.com/shorts/k-0OucjArxU?feature=share)

| IMG                                                            | DESCIPCION                                                                                                                                                                                                                                                                                              |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <img src="./assets/cap_1.png" alt="Descripción" width="200"/>  | Intro Animación usada con la lib **lottie-react-native**                                                                                                                                                                                                                                                |
| <img src="./assets/cap_2.png" alt="Descripción" width="200"/>  | Esperando lista, se realiza El **Skeleton Loader** para la lista completa                                                                                                                                                                                                                               |
| <img src="./assets/cap_3.png" alt="Descripción" width="200"/>  | Se obtiene el listado con **GraphQL** usando Apollo                                                                                                                                                                                                                                                     |
| <img src="./assets/cap_4.png" alt="Descripción" width="200"/>  | Se Realiza la busqueda con el mismo arreglo obtenido el **Caso de Uso**                                                                                                                                                                                                                                 |
| <img src="./assets/cap_5.png" alt="Descripción" width="200"/>  | La lista para los continentes se hace un **flatMap** para obtener los continentes                                                                                                                                                                                                                       |
| <img src="./assets/cap_6.png" alt="Descripción" width="200"/>  | Se hace exactamente la misma logica para los idiomas                                                                                                                                                                                                                                                    |
| <img src="./assets/cap_7.png" alt="Descripción" width="200"/>  | En el detalle de cada pais, se realiza una consulta al enpoint de **GraphQL**, con el código del pais, luego se realiza una busqueda de fotos, este se hace con un **Api REST** , a la web **https://api.unsplash.com**, aca obtenemos una imagen de cada pais y alguna descripción que podamos mostrar |
| <img src="./assets/cap_8.png" alt="Descripción" width="200"/>  | Para el componente de Videos se tomaron 6 videos y cada detalle usa un video de forma aleatoria                                                                                                                                                                                                         |
| <img src="./assets/cap_9.png" alt="Descripción" width="200"/>  | Se crea un componente donde solo se le envia la _uri_, y este componente se encarga de representar el video con los controles solicitados                                                                                                                                                               |
| <img src="./assets/cap_10.png" alt="Descripción" width="200"/> | Aca la busqueda del **Search** , se hace un **filter(), include()**, con la lista inicialmente cargada                                                                                                                                                                                                  |
| <img src="./assets/cap_11.png" alt="Descripción" width="200"/> | Detalle de otros paises                                                                                                                                                                                                                                                                                 |
| <img src="./assets/cap_12.png" alt="Descripción" width="200"/> | Detalle de otros paises                                                                                                                                                                                                                                                                                 |

- Cada componente si se empieza a usar en otra parte de la App, se puede cambiar, estan trabajados para que se tipo **presentational components** o tambien llamado **dump components**

### Installación

- Clonar el proyecto [https://github.com/wizanchez/crehana-test.git](https://github.com/wizanchez/crehana-test.git)
- Ejeutar en la carpeta del proyecto descargado `npm install`
- Cuando se finalize de ejecutar `npm run android --reset-cache`

### A Tener encuenta y Lecciones aprendidas

- Solo fue testiado para Android (dispositivo Fisico)
- No se realizó la suite de **Expo**
- Se usó un dispositivo mobil `Samsung A25`, conectado por USB
- Con la version de **react-native** `0.82.1`, existe conflicto con la libraria **react-native-reanimated**, y el uso de la sublibreria **react-native-worklets**, se procedió a usar la version `^0.6.1` de **react-native-worklets**, que actualmente esta en etapa experimental
- La instalación de la libreria **nativewind**, me generó demasiado errores, es una mejora a realizar
- La libreria **tamagui** se queria implemetar el componente de `Gradient`, pero puede ser por desconocimiento pero esta muy enfocado para proyectos echos en expo, de igual forma este instala la libreria de gradient **react-native-linear-gradient**
