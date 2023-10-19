import { StyleSheet, Text, View, Modal } from 'react-native'
import React from 'react'
import { NEW_PRIMARY_COLOR, NEW_TEXT_COLOR } from '../../color/Color'
import { ActivityIndicator } from 'react-native'

const NewLoader = ({isVisible}) => {
  return (
    <Modal visible={isVisible} onRequestClose={() => {}} >
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff'}}>
        <ActivityIndicator size="large" color={NEW_PRIMARY_COLOR} />
      <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: NEW_TEXT_COLOR}}>Getting Data</Text>
    </View>
    </Modal>
  )
}

export default NewLoader

const styles = StyleSheet.create({})