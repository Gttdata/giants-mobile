import { Text, Animated, ToastAndroid } from "react-native";

export const toast = (message) => {
    ToastAndroid.showWithGravityAndOffset(
        message,
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50
      );
}

export const shakeAnimation = (value, callback) => {
  Animated.sequence([
    Animated.timing(value,{
      duration: 300,
      toValue: 2.5,
      useNativeDriver: true
    }),
    Animated.timing(value,{
      duration: 300,
      toValue: 1,
      useNativeDriver: true
    }),
  ]).start();
}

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