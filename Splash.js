import {Alert, BackHandler, StyleSheet, Text, View, Animated, Easing, ActivityIndicator} from 'react-native';
import React from 'react';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useDispatch} from 'react-redux';
import {login} from './src/redux/features/loginStateSlice';
import {useEffect} from 'react';
import {useIsFocused} from '@react-navigation/native';
import {useRef} from 'react';
import {PRIMARY_TEXT_COLOR, SECONDARY_COLOR, deviceHeight} from './src/constants/Constants';

const FULL_HEIGHT = deviceHeight;
const HALF_HEIGHT = deviceHeight * 0.5;

const Splash = ({ ver, verCheckLoader, setVerCheckLoader}) => {
  const a = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(500)).current; // Initial value for opacity: 0
  const imageAnim = useRef(new Animated.Value(0)).current; // Initial value for opacity: 0
  // const titleTextAnim = useRef(new Animated.Value(deviceHeight)).current  // Initial value for opacity: 0

  const animateMe = toValue =>
    Animated.timing(a, {
      toValue,
      duration: 1400,
      easing: Easing.ease,
      useNativeDriver: true,
    });

  useEffect(() => {
    animateMe(1).start();
  }, []);

  return (
    <View
      style={styles.container}>
      <Animated.View style={{transform: [{scale: a.interpolate({inputRange: [0,1], outputRange: [0,1]})}]}}>
        <Animated.Image
          style={{height: 200, width: 200}}
          source={require('./src/assets/LOGO.jpg')}
        />
      </Animated.View>

      <Animated.View
        style={{
          padding: 20,
          transform: [{scale: a.interpolate({inputRange: [0,1], outputRange: [0, 1]})}],
        }}>
        <Text style={styles.mainTextStyle}>{"Giants\n Welfare Foundation"}</Text>
      </Animated.View>

      {/* <Animated.View style={{transform:[{translateY: titleTextAnim}]}} >
      <Animated.Text style={{fontFamily: 'Poppins-Bold', fontSize: 16,}}>Giants Welfare Foundation</Animated.Text>
      </Animated.View> */}
      <View style={{position: 'absolute', bottom: 40}}> 
      <ActivityIndicator size="small" color={SECONDARY_COLOR} />
      <Text style={styles.versionTextStyle} >{ver}</Text>
      </View>
    </View>
  );
};

export default Splash;

const styles = StyleSheet.create({
  versionTextStyle: {
    fontFamily: 'Poppins-Regular',
    color: PRIMARY_TEXT_COLOR,
    fontSize: 10,
  },
  mainTextStyle: {
    fontFamily: 'Poppins-Bold',
    fontSize: 26,
    textAlign: 'center',
    color: '#FF0000',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
