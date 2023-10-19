import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SECONDARY_COLOR } from '../constants/Constants'
import { NEW_TEXT_COLOR } from '../color/Color'

const FullScreenLoader2 = ({isVisible = false}) => {
  return (
    <Modal visible={isVisible} transparent >
    <View style={{flex:1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#33333370'}}>
      <View style={{padding:14, backgroundColor: '#fff', borderRadius: 8}}>
        <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: NEW_TEXT_COLOR, letterSpacing: 0.7}} >Getting Data</Text>
        </View>
    </View>
    </Modal>
  )
}

export default FullScreenLoader2

const styles = StyleSheet.create({})