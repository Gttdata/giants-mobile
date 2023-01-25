import { Text, ToastAndroid } from "react-native";

export const toast = (message) => {
    ToastAndroid.showWithGravityAndOffset(
        message,
        ToastAndroid.LONG,
        ToastAndroid.BOTTOM,
        25,
        50
      );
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