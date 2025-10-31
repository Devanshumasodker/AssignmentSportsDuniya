import React, { useRef, useState } from 'react';
import { View, FlatList, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Video from 'react-native-video';

const { height, width } = Dimensions.get('window');

const reelsData = [
  { id: '1', source: require('../assets/videos/v1.mp4') },
  { id: '2', source: require('../assets/videos/v2.mp4') },
  { id: '3', source: require('../assets/videos/v3.mp4') },
  { id: '4', source: require('../assets/videos/v4.mp4') },
];

const ReelsScreen = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 80 }).current;

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) setActiveIndex(viewableItems[0].index);
  }).current;

  const renderItem = ({ item, index }: any) => {
    const isPlaying = index === activeIndex;

    return (
      <View style={styles.videoPage}>
        <Video
          source={item.source}
          style={styles.video}
          resizeMode="cover"
          repeat
          paused={!isPlaying}
          muted={isMuted}
        />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={reelsData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        snapToInterval={height}      // 👈 ensures each video fills one screen
        decelerationRate="fast"      // 👈 makes scrolling snap neatly
        snapToAlignment="start"
        removeClippedSubviews
      />

      {/* 🔊 Mute / Unmute button */}
      <TouchableOpacity
        style={styles.muteButton}
        onPress={() => setIsMuted(!isMuted)}>
        <View
          style={[
            styles.soundIcon,
            { backgroundColor: isMuted ? '#f00' : '#0f0' },
          ]}
        />
      </TouchableOpacity>
    </View>
  );
};

export default ReelsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  videoPage: {
    width,
    height, // 👈 each item takes full screen height
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  muteButton: {
    position: 'absolute',
    bottom: 80,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  soundIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
  },
});
