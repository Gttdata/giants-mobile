import { Text, ToastAndroid, Alert, BackHandler, Linking, View, Dimensions } from "react-native";
import notifee, { EventType, AndroidStyle } from '@notifee/react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import { BORDER_RADIUS } from "../constants/Constants";
import { NEW_TEXT_BLUE_COLOR } from "../color/Color";

const compare = (apiVer, localVer) => {

  try {
    let aVA = apiVer.split('.');
    let lVA = localVer.split('.');
    
     aVA = aVA.map((item) => {
        item = parseInt(item);
        return item;
    })
    
     lVA = lVA.map((item) => {
        item = parseInt(item);
        return item;
    })
    
    console.log("aVA",aVA);
    console.log("lVA",lVA);

    if(lVA[0] > aVA[0]){
      return true
    }

    if(lVA[0] == aVA[0] && lVA[1] >= aVA[1]){
      return true
    }
    
    let stage1 = false;
    let stage2 = false;
    let stage3 = false;
    
    if(aVA[0] <= lVA[0] ){
         console.log('condi 1')
        stage1 = true;
    }
    if(aVA[1] <= lVA[1]){
         console.log('condi 2')
        stage2 = true;
    }
    if(aVA[2] <= lVA[2]){
        console.log('condi 3')
        stage3 = true;
    }
    
    if(stage1 && stage2 && stage3){
        return true;
    }else {
        return false;
    }
  } catch (error) {
    console.error('compare error',error);
  }

}

export const getImageUrlRoute = (isEventPost, image) => {

  if(isEventPost){
    if(image[0] == "G" && image[1] == "A" ){
      return 'static/groupActivity/'
    }else{
      return 'static/postImages/'
    }

  }else{
    return 'static/postImages/'
  }

}

export function checkUpdate(res, version, goAhead) {
  // console.log('res.data[0].CUR_VERSION <= version',res.data[0].CUR_VERSION,version);
  let packageName = res.data[0].PACKAGE_NAME
    ? res.data[0].PACKAGE_NAME
    : "com.uvtechsoft.giants";
  // if (res.data[0].CUR_VERSION <= version) {
  // if ("1.1.11" <= "1.1.10") {
  if (compare(res.data[0].CUR_VERSION, version)) {
    goAhead();
  // } else if (res.data[0].MIN_VERSION <= version) {
  // } else if ("1.1.10" <= "1.1.10") {
  // } else if ("1.1.14" <= "1.1.13") { false
  // } else if ("1.1.11" <= "1.1.13") { true
  // } else if (compare("1.1.8","1.1.10")) {
  } else if (compare(res.data[0].MIN_VERSION,version)) {
    Alert.alert(
      "Update Available",
      "New version is available please update",
      [
        { text: "Skip", onPress: goAhead },
        {
          text: "Update",
          onPress: () => {
            BackHandler.exitApp();
            Linking.openURL("market://details?id=" + packageName);
          },
        },
      ],
      { cancelable: false }
    );
  } else {
    Alert.alert(
      "Update Available",
      "New version is available please update",
      [
        {
          text: "Update",
          onPress: () => {
            BackHandler.exitApp();
            Linking.openURL("market://details?id=" + packageName);
          },
        },
      ],
      { cancelable: false }
    );
  }
}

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
        color: NEW_TEXT_BLUE_COLOR,
        // color: '#1890FF',
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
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

export const getRole = async () => {
  let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
  if(FEDERATION_ID){
      return `FEDERATION_PRESIDENT`
  }

  let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
  if(UNIT_ID){
      return `UNIT_DIRECTOR`
  }


  let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
  if(GROUP_ID){
      return `GROUP_PRESIDENT`
  }

  // let raw = storagemmkv.getString("memberGet");
  // let parsed = await JSON.parse(raw);

  return `MEMBER`
  
}

export const getCardWidthHeight = () => {

  let width = (Dimensions.get('screen').width) * 0.9;
  let height = (width * 174)/350;
  return {width, height};
}

export const getCardWidthHeight2 = () => {

  let width = (Dimensions.get('screen').width) * 0.9;
  let height = (width * 174)/350;
  return  Math.round(height);
}

export const filterVenueTextViewRenderer = 
  (arr, selectedVenues, setSelectedVenues, _getMeetings, searchText, selectedFed, selectedUnits, selectedGroups, ) => {
    return arr.map((item, index) => {
      return (
        <View
          key={ item?.ID ? `${item.ID}` : `key_${index}`}
          style={{
            flexDirection: 'row',
            backgroundColor: '#FFADD2',
            borderWidth: 1,
            borderColor: '#EB2F96',
            marginHorizontal: 4,
            paddingVertical: 4,
            paddingHorizontal: 7,
            borderRadius: BORDER_RADIUS - 3,
            marginBottom: 4,
          }}>
          <Text
            key={`_${index}`}
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 12,
              color: '#EB2F96',
            }}>
            {item}
          </Text>

          <Entypo
            onPress={() => {
              let updatedList = selectedVenues.filter(elem => elem != item);
              setSelectedVenues(updatedList);
              _getMeetings(
                searchText,
                selectedFed,
                selectedUnits,
                selectedGroups,
                updatedList,
                true,
              );
              // setSearchState({...searchState, searchInput: ''});
            }}
            name="cross"
            size={18}
            style={{paddingLeft: 7}}
            color="#828282"
          />
        </View>
      );
    });
  }
