import { StyleSheet, Text, View, WebView } from 'react-native'
import React from 'react'

const ShowFile = ({onClose, path}) => {
  return (
    <View style={{flex: 1,}}>
        <WebView
  source={{ uri: "file://"+ path}}
  style={{ flex: 1 }}
  originWhitelist={["*"]}
/>
      <Text>ShowFile</Text>
    </View>
  )
}

export default ShowFile

const styles = StyleSheet.create({})