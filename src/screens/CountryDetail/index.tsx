import { CountryDetailProvider } from './context';
import { WizContainer, stylesCountryDetail } from './library';
import { InfoCountryDetail } from './components/InfoCountryDetail';
import { DetLanguagesAndCode } from './components/DetLanguagesAndCode';
import { InfoCountryDetailHeader } from './components/InfoCountryDetailHeader';
import { InfoCountryDetailFooter } from './components/InfoCountryDetailFooter';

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
