import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {Modal} from 'react-native';
import Lottie from 'lottie-react-native';

const ShareLoader = ({onClose}) => {
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: '#fff',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <Lottie
          source={require('../assets/lottie/98432-loading.json')}
          style={{height: 300, width: 300, alignSelf: 'center'}}
          autoPlay
          loop
        />

        <Text style={{fontFamily: 'Poppins-Regular', color: '#000'}}>
          Preparing to share please wait...
        </Text>
      </View>
    </Modal>
  );
};

export default ShareLoader;

const styles = StyleSheet.create({});
