import {Dimensions, StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import { BASE_URL } from '../constants/Constants';

const {width, height} = Dimensions.get('window');
const deviceWidth = width;
const deviceHeight = height;

const ImageView2 = ({from , IMAGE_URL1, IMAGE_URL2}) => {
  let uri1 = ''
  let uri2 = ''
  if(from == 'Events'){
    uri1 = `${BASE_URL}static/groupActivity/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/groupActivity/${IMAGE_URL2}`;
  }else {
    uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/postImages/${IMAGE_URL2}`;
  }
  return (
    <View style={{height: deviceHeight * 0.3, width: '100%'}}>
      <View style={{flexDirection: 'row', flex: 1, }}>
        <View style={{flex: 1, paddingRight:4 }}>
          <Image
            source={{uri: uri1}}
            style={{height: '100%', width: '100%', borderWidth: 1, borderColor: '#000', borderRadius: 4}}
            resizeMode="stretch"
          />
        </View>
        <View style={{flex: 1, paddingLeft: 4 }}>
          <Image
            source={{uri: uri2}}
            style={{height: '100%', width: '100%', borderWidth: 1, borderColor: '#000', borderRadius: 4}}
            resizeMode="stretch"
          />
        </View>
      </View>
    </View>
  );
};

export default ImageView2;

const styles = StyleSheet.create({});
