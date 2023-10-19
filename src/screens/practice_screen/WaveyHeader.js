
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const WaveBorder = () => {
  return (
    <View style={styles.container}>
    <Svg height="40" width="25%" viewBox="0 0 100 10" preserveAspectRatio="none">
      <Path d="M0 10 C 30 5 70 5 100 10 L 100 0 L 0 0 Z" fill="#fff" />
      <Path d="M0 10 C 30 5 70 5 100 10 L 100 0 L 0 0 Z" fill="#f39c12" />
    </Svg>
    <Svg height="40" width="25%" viewBox="0 0 100 10" preserveAspectRatio="none">
      <Path d="M0 10 C 30 5 70 5 100 10 L 100 0 L 0 0 Z" fill="#fff" />
      <Path d="M0 10 C 30 5 70 5 100 10 L 100 0 L 0 0 Z" fill="#f39c12" />
    </Svg>
    <Svg height="40" width="25%" viewBox="0 0 100 10" preserveAspectRatio="none">
      <Path d="M0 10 C 30 5 70 5 100 10 L 100 0 L 0 0 Z" fill="#fff" />
      <Path d="M0 10 C 30 5 70 5 100 10 L 100 0 L 0 0 Z" fill="#f39c12" />
    </Svg>
    <Svg height="40" width="25%" viewBox="0 0 100 10" preserveAspectRatio="none">
      <Path d="M0 10 C 30 5 70 5 100 10 L 100 0 L 0 0 Z" fill="#fff" />
      <Path d="M0 10 C 30 5 70 5 100 10 L 100 0 L 0 0 Z" fill="#f39c12" />
    </Svg>
  </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff', // Set the background color of the wave
    flexDirection: 'row',
    borderTopLeftRadius: 20, // Adjust the radius for the rounded corners
    borderTopRightRadius: 20,
  },
});

export default WaveBorder;