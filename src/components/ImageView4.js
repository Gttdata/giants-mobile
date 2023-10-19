import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import { BASE_URL } from '../constants/Constants';
import FastImage from 'react-native-fast-image'

const {height} = Dimensions.get('window');
const deviceHeight = height;

const ImageView4 = ({from, IMAGE_URL1, IMAGE_URL2, IMAGE_URL3, IMAGE_URL4}) => {
  let uri1 = ''
  let uri2 = ''
  let uri3 = ''
  let uri4 = ''
  if(from == 'Events'){
    uri1 = `${BASE_URL}static/groupActivity/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/groupActivity/${IMAGE_URL2}`;
    uri3 = `${BASE_URL}static/groupActivity/${IMAGE_URL3}`;
    uri4 = `${BASE_URL}static/groupActivity/${IMAGE_URL4}`;
  }else if(from == 'Meetings'){
    uri1 = `${BASE_URL}static/groupMeeting/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/groupMeeting/${IMAGE_URL2}`;
    uri3 = `${BASE_URL}static/groupMeeting/${IMAGE_URL3}`;
    uri4 = `${BASE_URL}static/groupMeeting/${IMAGE_URL4}`;
  }else if(from == 'Projects'){
    uri1 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL2}`;
    uri3 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL3}`;
    uri4 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL4}`;
  }
  else {
    uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/postImages/${IMAGE_URL2}`;
    uri3 = `${BASE_URL}static/postImages/${IMAGE_URL3}`;
    uri4 = `${BASE_URL}static/postImages/${IMAGE_URL4}`;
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
        <View style={styles.rightViewLeftSty}>
          {/* <Image */}
          <FastImage
            // source={{uri: uri2}}
            source={{uri: uri2, priority: FastImage.priority.high,}}
            style={styles.imgSty}
          />
        </View>
        <View style={styles.rightViewMiddleSty}>
          {/* <Image */}
          <FastImage
            // source={{uri: uri3}}
            source={{uri: uri3, priority: FastImage.priority.high,}}
            style={styles.imgSty}
          />
        </View>
        <View style={styles.rightViewRightSty}>
          {/* <Image */}
          <FastImage
            // source={{uri: uri4}}
            source={{uri: uri4, priority: FastImage.priority.high,}}
            style={styles.imgSty}
          />
        </View>
      </View>
    </View>
  );
};

export default ImageView4;

const styles = StyleSheet.create({
  container: {height: deviceHeight * 0.35, width: '100%',  },
  imgSty: {height: '100%', width: '100%', borderWidth: 0.7, borderColor: '#000', borderRadius: 4},
  rightViewMiddleSty: {flex: 1,paddingHorizontal: 4, paddingTop: 4},
  rightViewRightSty: {flex: 1,paddingLeft: 4, paddingTop: 4},
  rightViewLeftSty: {flex: 1, paddingRight: 4, paddingTop: 4 },
  rightViewContainer: {flexDirection: 'row', flex: 1.3},
  leftViewContainer: {flex: 2, marginBottom:4, }
});
