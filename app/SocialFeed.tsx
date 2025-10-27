import React from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { Post } from './Post';

interface Post {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  timestamp: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
}

// Sample posts data
const Posts: Post[] = [
  {
    id: '1',
    user: {
      name: 'Mbayang Seck',
      avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    timestamp: '2 hours ago',
    content: 'Hello world!',
    image: 'https://picsum.photos/200/300',
    likes: 10,
    comments: 2,
    shares: 1,
  },
  {
    id: '2',
    user: {
      name: 'Aicha Diop',
      avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    },
    timestamp: '1 hour ago',
    content: 'React Native is awesome!',
    likes: 20,
    comments: 5,
    shares: 3,
  },
];

export const SocialFeed: React.FC = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Social Feed</Text>
      </View>
      
      <FlatList
        data={Posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Post post={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});