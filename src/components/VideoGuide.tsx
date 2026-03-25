import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

interface VideoGuideProps {
  title?: string;
  videoSource?: any; // Can be a local video file or remote URL
  thumbnail?: any; // Thumbnail image source
  description?: string;
  onPlay?: () => void;
}

const VideoGuide: React.FC<VideoGuideProps> = ({ 
  title = "Video Guide",
  videoSource, // Removed default require to avoid missing assets error
  thumbnail, // Removed default require to avoid missing assets error
  description = "Learn how to use our platform effectively",
  onPlay 
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const handlePlay = () => {
    setModalVisible(true);
    onPlay?.();
  };

  const handleClose = () => {
    setModalVisible(false);
  };

  return (
    <View style={styles.container}>
      {/* Section Header */}
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Video Guide</Text>
        <Text style={styles.sectionSubtitle}>Learn how to use our platform effectively</Text>
      </View>

      {/* Video Thumbnail Card */}
      <TouchableOpacity 
        style={styles.videoCard}
        onPress={handlePlay}
        activeOpacity={0.8}
      >
        {/* Video Thumbnail */}
        <View style={styles.thumbnailContainer}>
          {/* Placeholder for video thumbnail */}
          <View style={styles.thumbnailPlaceholder}>
            <Text style={styles.thumbnailText}>📹</Text>
            <Text style={styles.playText}>Tap to Play</Text>
          </View>
          
          {/* Play Button Overlay */}
          <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
            <Text style={styles.playIcon}>▶️</Text>
          </TouchableOpacity>
        </View>

        {/* Video Info */}
        <View style={styles.videoInfo}>
          <Text style={styles.videoTitle}>Getting Started Guide</Text>
          <Text style={styles.videoDescription}>Learn the basics of using our retail platform</Text>
          <View style={styles.videoMeta}>
            <Text style={styles.videoDuration}>⏱️ 3:45</Text>
            <Text style={styles.videoSize}>HD Quality</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Additional Video Options */}
      <View style={styles.videoOptions}>
        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionIcon}>📋</Text>
          <Text style={styles.optionText}>User Manual</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionIcon}>❓</Text>
          <Text style={styles.optionText}>FAQ</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.optionButton}>
          <Text style={styles.optionIcon}>📞</Text>
          <Text style={styles.optionText}>Support</Text>
        </TouchableOpacity>
      </View>

      {/* Video Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={handleClose}
      >
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Text style={styles.closeText}>✕ Close</Text>
          </TouchableOpacity>

          {/* Video Player */}
          <View style={styles.videoPlayer}>
            {/* Placeholder for video player */}
            <View style={styles.videoPlaceholder}>
              <Text style={styles.videoPlaceholderText}>📹 Video Player</Text>
              <Text style={styles.videoPlaceholderSubtext}>Video would play here</Text>
            </View>
          </View>

          {/* Video Info in Modal */}
          <View style={styles.modalVideoInfo}>
            <Text style={styles.modalTitle}>Getting Started Guide</Text>
            <Text style={styles.modalDescription}>
              This comprehensive guide will help you understand how to use our retail platform effectively.
              Learn about dashboard features, customer management, and transaction processing.
            </Text>
            
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.modalButton}>
                <Text style={styles.modalButtonText}>Download Guide</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.secondaryButton]}>
                <Text style={[styles.modalButtonText, styles.secondaryButtonText]}>Share Video</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  header: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  videoCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  thumbnailContainer: {
    position: 'relative',
    height: 180,
    backgroundColor: '#f0f0f0',
  },
  thumbnailPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e8f4fd',
  },
  thumbnailText: {
    fontSize: 48,
    marginBottom: 10,
  },
  playText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  playButton: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 25,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 24,
  },
  videoInfo: {
    padding: 15,
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  videoDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  videoMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  videoDuration: {
    fontSize: 12,
    color: '#999',
  },
  videoSize: {
    fontSize: 12,
    color: '#999',
  },
  videoOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 15,
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  optionButton: {
    alignItems: 'center',
    flex: 1,
  },
  optionIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  optionText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 1,
  },
  closeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  videoPlayer: {
    width: width,
    height: width * 0.5625, // 16:9 aspect ratio
    backgroundColor: '#1a1a1a',
  },
  videoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#333',
  },
  videoPlaceholderText: {
    fontSize: 24,
    color: 'white',
    marginBottom: 5,
  },
  videoPlaceholderSubtext: {
    fontSize: 14,
    color: '#888',
  },
  modalVideoInfo: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  modalDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 20,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginRight: 10,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007AFF',
    marginRight: 0,
  },
  modalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#007AFF',
  },
});

export default VideoGuide;