import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Modal } from 'react-native'

const ShareLoader = () => {
  return (
    <Modal visible={true} onRequestClose={() => {}} >
    <View style={{flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center'}}>
      <Text style={{fontFamily: 'Poppins-Regular', color: '#000'}}>Preparing to share please wait...</Text>
    </View>
    </Modal>
  )
}

export default ShareLoader

const styles = StyleSheet.create({})