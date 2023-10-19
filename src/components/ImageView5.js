import { StyleSheet, View, Image, Dimensions } from 'react-native'
import React from 'react'
import { BASE_URL } from '../constants/Constants';
import FastImage from 'react-native-fast-image'

const {height} = Dimensions.get('window');
const deviceHeight = height;

const ImageView5 = ({from, IMAGE_URL1, IMAGE_URL2, IMAGE_URL3, IMAGE_URL4, IMAGE_URL5}) => {
    let uri1 = ''
    let uri2 = ''
    let uri3 = ''
    let uri4 = ''
    let uri5 = ''
    if(from == 'Events'){
      uri1 = `${BASE_URL}static/groupActivity/${IMAGE_URL1}`;
      uri2 = `${BASE_URL}static/groupActivity/${IMAGE_URL2}`;
      uri3 = `${BASE_URL}static/groupActivity/${IMAGE_URL3}`;
      uri4 = `${BASE_URL}static/groupActivity/${IMAGE_URL4}`;
      uri5 = `${BASE_URL}static/groupActivity/${IMAGE_URL5}`;
    }else if(from == 'Meetings'){
      uri1 = `${BASE_URL}static/groupMeeting/${IMAGE_URL1}`;
      uri2 = `${BASE_URL}static/groupMeeting/${IMAGE_URL2}`;
      uri3 = `${BASE_URL}static/groupMeeting/${IMAGE_URL3}`;
      uri4 = `${BASE_URL}static/groupMeeting/${IMAGE_URL4}`;
      uri5 = `${BASE_URL}static/groupMeeting/${IMAGE_URL5}`;
    }else if(from == 'Projects'){
      uri1 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL1}`;
      uri2 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL2}`;
      uri3 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL3}`;
      uri4 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL4}`;
      uri5 = `${BASE_URL}static/groupProjectPhotos/${IMAGE_URL5}`;
    }else {
      uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
      uri2 = `${BASE_URL}static/postImages/${IMAGE_URL2}`;
      uri3 = `${BASE_URL}static/postImages/${IMAGE_URL3}`;
      uri4 = `${BASE_URL}static/postImages/${IMAGE_URL4}`;
      uri5 = `${BASE_URL}static/postImages/${IMAGE_URL5}`;
    }
  return (
    <View style={styles.container}>
      <View style={styles.topViewContainer}>
        <View style={styles.topViewLeftSty}>
          <View
            style={styles.imgWrapperView}>
            {/* <Image */}
            <FastImage
              // source={{uri: uri1}}
              source={{uri: uri1, priority: FastImage.priority.high,}}
              style={styles.imgSty}
              resizeMode="cover"
            />
          </View>
        </View>
        <View style={styles.topViewRightContainer}>
          <View style={styles.topViewTopSty}>
            <View
              style={styles.imgWrapperView}>
              {/* <Image */}
              <FastImage
                // source={{uri: uri2}}
                source={{uri: uri2, priority: FastImage.priority.high,}}
                style={styles.imgSty}
                resizeMode="cover"
              />
            </View>
          </View>
          <View style={styles.topViewBottomSty}>
          <View
              style={styles.imgWrapperView}>
              {/* <Image */}
              <FastImage
                // source={{uri: uri3}}
                source={{uri: uri3, priority: FastImage.priority.high,}}
                style={styles.imgSty}
                resizeMode="cover"
              />
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomViewContainer}>
        <View style={styles.bottomViewLeftSty}>
        <View
              style={styles.imgWrapperView}>
              {/* <Image */}
              <FastImage
                // source={{uri: uri4}}
                source={{uri: uri4, priority: FastImage.priority.high,}}
                style={styles.imgSty}
                resizeMode="cover"
              />
            </View>
        </View>
        <View style={styles.bottomViewRightSty}>
        <View
              style={styles.imgWrapperView}>
              {/* <Image */}
              <FastImage
                // source={{uri: uri5}}
                source={{uri: uri5, priority: FastImage.priority.high,}}
                style={styles.imgSty}
                resizeMode="cover"
              />
            </View>
        </View>
      </View>
    </View>
  );
}

export default ImageView5

const styles = StyleSheet.create({
  container: {height: deviceHeight * 0.35, width: '100%'},
  imgSty: {
    height: '100%',
    width: '100%',
  },
  imgWrapperView: {
    height: '100%',
    width: '100%',
    borderWidth: 1,
    borderColor: '#000',
  },
  bottomViewRightSty:{flex: 1,  paddingHorizontal:4},
  bottomViewLeftSty: {flex: 1,  paddingHorizontal: 4},
  bottomViewContainer: {flexDirection: 'row', flex: 1},
  topViewBottomSty: {flex: 1,  paddingLeft: 4},
  topViewTopSty: {flex: 1,  paddingLeft: 4, paddingBottom: 4},
  topViewRightContainer: {flex: 1, },
  topViewLeftSty: {flex: 2},
  topViewContainer: {flexDirection: 'row', flex: 2, padding: 4},
})