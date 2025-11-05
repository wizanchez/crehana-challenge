import { useState, useRef } from 'react';
import Video from 'react-native-video';
import { Text } from 'react-native-paper';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import type { ComponentRef } from 'react';
import { WizIconButton } from '../Icons';

interface IRenderVideoProps {
  uri: string;
  title: string;
}

export const WizVideo = (props: IRenderVideoProps) => {
  const { uri, title } = props;
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<ComponentRef<typeof Video>>(null);
  const [paused, setPaused] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);

  const onProgress = (data: { currentTime: number }) => {
    setCurrentTime(data.currentTime);
  };
  const onLoad = (data: { duration: number }) => {
    setDuration(data.duration);
  };
  const togglePlay = () => {
    setPaused(!paused);
  };
  const onSlide = (time: number) => {
    videoRef.current?.seek(time);
    setCurrentTime(time);
  };
  if (!uri) {
    return <Text>No video found</Text>;
  }

  return (
    <View style={styles.content}>
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Video
          ref={videoRef}
          source={{ uri }}
          style={styles.video}
          paused={paused}
          controls={false}
          resizeMode="contain"
          onProgress={onProgress}
          onLoad={onLoad}
        />
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={duration}
          value={currentTime}
          onValueChange={onSlide}
          minimumTrackTintColor="#61D0C1"
          maximumTrackTintColor="#ccc"
          thumbTintColor="#61D0C1"
        />
        <TouchableOpacity style={styles.playButton} onPress={togglePlay}>
          {paused ? <IconPlay /> : <IconPause />}
        </TouchableOpacity>
      </View>
    </View>
  );
};

/**TODO: Change to tailwind */
const styles = StyleSheet.create({
  content: {
    width: '100%',
  },
  slider: {
    width: '95%',
    marginTop: 1,
    position: 'absolute',
    bottom: '20%',
    left: '2%',
  },
  playButton: {
    position: 'absolute',
    top: '20%',
    right: '2%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 10,
    borderRadius: 50,
  },
  button: {
    marginTop: 10,
    backgroundColor: '#61D0C1',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  container: {
    width: '100%',
    // display: 'flex',
    // flexDirection: 'column',
    // // gap: 5,
    // alignItems: 'flex-start',
    // backgroundColor: 'red',
    // // height: 500,
    // // minHeight: 300,
  },
  title: {
    padding: 5,
    paddingLeft: 10,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#FFF',
  },
  description: {
    padding: 5,
    paddingLeft: 15,
    fontSize: 12,
    color: '#FFF',
  },
  video: {
    width: '100%',
    height: 250,
    borderRadius: 10,
  },
});

const IconPlay = () => {
  return <WizIconButton icon="play" size={20} iconColor="#fff" />;
};

const IconPause = () => {
  return <WizIconButton icon="pause" size={20} iconColor="#fff" />;
};
