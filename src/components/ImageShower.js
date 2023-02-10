import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useState} from 'react';
import {Modal} from 'react-native';
import {FlatList} from 'react-native';
import {Image} from 'react-native';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
} from '../constants/Constants';
import {useCallback} from 'react';
import ImageView from 'react-native-image-viewing';

const ImageShower = ({data, onClose}) => {
  console.log('\n\n\n\n ImageShower ImageShower data', data);
  const [imageView, setImageView] = useState({});

  const ItemSeparatorComponent = useCallback(() => {
    return (
      <View style={{height: 90, width: '100%', backgroundColor: '#fff'}} />
    );
  }, []);

  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#fff'}}>
        <FlatList
          data={data}
          contentContainerStyle={{padding: 10}}
          ItemSeparatorComponent={ItemSeparatorComponent}
          renderItem={({item, index}) => (
            <View style={{flex: 1}}>
              <View style={{margin: 10, alignSelf: 'center'}}>
                <TouchableOpacity
                  onPress={() => {
                    let temp = [{uri: item.uri}];
                    setImageView({visible: true, data: temp});
                  }}>
                  <Image
                    source={{uri: item.uri}}
                    style={{
                      height: deviceHeight * 0.4,
                      width: deviceWidth * 0.9,
                      borderColor: '#A9A9A9',
                      borderWidth: 0.7,
                      borderTopLeftRadius: BORDER_RADIUS,
                      borderTopRightRadius: BORDER_RADIUS,
                    }}
                  />
                </TouchableOpacity>
                <Text
                  style={{
                    fontFamily: 'Poppins-Regular',
                    fontSize: 11,
                    padding: 10,
                    borderColor: '#A9A9A9',
                    // borderWidth: 0.7,
                    borderBottomWidth: 0.7,
                    borderRightWidth: 0.7,
                    borderLeftWidth: 0.7,
                    borderBottomColor: '#A9A9A9',
                    borderRightColor: '#A9A9A9',
                    borderLeftColor: '#A9A9A9',
                    borderBottomRightRadius: BORDER_RADIUS,
                    borderBottomLeftRadius: BORDER_RADIUS,
                  }}>
                  {item.descrip}
                </Text>
              </View>
            </View>
          )}
        />

        {imageView.visible && (
          <View style={{flex: 1, width: '100%', height: '100%'}}>
            <ImageView
              images={imageView.data}
              imageIndex={0}
              visible={true}
              presentationStyle="overFullScreen"
              backgroundColor="#fff"
              onRequestClose={() => {
                // setImageData([]);
                setImageView({visible: false, data: []});
              }}
            />
          </View>
        )}
      </View>
    </Modal>
  );
};

export default ImageShower;

const styles = StyleSheet.create({});
