import {Dimensions, StyleSheet, Text, View, Image} from 'react-native';
import React,{ useState,useEffect } from 'react';
import { BASE_URL, BORDER_RADIUS } from '../constants/Constants';
import FastImage from 'react-native-fast-image'
import { getImageUrlRoute } from '../global/GlobalFunctions';


const { height} = Dimensions.get('window');
const deviceHeight = height;

const ImageView1 = ({from, IMAGE_URL1, IS_EVENT_POST}) => {
  const [uri1, setUri1] = useState("");
  // let uri1 = ''
  useEffect(() => {
    if(from == 'Events'){
      setUri1(`${BASE_URL}static/groupActivity/${IMAGE_URL1}`);
    }else if(from == 'Meetings'){
      setUri1(`${BASE_URL}static/groupMeeting/${IMAGE_URL1}`);
    }
    else if(from == 'Projects'){
      setUri1(`${BASE_URL}static/groupProjectPhotos/${IMAGE_URL1}`,)
    }
    else {
      if(IS_EVENT_POST == 1){
        let imageRoute1 = getImageUrlRoute(IS_EVENT_POST, IMAGE_URL1);
        setUri1(BASE_URL + imageRoute1 + IMAGE_URL1)
      }else {
        setUri1(`${BASE_URL}static/postImages/${IMAGE_URL1}`)
      }

      // IS_EVENT_POST == 1 ? setUri1(`${BASE_URL}static/groupActivity/${IMAGE_URL1}`) : setUri1(`${BASE_URL}static/postImages/${IMAGE_URL1}`);

      // uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
    }
  },[]);


  return (
    <View style={styles.container}>
          {/* <Image */}
          <FastImage
            // source={{uri: uri1}}
            source={{uri: uri1, priority: FastImage.priority.high,}}
            style={styles.imgSty}
            // resizeMode="stretch"
            // resizeMode="contain"
            // resizeMode={FastImage.resizeMode.contain}
            resizeMode="cover"
          />
    </View>
  );
};

export default ImageView1;

const styles = StyleSheet.create({
  container: {
    height: deviceHeight * 0.35,
    width: '100%',
    borderWidth: 0.7,
    borderColor: '#000',
    borderRadius: BORDER_RADIUS,
    overflow: 'hidden'
  },
  imgSty: {height: '100%', width: '100%', }
});
 