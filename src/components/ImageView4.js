import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import { BASE_URL } from '../constants/Constants';

const {width, height} = Dimensions.get('window');
const deviceWidth = width;
const deviceHeight = height;

console.log('height', deviceHeight);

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
  }else {
    uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
    uri2 = `${BASE_URL}static/postImages/${IMAGE_URL2}`;
    uri3 = `${BASE_URL}static/postImages/${IMAGE_URL3}`;
    uri4 = `${BASE_URL}static/postImages/${IMAGE_URL4}`;
  }
  return (
    <View style={{height: deviceHeight * 0.4, width: '100%',  }}>
      {/* <Image source={require('./Car1.jpg')} style={{height: '100%', width: '100%'}} /> */}

      <View style={{flex: 2, marginBottom:4, }}>
        <Image
          source={{uri: uri1}}
          style={{height: '100%', width: '100%', borderWidth: 0.7, borderColor: '#000', borderRadius: 4}}
        />
      </View>
      <View style={{flexDirection: 'row', flex: 1.3}}>
        <View style={{flex: 1, paddingRight: 4, paddingTop: 4 }}>
          <Image
            source={{uri: uri2}}
            style={{height: '100%', width: '100%',  borderWidth: 0.7, borderColor: '#000', borderRadius: 4}}
          />
        </View>
        <View style={{flex: 1,paddingHorizontal: 4, paddingTop: 4}}>
          <Image
            source={{uri: uri3}}
            style={{height: '100%', width: '100%', borderWidth: 0.7, borderColor: '#000', borderRadius: 4}}
          />
        </View>
        <View style={{flex: 1,paddingLeft: 4, paddingTop: 4}}>
          <Image
            source={{uri: uri4}}
            style={{height: '100%', width: '100%', borderWidth: 0.7, borderColor: '#000', borderRadius: 4}}
          />
        </View>
      </View>
    </View>
  );
};

export default ImageView4;

const styles = StyleSheet.create({});
