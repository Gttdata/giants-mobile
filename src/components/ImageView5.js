import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { BASE_URL, windowHeight } from '../constants/Constants';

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
    }else {
      uri1 = `${BASE_URL}static/postImages/${IMAGE_URL1}`;
      uri2 = `${BASE_URL}static/postImages/${IMAGE_URL2}`;
      uri3 = `${BASE_URL}static/postImages/${IMAGE_URL3}`;
      uri4 = `${BASE_URL}static/postImages/${IMAGE_URL4}`;
      uri5 = `${BASE_URL}static/postImages/${IMAGE_URL5}`;
    }
  return (
    <View style={{height: windowHeight * 0.5, width: '100%'}}>
      <View style={{flexDirection: 'row', flex: 2, padding: 4}}>
        <View style={{flex: 2}}>
          <View
            style={{
              height: '100%',
              width: '100%',
              borderWidth: 1,
              borderColor: '#000',
            }}>
            <Image
              source={{uri: uri1}}
              style={{
                height: '100%',
                width: '100%',
                //
              }}
              resizeMode="contain"
            />
          </View>
        </View>
        <View style={{flex: 1, }}>
          <View style={{flex: 1,  paddingLeft: 4, paddingBottom: 4}}>
            <View
              style={{
                height: '100%',
                width: '100%',
                borderWidth: 1,
                borderColor: '#000',
              }}>
              <Image
                source={{uri: uri2}}
                style={{
                  height: '100%',
                  width: '100%',
                  //
                }}
                resizeMode="contain"
              />
            </View>
          </View>
          <View style={{flex: 1,  paddingLeft: 4}}>
          <View
              style={{
                height: '100%',
                width: '100%',
                borderWidth: 1,
                borderColor: '#000',
              }}>
              <Image
                source={{uri: uri3}}
                style={{
                  height: '100%',
                  width: '100%',
                  //
                }}
                resizeMode="contain"
              />
            </View>
          </View>
        </View>
      </View>

      <View style={{flexDirection: 'row', flex: 1}}>
        <View style={{flex: 1,  paddingHorizontal: 4}}>
        <View
              style={{
                height: '100%',
                width: '100%',
                borderWidth: 1,
                borderColor: '#000',
              }}>
              <Image
                source={{uri: uri4}}
                style={{
                  height: '100%',
                  width: '100%',
                  //
                }}
                resizeMode="contain"
              />
            </View>
        </View>
        <View style={{flex: 1,  paddingHorizontal:4}}>
        <View
              style={{
                height: '100%',
                width: '100%',
                borderWidth: 1,
                borderColor: '#000',
              }}>
              <Image
                source={{uri: uri5}}
                style={{
                  height: '100%',
                  width: '100%',
                  //
                }}
                resizeMode="contain"
              />
            </View>
        </View>
      </View>
    </View>
  );
}

export default ImageView5

const styles = StyleSheet.create({})