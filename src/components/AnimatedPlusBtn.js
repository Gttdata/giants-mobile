import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {SECONDARY_COLOR} from '../constants/Constants';
import {TouchableOpacity} from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const AnimatedPlusBtn = ({onPress}) => {
  // const scaleX = useSharedValue(1);

  // const sty = useAnimatedStyle(() => {
  //   return {
  //     transform: [{scale: scaleX.value}],
  //   };
  // });

  // const animate = async () => {
  //   // await setTimeout(() => {
  //   //   // return true;
  //   //   onPress();
  //   // }, 800);
  //   scaleX.value = withTiming(
  //     1.4,
  //     {
  //       duration: 700,
  //     },
  //     e => {
  //       runOnJS(onPress)();
  //       // onPress()
  //       console.log('animation complete', e);
  //       scaleX.value = 1;
  //     },
  //   );
  // };
  return (
    // <Animated.View style={[styles.viewStyle]}>
      <TouchableOpacity
        onPress={onPress}
        // style={styles.viewStyle}
      >
        <MaterialIcons name="add" size={45} color="#fff" />
      </TouchableOpacity>
    // </Animated.View>
  );
};

export default AnimatedPlusBtn;

const styles = StyleSheet.create({
  viewStyle: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: SECONDARY_COLOR,
    elevation: 10,
    // shadowColor: '#52006A',
    // shadowColor: '#03fc49'
    // shadowColor: '#000',
    shadowColor: '#FF7A7A',
  },
});
