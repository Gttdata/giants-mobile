import { StyleSheet, Text, View, Modal } from 'react-native'
import React from 'react'
import WebView from 'react-native-webview';
import { BASE_URL } from '../../constants/Constants';

const WebViewForReports = ({onClose}) => {
    console.log(`${BASE_URL}report/member-report`);
  return (
    <Modal visible={true} onRequestClose={onClose}>
    <View style={{flex: 1}}>
      <Text>WebViewForReports</Text>
      <WebView
      source={{
        uri: `https://giantsdemo.uvtechsoft.com/report/member-report?APPLICATION_KEY=EdodCfyQwy11XCDd&APIKEY=pkrLPJOEb8jm1s8BugCa7B5DVaslvTUM&deviceId=${global.deviceId}&supportKey=${global.support_key}&token=${global.token}&GROUP_ID=42&sortKey=id&sortValue=desc`
      }}
      />
    </View>
    </Modal>
  )
}

export default WebViewForReports

const styles = StyleSheet.create({})