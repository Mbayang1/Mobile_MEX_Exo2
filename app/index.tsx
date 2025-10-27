import React from 'react';
import { StyleSheet } from 'react-native';
import { SocialFeed } from './SocialFeed';
import { Post } from './Post';

export default function TabOneScreen() {
  return (
    <SocialFeed />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});