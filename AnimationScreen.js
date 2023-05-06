import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Animated, {
  Easing,
  Extrapolate,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {Button} from 'react-native-elements';
import notifee from '@notifee/react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import {toast} from './src/global/GlobalFunctions';
// import { MMKV } from 'react-native-mmkv';
import {useState} from 'react';
import {storagemmkv} from './src/constants/Constants';
import ImageView5 from './src/components/ImageView5';
import DeviceInfo from 'react-native-device-info';
// import { storagemmkv } from '.';
// import { MMKV } from 'react-native-mmkv';

const AnimationScreen = ({navigation}) => {
  // const storage = new MMKV()
  const [state, setState] = useState(null);

  const opX = useSharedValue(0);

  const roX = useSharedValue('0deg');

  const soX = useSharedValue(0);

  const scX = useSharedValue(5);

  const trX = useSharedValue(400);

  const sty = useAnimatedStyle(() => {
    // const opac = interpolate(opX.value, [0, 2], [0.2, 1], {
    //   extrapolateLeft: Extrapolate.CLAMP,
    //   extrapolateRight: Extrapolate.CLAMP,
    // });

    // const rota = interpolate(opX.value, [0, 2], [0, 45], {
    //   extrapolateLeft: Extrapolate.CLAMP,
    //   extrapolateRight: Extrapolate.CLAMP,
    // });
    return {
      
      transform: [
        {scale: scX.value},
        // {rotate: '40deg'},
        // {rotateX: `${rota}deg`},
        // {rotateY: interpolate(soX.value, [0, 4], ['0deg', '80deg'], {extrapolateLeft: Extrapolate.CLAMP, extrapolateRight: Extrapolate.CLAMP})}
      ],
      // transform: [{rotate: rota}]
    };
  });

  const sty2 = useAnimatedStyle(() => {

    return ({
      transform: [{translateX: trX.value}]
    })
  })

  const animateIn = () => {
    scX.value = withTiming(1, {
      duration: 2000,
      // easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    }, 
    () => { 
      trX.value = withTiming(0, {duration: 400, easing: Easing.bezier(0.25, 0.1, 0.25, 1),})
    }
    );
  };

  const animateOut = () => {
    scX.value = withTiming(5, {
      duration: 2000,
      // easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    }, 
    () => { 
      trX.value = withTiming(400, {duration: 400, easing: Easing.bezier(0.25, 0.1, 0.25, 1),})
    });
  };

  return (
    <View style={{flex: 1}}>
      <ImageView5/>

      <Button 
      title="Test" 
      onPress={async() => {
        let version = await DeviceInfo.getVersion();
        console.log('version check:::::',version);
      }} 
      />
    </View>
  );
};

export default AnimationScreen;

const styles = StyleSheet.create({
  box: {height: 140, width: 140, backgroundColor: '#1890ff'},
});

const Practive1 = () => {

   const [state, setState] = useState(null);

  const opX = useSharedValue(0);

  const roX = useSharedValue('0deg');

  const soX = useSharedValue(0);

  const sty = useAnimatedStyle(() => {
    const opac = interpolate(opX.value, [0, 2], [0.2, 1], {
      extrapolateLeft: Extrapolate.CLAMP,
      extrapolateRight: Extrapolate.CLAMP,
    });

    const rota = interpolate(opX.value, [0, 2], [0, 45], {
      extrapolateLeft: Extrapolate.CLAMP,
      extrapolateRight: Extrapolate.CLAMP,
    });
    return {
      // opacity: opX.value
      opacity: opac,
      transform: [
        // {rotate: '40deg'},
        {rotateX: `${rota}deg`},
        // {rotateY: interpolate(soX.value, [0, 4], ['0deg', '80deg'], {extrapolateLeft: Extrapolate.CLAMP, extrapolateRight: Extrapolate.CLAMP})}
      ],
      // transform: [{rotate: rota}]
    };
  });

  const animateIn = () => {
    opX.value = withTiming(2, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    roX.value = withTiming('90deg', {
      duration: 450,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    soX.value = withTiming(4, {duration: 500});
  };

  const animateOut = () => {
    opX.value = withTiming(0, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    roX.value = withTiming('0deg', {
      duration: 450,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });

    soX.value = withTiming(0, {duration: 500});
  };

  async function onDisplayNotification() {
    // Request permissions (required for iOS)
    await notifee.requestPermission();

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
    });

    // Display a notification
    await notifee.displayNotification({
      title: 'Notification Title',
      body: 'Main body content of the notification',
      android: {
        channelId,
        showTimestamp: true,
        largeIcon: require('./src/assets/GiantsLogo.jpg'),
        // smallIcon: 'name-of-a-small-icon', // optional, defaults to 'ic_launcher'. GiantsLogo.jpg
        // pressAction is needed if you want the notification to open the app when pressed
        pressAction: {
          id: 'default',
        },
      },
    });
  }

  const check = () => {
    console.log('check', storagemmkv);
    storagemmkv.set('user.name', 'Marc');
    storagemmkv.set('user.age', 20);
    storagemmkv.set('is-mmkv-fast-asf', true);
  };

  const setAll = () => {
    // MMKV.set('user.name', 'Marc')
    // MMKV.set('user.age', 20)
    // MMKV.set('is-mmkv-fast-asf', true)
    storagemmkv.set('user.name', 'Marc');
    storagemmkv.set('user.age', 20);
    storagemmkv.set('is-mmkv-fast-asf', true);
  };

  const getALl = () => {
    //       const username = MMKV.getString('user.name') // 'Marc'
    // const age = MMKV.getNumber('user.age') // 20
    // const isMmkvFastAsf = MMKV.getBoolean('is-mmkv-fast-asf') // true
    const username = storagemmkv.getString('user.name'); // 'Marc'
    const age = storagemmkv.getNumber('user.age'); // 20
    const isMmkvFastAsf = storagemmkv.getBoolean('is-mmkv-fast-asf'); // true

    setState(username);
  };
   return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    {/* <Text>AnimationScreen</Text> */}

    <Text>{state}</Text>

    <Text
      onPress={() => {
        Clipboard.setString('My App');
        toast('copied to clipboard');
      }}>
      My World
    </Text>

    <Animated.View style={[styles.box, sty]}>
      <Text>{state}</Text>
      <Text>Nice Animation</Text>
    </Animated.View>

    <Button title={'animate in'} onPress={getALl} />
    <Button title={'animate out'} onPress={check} />
    <Button title={'Notification out'} onPress={onDisplayNotification} />
  </View>
   )
}
