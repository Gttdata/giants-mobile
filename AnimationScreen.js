import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Animated, { Easing, Extrapolate, interpolate, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Button } from 'react-native-elements';

const AnimationScreen = ({navigation}) => {

    const opX = useSharedValue(0);

    const roX = useSharedValue('0deg');

    const soX = useSharedValue(0);

    const sty = useAnimatedStyle(() => {
        const opac = interpolate(opX.value, [0, 2], [0.2, 1], {extrapolateLeft: Extrapolate.CLAMP, extrapolateRight: Extrapolate.CLAMP})

        const rota = interpolate(opX.value, [0, 2], [0, 45], {extrapolateLeft: Extrapolate.CLAMP, extrapolateRight: Extrapolate.CLAMP})
        return {
            // opacity: opX.value
            opacity: opac, 
            transform: [
            // {rotate: '40deg'}, 
            {rotateX: `${rota}deg`},
            // {rotateY: interpolate(soX.value, [0, 4], ['0deg', '80deg'], {extrapolateLeft: Extrapolate.CLAMP, extrapolateRight: Extrapolate.CLAMP})}
        ]
            // transform: [{rotate: rota}]
        }
    })


    const animateIn = () => {

        opX.value = withTiming(2, {duration: 500, easing: Easing.bezier(0.25, 0.1, 0.25, 1),});

        roX.value = withTiming('90deg',{duration: 450, easing: Easing.bezier(0.25, 0.1, 0.25, 1),})

        soX.value = withTiming(4, {duration: 500});

    }

    const animateOut = () => {

        

        opX.value = withTiming(0, {duration: 500, easing: Easing.bezier(0.25, 0.1, 0.25, 1),});

        roX.value = withTiming('0deg',{duration: 450, easing: Easing.bezier(0.25, 0.1, 0.25, 1),})

        soX.value = withTiming(0, {duration: 500});
    }

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      {/* <Text>AnimationScreen</Text> */}

      <Animated.View style={[styles.box, sty]}>
        <Text>Nice Animation</Text>
      </Animated.View>

      <Button title={'animate in'} onPress={animateIn} />
      <Button title={'animate out'} onPress={animateOut} />
    </View>
  );
};

export default AnimationScreen;

const styles = StyleSheet.create({
  box: {height: 100, width: 100, backgroundColor: '#1890ff'},
});
