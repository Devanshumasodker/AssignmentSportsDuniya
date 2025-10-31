const mediaData = [
  {
    id: '1',
    media: [{ type: 'image', source: require('../assets/images/aa.jpg') }],
  },
  {
    id: '2',
    media: [
      { type: 'image', source: require('../assets/images/aa.jpg') },
      { type: 'image', source: require('../assets/images/aa.jpg') },
    ],
  },
  {
    id: '3',
    media: [{ type: 'video', source: require('../assets/videos/v1.mp4') }],
  },
  {
    id: '4',
    media: [{ type: 'video', source: require('../assets/videos/v2.mp4') }],
  },
  {
    id: '5',
    media: [{ type: 'video', source: require('../assets/videos/v3.mp4') }],
  },
  {
    id: '6',
    media: [{ type: 'video', source: require('../assets/videos/v4.mp4') }],
  },
];

export default mediaData;