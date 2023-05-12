import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import { BASE_URL, BORDER_RADIUS } from '../constants/Constants';
import FastImage from 'react-native-fast-image'

const {height} = Dimensions.get('window');
const deviceHeight = height;

console.log('height', deviceHeight);

const ImageView3 = ({from, IMAGE_URL1, IMAGE_URL2, IMAGE_URL3}) => {
  let uri1 = ''
  let uri2 = ''
  let uri3 = ''
  if(from == 'Events'){
    uri1 = `${BASE_URL}static/groupActivity/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/groupActivity/${IMAGE_URL2}`;
    uri3 = `${BASE_URL}static/groupActivity/${IMAGE_URL3}`;
  }else if(from == 'Meetings'){
    uri1 = `${BASE_URL}static/groupMeeting/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/groupMeeting/${IMAGE_URL2}`;
    uri3 = `${BASE_URL}static/groupMeeting/${IMAGE_URL3}`;
  }
  else {
    uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/postImages/${IMAGE_URL2}`;
    uri3 = `${BASE_URL}static/postImages/${IMAGE_URL3}`;
  }
  return (
    <View style={styles.container}>
      <View style={styles.leftViewContainer}>
        {/* <Image */}
        <FastImage
          // source={{uri: uri1}}
          source={{uri: uri1, priority: FastImage.priority.high,}}
          style={styles.imgSty}
        />
      </View>
      <View style={styles.rightViewContainer}>
        <View style={styles.rightViewLSty}>
          {/* <Image */}
          <FastImage
            // source={{uri: uri2}}
            source={{uri: uri2, priority: FastImage.priority.high,}}
            style={styles.imgSty}
          />
        </View>
        <View style={styles.rightViewRSty}>
          {/* <Image */}
          <FastImage
            // source={{uri: uri3}}
            source={{uri: uri3, priority: FastImage.priority.high,}}
            style={styles.imgSty}
          />
        </View>
      </View>
    </View>
  );
};

export default ImageView3;

const styles = StyleSheet.create({
  imgSty: {height: '100%', width: '100%', borderWidth: 0.35, borderColor: '#000', borderRadius: BORDER_RADIUS},
  rightViewContainer: {flexDirection: 'row', flex: 1.3},
  rightViewRSty:{flex: 1,paddingLeft: 4, paddingTop: 4},
  rightViewLSty:{flex: 1, paddingRight: 4, paddingTop: 4 },
  leftViewContainer: {flex: 2, marginBottom:4, },
  container: {height: deviceHeight * 0.35, width: '100%',  }
});
 