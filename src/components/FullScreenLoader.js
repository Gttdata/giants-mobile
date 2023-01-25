import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SECONDARY_COLOR } from '../constants/Constants'

const FullScreenLoader = () => {
  return (
    <Modal visible={true} transparent >
    <View style={{flex:1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#33333370'}}>
        <ActivityIndicator color={SECONDARY_COLOR} size="large" />
    </View>
    </Modal>
  )
}

export default FullScreenLoader

const styles = StyleSheet.create({})