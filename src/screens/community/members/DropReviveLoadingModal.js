import { StyleSheet, Text, View, Modal, ActivityIndicator } from 'react-native'
import React from 'react'
import { BORDER_RADIUS, PRIMARY_COLOR, PRIMARY_TEXT_COLOR, SECONDARY_COLOR } from '../../../constants/Constants'

const DropReviveLoadingModal = ({onClose, title}) => {
  return (
    <Modal visible={true} onRequestClose={() => {}} transparent>
        <View style={{flex: 1, backgroundColor: '#00000070', justifyContent: 'center', alignItems: 'center'}}>
            <View style={{padding: 24, maxWidth: "70%", backgroundColor: '#fff', borderRadius: BORDER_RADIUS + 8}}>

                <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
                <Text style={styles.text}>{title}</Text>
            </View>
        </View>
    </Modal>
  )
}

export default DropReviveLoadingModal

const styles = StyleSheet.create({
    text: {
        fontFamily: 'Poppins-SemiBold',
        color: PRIMARY_TEXT_COLOR,
        width: '100%',
        // flex: 1,
        // flexDirection: 'row',
    }
})