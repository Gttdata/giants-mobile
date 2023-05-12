import {Dimensions, StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import { BASE_URL, BORDER_RADIUS } from '../constants/Constants';
import FastImage from 'react-native-fast-image'

const {height} = Dimensions.get('window');
const deviceHeight = height;

const ImageView2 = ({from , IMAGE_URL1, IMAGE_URL2}) => {
  let uri1 = ''
  let uri2 = ''
  if(from == 'Events'){
    uri1 = `${BASE_URL}static/groupActivity/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/groupActivity/${IMAGE_URL2}`;
  }else if(from == 'Meetings'){
    uri1 = `${BASE_URL}static/groupMeeting/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/groupMeeting/${IMAGE_URL2}`;
  }else {
    uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/postImages/${IMAGE_URL2}`;
  }
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <View style={styles.viewLeftSty}>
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
        <View style={styles.viewRightSty}>
          {/* <Image */}
          <FastImage
            // source={{uri: uri2}}
            source={{uri: uri2, priority: FastImage.priority.high,}}
            style={styles.imgSty}
            // resizeMode="stretch"
            // resizeMode="contain"
            resizeMode={FastImage.resizeMode.contain}
          />
        </View>
      </View>
    </View>
  );
};

export default ImageView2;

const styles = StyleSheet.create({
  container: {height: deviceHeight * 0.35, width: '100%'},
  subContainer: {flexDirection: 'row', flex: 1, },
  imgSty: {height: '100%', width: '100%' },
  viewLeftSty: {flex: 1, marginRight:4, borderWidth: 1, borderColor: '#000', borderRadius: BORDER_RADIUS},
  viewRightSty: {flex: 1, marginLeft: 4, borderWidth: 1, borderColor: '#000',
borderRadius: BORDER_RADIUS
}
});
 