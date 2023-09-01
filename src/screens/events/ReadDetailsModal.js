import { Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { PRIMARY_TEXT_COLOR, SECONDARY_TEXT_COLOR } from '../../constants/Constants'
import AntDesign from 'react-native-vector-icons/AntDesign';
import { MathJaxSvg } from 'react-native-mathjax-html-to-svg';

const ReadDetailsModal = ({onClose, data}) => {
  return (
    <Modal visible={true} onRequestClose={onClose} transparent >
        <View style={{flex: 1, backgroundColor: '#00000070', justifyContent: 'center', alignItems:'center'}}>
            <View style={{width: '80%', maxHeight: '75%', minHeight: '25%', backgroundColor: '#fff', padding: 14, borderRadius: 8}}>
                {/* Header */}
                <View style={{borderBottomColor: SECONDARY_TEXT_COLOR, borderBottomWidth: 1, paddingBottom: 6, flexDirection: 'row', justifyContent: 'space-between'}}>
                    <Text style={{fontFamily: 'Poppins-SemiBold', color: PRIMARY_TEXT_COLOR}}>Event Details</Text>
                    <AntDesign onPress={onClose} name='close' size={20} color={PRIMARY_TEXT_COLOR} />
                </View>

                {/* Body */}
                  <MathJaxSvg fontSize={14} color="#828282" fontCache={true}>
                      {`<div>${data}</div>`}
                  </MathJaxSvg>
            {/* <Text style={{fontFamily: 'Poppins-Regular', color: SECONDARY_TEXT_COLOR}}>{data}</Text> */}

            </View>
        </View>
    </Modal>
    
  )
}

export default ReadDetailsModal


const styles = StyleSheet.create({})