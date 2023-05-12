import { StyleSheet, Text, View, } from 'react-native'
import React from 'react'
import { WebView } from 'react-native-webview';

const Helper = ({desc}) => {
  return (
    <View style={{width: '100%', height: 140, backgroundColor: 'red', padding: 20}}>
        {/* <WebView source={{html : `<div> Hiiiiii </div>`}}/> */}
        <WebView source={{html : `<div> ${desc} </div>`}}/>
    </View> 
  )
}

export default Helper

const styles = StyleSheet.create({})