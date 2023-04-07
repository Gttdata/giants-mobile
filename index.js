/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import messaging from '@react-native-firebase/messaging';
// import notifee, { EventType } from '@notifee/react-native';
// import { store } from './app/store'

import {Provider} from 'react-redux';
import {store} from './src/redux/store';
import {
  imageNotification,
  textNotification,
} from './src/global/GlobalFunctions';
import notifee, {EventType} from '@notifee/react-native';
import {EventRegister} from 'react-native-event-listeners';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NavigationService from './src/utils/NavigationService';

import { MMKV } from 'react-native-mmkv'

export const storagemmkv = new MMKV();

notifee.onBackgroundEvent(async ({type, detail}) => {
  console.log('back list', detail);
  console.log('back list', type);
  if (type === EventType.PRESS) {
    // await updateChat(detail.notification.data.chatId, detail.input);
    // await notifee.cancelNotification(detail.notification.id);  detail.notification.id
    console.log('background user pressed notifcation pressed');
    console.log('background notifcation pressed', detail);
    // EventRegister.emit('myCustomEvent');

    // setTimeout(() => {
    //   console.log('NavigationService methods fired');
    //   NavigationService.navigate('Notifications');
    //   console.log('NavigationService methods fired');
    // }, 1200);

    // let previousCount = await AsyncStorage.getItem('unreadNotiCount', e => {
    //   console.log(' getItem unreadNotiCount callback', e);
    // });
    // let num = 0;
    // if (previousCount) {
    //   num = parseInt(previousCount);
    //   num = num + 1;
    // } else {
    //   console.log('previousCount', previousCount);
    // }

    // await AsyncStorage.setItem('unreadNotiCount', num + '', e => {
    //   console.log('setItem in index.js unreadNotiCount callback', e);
    // });

    // await AsyncStorage.setItem('fromNoti', 'yes');

    // console.log('badge count',num);
    // EventRegister.emit('myCustomEvent', num);
    // EventRegister.emit('myCustomEventM5', num);
  }
});

// Register background handler 
messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!', remoteMessage);

    // let isFor = await AsyncStorage.getItem('isForeground');
    // if(isFor){
    //   console.log('isForeground check');
    //   await AsyncStorage.removeItem('isForeground');
    //   return
    // }

    // console.log('isForeground checkv 2'); 

    //   let previousCount = await AsyncStorage.getItem('unreadNotiCount', e => {
    //   console.log(' getItem unreadNotiCount callback', e);
    // });
    // let num = 0;
    // if (previousCount) {
    //   num = parseInt(previousCount);
    //   num = num + 1;
    // } else {
    //   console.log('previousCount', previousCount);
    // }

    // await AsyncStorage.setItem('unreadNotiCount', num + '', e => {
    //   console.log('setItem in index.js unreadNotiCount callback', e);
    // });

    // await AsyncStorage.setItem('fromNoti', 'yes');

    // console.log('badge count',num);
    // EventRegister.emit('myCustomEventM5', num);

  if (remoteMessage.data.data2 == 'T') {
    await textNotification(remoteMessage);

  } else if (remoteMessage.data.data2 == 'I') {
    await imageNotification(remoteMessage);
  }
});

const reduxProvider = () => {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
};
// AppRegistry.registerComponent(appName, () => App);

AppRegistry.registerComponent(appName, () => reduxProvider);
