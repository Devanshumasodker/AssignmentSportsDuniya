import React, { useRef, useState } from 'react';
import {
  SafeAreaView,
  View,
  FlatList,
  Image,
  StyleSheet,
  Dimensions,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Text,
  Modal,
  Pressable,
} from 'react-native';
import Video from 'react-native-video';

const { width, height } = Dimensions.get('window');

/* ---------------- Mock data ---------------- */
const mediaData = [
  {
    id: '1',
    media: [
      { type: 'image', source: require('./assets/images/aa.jpg') },
      { type: 'video', source: require('./assets/videos/v2.mp4') },
    ],
  },
  {
    id: '2',
    media: [
      { type: 'video', source: require('./assets/videos/v3.mp4') },
      { type: 'image', source: require('./assets/images/aa.jpg') },
    ],
  },
  {
    id: '3',
    media: [
      { type: 'video', source: require('./assets/videos/v4.mp4') },
      { type: 'image', source: require('./assets/images/aa.jpg') },
    ],
  },
];

/* ---------------- Card Component ---------------- */
const Card = ({ media, isActive, onOpen }) => {
  const [isMuted, setIsMuted] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) setCurrentIndex(viewableItems[0].index);
  }).current;

  const renderItem = ({ item, index }) => {
    const playing = isActive && index === currentIndex;

    return (
      <View style={styles.mediaContainer}>
        {item.type === 'image' ? (
          <TouchableWithoutFeedback onPress={() => onOpen(media, index)}>
            <Image source={item.source} style={styles.media} />
          </TouchableWithoutFeedback>
        ) : (
          <TouchableWithoutFeedback
            onPress={() => setIsMuted(!isMuted)}
            onLongPress={() => onOpen(media, index)}>
            <View>
              <Video
                source={item.source}
                style={styles.media}
                resizeMode="cover"
                repeat
                paused={!playing}
                muted={isMuted}
                playWhenInactive={false}
                playInBackground={false}
              />
              <Text style={styles.muteIndicator}>{isMuted ? '🔇' : '🔊'}</Text>
            </View>
          </TouchableWithoutFeedback>
        )}
      </View>
    );
  };

  return (
    <View style={styles.card}>
      <FlatList
        data={media}
        keyExtractor={(_, i) => i.toString()}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        scrollEnabled={true}
        nestedScrollEnabled={true} // ✅ fixes nested FlatList conflict
        decelerationRate="fast"
      />
    </View>
  );
};

/* ---------------- Full Screen Viewer ---------------- */
const FullScreenViewer = ({ visible, media, startIndex, onClose }) => {
  const [index, setIndex] = useState(startIndex);

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <Pressable style={styles.closeButton} onPress={onClose}>
        <Text style={styles.closeText}>✕</Text>
      </Pressable>

      <FlatList
        data={media}
        horizontal
        pagingEnabled
        initialScrollIndex={startIndex}
        keyExtractor={(_, i) => i.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.fullscreenContainer}>
            {
            item.type === 'image' ? (
              <Image source={item.source} style={styles.fullscreenMedia} />
            ) : (
              <Video
                source={item.source}
                style={styles.fullscreenMedia}
                resizeMode="contain"
                repeat
                paused={false}
                muted={false}
              />
            )
            }
          </View>
        )}
        onMomentumScrollEnd={(e) => {
          const newIndex = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(newIndex);
        }}
      />
    </Modal>
  );
};

/* ---------------- Main App ---------------- */
const App = () => {
  const [activeCardIndex, setActiveCardIndex] = useState(null);
  const [viewerVisible, setViewerVisible] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const openViewer = (media, index) => {
    setSelectedMedia(media);
    setSelectedIndex(index);
    setViewerVisible(true);
  };

  const viewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current;

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      setActiveCardIndex(viewableItems[0].index);
    }
  }).current;

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={mediaData}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Card
            media={item.media}
            isActive={index === activeCardIndex}
            onOpen={openViewer}
          />
        )}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
        showsVerticalScrollIndicator={false}
        pagingEnabled
        decelerationRate="fast"
      />

      <FullScreenViewer
        visible={viewerVisible}
        media={selectedMedia}
        startIndex={selectedIndex}
        onClose={() => setViewerVisible(false)}
      />
    </SafeAreaView>
  );
};

export default App;

/* ---------------- Styles ---------------- */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  card: {
    width,
    height: 600,
    backgroundColor: '#000',
    marginBottom: 16,
  },
  mediaContainer: {
    width,
    height: 600,
    backgroundColor: '#000',
  },
  media: {
    width,
    height: 600,
  },
  muteIndicator: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    fontSize: 24,
    color: '#fff',
  },
  fullscreenContainer: {
    width,
    height,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullscreenMedia: {
    width,
    height,
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  closeText: { color: '#fff', fontSize: 22 },
});
