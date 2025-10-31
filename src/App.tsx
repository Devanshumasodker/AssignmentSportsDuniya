import React, { useRef, useState, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';
import Video from 'react-native-video';

const { width, height } = Dimensions.get('window');

/* ---------------- DUMMY DATA ---------------- */
const reelsData = [
  { 
    id: '1', 
    source: require('../assets/videos/v1.mp4'),
    title: 'Reel 1'
  },
  { 
    id: '2', 
    source: require('../assets/videos/v2.mp4'),
    title: 'Reel 2'
  },
  { 
    id: '3', 
    source: require('../assets/videos/v3.mp4'),
    title: 'Reel 3'
  },
];

const postImages = [
  require('../assets/images/aa.jpg'),
  require('../assets/images/aa.jpg'),
  require('../assets/images/aa.jpg'),
  require('../assets/images/aa.jpg'),
  require('../assets/images/aa.jpg'),
  require('../assets/images/aa.jpg'),
];

/* ---------------- HEADER ---------------- */
const ProfileHeader = () => (
  <View style={styles.header}>
    <Image source={require('../assets/images/aa.jpg')} style={styles.profilePic} />
    <View style={styles.headerText}>
      <Text style={styles.username}>@yourusername</Text>
      <Text style={styles.bio}>Creative Designer • Tech Explorer 🚀</Text>
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>120</Text>
          <Text style={styles.statLabel}>Posts</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>2.4K</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>980</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>
    </View>
  </View>
);

/* ---------------- TABS ---------------- */
const tabs = ['Posts', 'Videos', 'Tagged', 'About'];

const Tabs = ({ activeTab, setActiveTab }) => (
  <View style={styles.tabContainer}>
    {tabs.map((tab) => (
      <TouchableOpacity
        key={tab}
        onPress={() => setActiveTab(tab)}
        style={[styles.tabButton, activeTab === tab && styles.activeTab]}>
        <Text style={[styles.tabText, activeTab === tab && styles.activeText]}>{tab}</Text>
      </TouchableOpacity>
    ))}
  </View>
);

/* ---------------- POSTS GRID ---------------- */
const PostsGrid = () => (
  <FlatList
    data={postImages}
    keyExtractor={(_, i) => i.toString()}
    numColumns={3}
    renderItem={({ item }) => <Image source={item} style={styles.gridImage} />}
    style={styles.gridContainer}
  />
);

/* ---------------- ABOUT SECTION ---------------- */
const AboutSection = () => (
  <View style={styles.aboutContainer}>
    <Text style={styles.aboutText}>
      📍 Mumbai, India{'\n'}
      💼 Product Designer{'\n'}
      ✉️ user@example.com
    </Text>
  </View>
);

/* ---------------- REEL ITEM COMPONENT ---------------- */
const ReelItem = React.memo(({ item, isActive, globalMuted, onMuteToggle }) => {
  const videoRef = useRef(null);

  return (
    <View style={styles.reelItem}>
      <Video
        ref={videoRef}
        source={item.source}
        style={styles.video}
        resizeMode="cover"
        repeat
        paused={!isActive}
        muted={globalMuted}
        onError={(e) => console.log('Video Error:', e)}
      />
      
      {/* Video Overlay Content */}
      <View style={styles.videoOverlay}>
        <Text style={styles.videoTitle}>{item.title}</Text>
        
        {/* Mute/Unmute Button */}
        <TouchableOpacity 
          style={styles.muteButton} 
          onPress={onMuteToggle}
        >
          <Text style={styles.muteText}>
            {globalMuted ? '🔇' : '🔊'}
          </Text>
        </TouchableOpacity>
        
        {/* Additional reel controls */}
        <View style={styles.reelControls}>
          <TouchableOpacity style={styles.reelAction}>
            <Text style={styles.reelActionText}>❤️</Text>
            <Text style={styles.reelActionCount}>120</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.reelAction}>
            <Text style={styles.reelActionText}>💬</Text>
            <Text style={styles.reelActionCount}>45</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.reelAction}>
            <Text style={styles.reelActionText}>↪️</Text>
            <Text style={styles.reelActionCount}>12</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
});

/* ---------------- REELS FEED ---------------- */
const ReelsFeed = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [globalMuted, setGlobalMuted] = useState(true);
  const flatListRef = useRef(null);

  // Handle viewable items change
  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems && viewableItems.length > 0) {
      const firstVisibleItem = viewableItems[0];
      if (firstVisibleItem.isViewable) {
        setActiveIndex(firstVisibleItem.index);
      }
    }
  }).current;

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 30, // Play when 30% visible
    minimumViewTime: 100,
  }).current;

  const viewabilityConfigCallbackPairs = useRef([
    {
      viewabilityConfig,
      onViewableItemsChanged,
    },
  ]);

  // Toggle global mute
  const toggleGlobalMute = useCallback(() => {
    setGlobalMuted(prev => !prev);
  }, []);

  const renderItem = useCallback(({ item, index }) => {
    const isActive = index === activeIndex;
    
    return (
      <ReelItem 
        item={item} 
        isActive={isActive} 
        globalMuted={globalMuted}
        onMuteToggle={toggleGlobalMute}
      />
    );
  }, [activeIndex, globalMuted, toggleGlobalMute]);

  const getItemLayout = useCallback((data, index) => ({
    length: height,
    offset: height * index,
    index,
  }), []);

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <View style={styles.reelsContainer}>
      <FlatList
        ref={flatListRef}
        data={reelsData}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        viewabilityConfigCallbackPairs={viewabilityConfigCallbackPairs.current}
        snapToInterval={height}
        snapToAlignment="start"
        decelerationRate="fast"
        removeClippedSubviews={true}
        initialNumToRender={1}
        maxToRenderPerBatch={3}
        windowSize={5}
        getItemLayout={getItemLayout}
        onScrollToIndexFailed={() => {}}
        // Critical: These props ensure proper scrolling
        directionalLockEnabled={true}
        alwaysBounceVertical={true}
        bounces={true}
      />
    </View>
  );
};

/* ---------------- MAIN APP ---------------- */
const App = () => {
  const [activeTab, setActiveTab] = useState('Posts');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Posts':
        return <PostsGrid />;
      case 'Videos':
        // For Videos tab, we render the ReelsFeed as the main component
        return <ReelsFeed />;
      case 'Tagged':
        return (
          <View style={styles.centered}>
            <Text style={styles.placeholder}>🏷️ No tagged posts yet</Text>
          </View>
        );
      case 'About':
        return <AboutSection />;
      default:
        return null;
    }
  };

  // If Videos tab is active, render a different layout without ScrollView
  if (activeTab === 'Videos') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        {/* Simple header for reels */}
        <View style={styles.reelsHeader}>
          <Text style={styles.reelsHeaderText}>Reels</Text>
          <TouchableOpacity onPress={() => setActiveTab('Posts')}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
        </View>
        {renderTabContent()}
      </SafeAreaView>
    );
  }

  // Normal layout for other tabs
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.profileContainer}>
        <ProfileHeader />
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <View style={styles.tabContent}>
          {renderTabContent()}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default App;

/* ---------------- STYLES ---------------- */
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff' 
  },
  profileContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    padding: 16,
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
  },
  profilePic: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    marginRight: 16 
  },
  headerText: { 
    flex: 1 
  },
  username: { 
    fontSize: 18, 
    fontWeight: '700' 
  },
  bio: { 
    color: '#555', 
    marginTop: 4 
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  stat: { 
    alignItems: 'center', 
    flex: 1 
  },
  statValue: { 
    fontWeight: '700', 
    fontSize: 16 
  },
  statLabel: { 
    color: '#777', 
    fontSize: 12 
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderBottomWidth: 0.5,
    borderColor: '#ddd',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  activeTab: { 
    borderBottomWidth: 2, 
    borderColor: '#007AFF' 
  },
  tabText: { 
    color: '#777', 
    fontWeight: '600' 
  },
  activeText: { 
    color: '#007AFF' 
  },
  tabContent: {
    flex: 1,
  },
  gridContainer: {
    flex: 1,
  },
  gridImage: {
    width: width / 3,
    height: width / 3,
  },
  // Reels specific styles
  reelsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#000',
  },
  reelsHeaderText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    color: '#fff',
    fontSize: 16,
  },
  reelsContainer: {
    flex: 1,
    backgroundColor: '#000',
  },
  reelItem: {
    width: width,
    height: height,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
    padding: 20,
  },
  videoTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 50,
    textAlign: 'center',
  },
  muteButton: {
    alignSelf: 'flex-end',
    marginRight: 20,
    marginBottom: 100,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  muteText: {
    fontSize: 20,
  },
  reelControls: {
    position: 'absolute',
    right: 20,
    bottom: 150,
    alignItems: 'center',
  },
  reelAction: {
    alignItems: 'center',
    marginBottom: 20,
  },
  reelActionText: {
    fontSize: 24,
    marginBottom: 4,
  },
  reelActionCount: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  aboutContainer: {
    padding: 20,
  },
  aboutText: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 400,
  },
  placeholder: { 
    fontSize: 16, 
    color: '#999' 
  },
});