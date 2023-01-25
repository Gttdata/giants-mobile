import { Modal, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import WebView from 'react-native-webview'
import { deviceHeight, deviceWidth } from '../../constants/Constants'
import FullScreenLoader from '../../components/FullScreenLoader'

const ViewFile = ({onClose, fileUri}) => {

  cosnt [loader, setLoader] = useState(false);

  useEffect(() => {
    setLoader(true);
    console.log('view file loaded');
    let clear = setTimeout(() => {
      setLoader(false);
      console.log('timeout expired');
    }, 1200);

    return () => clearTimeout(clear);
  }, [])

  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");
  console.log("FFFFFFFFFFFFFFFFFFFF");

  return (
    <Modal visible={true} onRequestClose={onClose}>
    { loader ? (<FullScreenLoader/>) :  <View style={{flex:1}}>
        <WebView source={{uri: 'http://giantsdemo.uvtechsoft.com:8928/upload/groupMeeting' + fileUri}} style={{flex:1, width: deviceWidth, height: deviceHeight}} />
      {/* <Text>ViewFile</Text> */}
    </View>}
    </Modal>
  )
}

export default ViewFile

const styles = StyleSheet.create({})