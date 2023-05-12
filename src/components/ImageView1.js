import {Dimensions, StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import { BASE_URL, BORDER_RADIUS } from '../constants/Constants';
import FastImage from 'react-native-fast-image'

const { height} = Dimensions.get('window');
const deviceHeight = height;

const ImageView1 = ({from, IMAGE_URL1}) => {
  let uri1 = ''
  if(from == 'Events'){
    uri1 = `${BASE_URL}static/groupActivity/${IMAGE_URL1}`;
  }else if(from == 'Meetings'){
    uri1 = `${BASE_URL}static/groupMeeting/${IMAGE_URL1}`;
  }else {
    uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
  }
  return (
    <View style={styles.container}>
          {/* <Image */}
          <FastImage
            // source={{uri: uri1}}
            source={{uri: uri1, priority: FastImage.priority.high,}}
            style={styles.imgSty}
            // resizeMode="stretch"
            // resizeMode="contain"
            resizeMode={FastImage.resizeMode.contain}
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
  },
  imgSty: {height: '100%', width: '100%', }
});
 