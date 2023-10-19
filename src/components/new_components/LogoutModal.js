import { StyleSheet, Text, View, Modal } from 'react-native'
import React from 'react'
import { ActivityIndicator } from 'react-native'
import { NEW_PRIMARY_COLOR, NEW_TEXT_DARK_COLOR } from '../../color/Color'

const LogoutModal = ({isVisible = false}) => {
  return (
    <Modal visible={isVisible} onRequestClose={() => {}} transparent >
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000090'}}>

        <View style={{flexDirection: 'row', paddingHorizontal: 40, paddingVertical:18, borderRadius: 16, backgroundColor: '#fff', alignItems: 'center' }}>
        <ActivityIndicator size='large' color={NEW_PRIMARY_COLOR} />
        <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16, letterSpacing: 0.5, color: NEW_TEXT_DARK_COLOR, marginLeft: 20}}>
            Logging Out
        </Text>
        </View>
    </View>
    </Modal>
  )
}

export default LogoutModal

const styles = StyleSheet.create({})