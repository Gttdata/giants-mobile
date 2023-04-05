import { Text, Animated, ToastAndroid } from "react-native";
import notifee, { EventType, AndroidStyle } from '@notifee/react-native';
import moment from 'moment';

export const toast = (message) => {
    ToastAndroid.showWithGravityAndOffset(
        message,
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50
      );
}

export const renderPostHashText = (text, getPosts, selectedHashtags, setSelectedHashtags, searchState, selectedGroups, selectedUnits, selectedFed, selectedPostCreatedBy) => {
  let str = text;
  if (str == null) return null;
  if (str.trim() == '') return null;

  if (str[0] == ',') {
    str = str.slice(1);
  }
  return str.split(',').map((item, index) => (
    <Text
      onPress={() => {
        try {
          console.log('selectedHashtags',selectedHashtags);
          let newArr = [...selectedHashtags, item];
          setSelectedHashtags(newArr);
          getPosts(searchState, selectedFed, selectedUnits, selectedGroups, selectedPostCreatedBy, newArr, true);
        } catch (error) {
          console.error('renderText error',error);
        }
 
      }}
      key={`_dskj${index}`}
      style={{
        color: '#1890FF',
        fontFamily: 'Poppins-Regular',
        fontSize: 10,
        marginRight: 5,
      }}>
      #{item}
    </Text>
  ));
};


export const renderText = (text) => {
  let str = text;
  if(str == null) return null;
  if(str.trim() == '') return null;

  if(str[0] == ','){
    str = str.slice(1,);
  }
  return (
    str.split(',').map((item,index) => <Text key={`_dskj${index}`} style={{color: '#1890FF', fontFamily: 'Poppins-Regular', fontSize: 10, marginRight: 5}}>#{item}</Text>)
  )
}

export const renderHashTags = (text) => {
  let str = text;
  if(str == null) return null;
  if(str.trim() == '') return null;

  if(str[0] == ','){
    str = str.slice(1,);
  }


  let hashAr = str.split(',');
  let hash = "";
  for(let i = 0; i<hashAr.length; i++){
    hash = hash +  "#" + hashAr[i];
  }
  console.log("hash",hash);
  return hash;
  return (
    str.split(',').map((item,index) => <Text key={`_dskj${index}`} style={{color: '#1890FF', fontFamily: 'Poppins-Regular', fontSize: 10, marginRight: 5}}>#{item}</Text>)
  )
}

export const textNotification = async (remoteMessage) => {
  // Request permissions (required for iOS)
  // await notifee.requestPermission()

  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'default ' + Date.now(),
    name: 'Default Channel',
  });

  // Display a notification
  await notifee.displayNotification({
    title: remoteMessage.data.title + '' ,
    body:  "",
    //  + moment(new Date()).format('h:mm A') + "",
    android: {
      channelId,
      style: { type: AndroidStyle.BIGTEXT, text: remoteMessage.data.body },
      showTimestamp: true,
      largeIcon: require('../assets/GiantsLogo.jpg'),
      // smallIcon: 'name-of-a-small-icon', // optional, defaults to 'ic_launcher'.
      // pressAction is needed if you want the notification to open the app when pressed
      pressAction: {
        id: 'default',
      },
    },
  });
}

export const imageNotification = async (remoteMessage) => {
// Request permissions (required for iOS)
// await notifee.requestPermission()

console.log('\n\n\n\n\nin imageNotification',remoteMessage.data.data1);
console.log('in imageNotification data2',remoteMessage.data.data2);

// Create a channel (required for Android)
const channelId = await notifee.createChannel({
id: 'default ' + Date.now(),
name: 'Default Channel',
});


// Display a notification
await notifee.displayNotification({
title: remoteMessage.data.title + '' ,
body: remoteMessage.data.body + " ",
//  + moment(new Date()).format('h:mm A') + "", data1
android: {
  channelId,
  style: {
    type: AndroidStyle.BIGPICTURE,
    picture: remoteMessage.data.data1,
  },
  showTimestamp: true,
  largeIcon: require('../assets/GiantsLogo.jpg'),
  // smallIcon: 'name-of-a-small-icon', // optional, defaults to 'ic_launcher'.
  // pressAction is needed if you want the notification to open the app when pressed
  pressAction: {
    id: 'default',
  },
},
});
}