import React from 'react';
import { ImageBackground, StyleSheet } from 'react-native';
import { View, LinearGradient } from '../../library';

interface IBgImagenProps {
  uri: string;
  children: React.ReactNode;
}
export const BgImagen = (props: IBgImagenProps) => {
  const { children, uri } = props;

  if (!uri) {
    return <View>{children}</View>;
  }
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri }}
        style={styles.background}
        resizeMode="cover"
      >
        <LinearGradient
          colors={['rgba(0, 0, 0, 0.8)', 'transparent', '#211D49']}
          locations={[0, 0.5, 0.95]}
          start={{ x: 0, y: 1 }}
          end={{ x: 0, y: 0 }}
          style={styles.gradient}
        >
          {children}
        </LinearGradient>
      </ImageBackground>
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    height: 400,
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)', // capa semitransparente opcional
    alignItems: 'center',
    padding: 20,
  },
  text: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
  gradient: {
    flex: 1,
  },
  container: {
    height: 400,
  },
});
