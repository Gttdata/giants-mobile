import {Dimensions, StyleSheet, Text, View, Image} from 'react-native';
import React from 'react';
import { BASE_URL } from '../../constants/Constants';

const {width, height} = Dimensions.get('window');
const deviceWidth = width;
const deviceHeight = height;

const ImageView1 = ({IMAGE_URL1}) => {
  return (
    <View style={{height: deviceHeight * 0.35, width: '100%', borderWidth: 0.7, borderColor: '#000', borderRadius: 4}}>
          <Image
            source={{uri: `${BASE_URL}static/postImages/${IMAGE_URL1}`}}
            style={{height: '100%', width: '100%', }}
            // resizeMode="stretch"
            resizeMode="contain"
          />
    </View>
  );
};

export default ImageView1;

const styles = StyleSheet.create({});
