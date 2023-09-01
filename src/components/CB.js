import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { SECONDARY_COLOR } from '../constants/Constants';
import { ActivityIndicator } from 'react-native';

const CB = ({onPress, title = "press", border = false}) => {
    console.log('title',title);
    const [loader ,setLoader] = useState(false);

    const localPress = () => {
        try {
            setLoader(true);
            onPress();
        } catch (error) {
            console.error(`error on ${title} button press`)
        } finally{
            setLoader(false);
        }
    }

  return (
    <TouchableOpacity
      onPress={localPress}
      style={border ? {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 30,
        height: 48,
        borderWidth: 1,
        borderColor: SECONDARY_COLOR,
        marginHorizontal: 4
      } :{
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
        borderRadius: 30,
        backgroundColor: SECONDARY_COLOR,
        height: 48,
        marginHorizontal: 4
      }}>
      <Text
        style={ border ? {
            fontFamily: 'Poppins-Regular', fontSize: 14, color: SECONDARY_COLOR
        } : {fontFamily: 'Poppins-Regular', fontSize: 14, color: '#fff'}}>
        {title}
      </Text>
      {loader && <ActivityIndicator size='small' color={border ? SECONDARY_COLOR : '#FFF'} />}
    </TouchableOpacity>
  );
};

export default CB;

const styles = StyleSheet.create({});