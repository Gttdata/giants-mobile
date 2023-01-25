import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import AntDesing from 'react-native-vector-icons/AntDesign';
import { BORDER_RADIUS } from '../constants/Constants';

const SubHeader = ({onPress,title}) => {
  return (
    <View style={{padding: 10}}>
    <View
      style={styles.containerViewStyle}>
      <Text style={{fontFamily: 'Poppins-Medium', fontSize: 16, color: '#2E2E2E'}}>{title}</Text>
      <TouchableOpacity
      onPress={onPress}
      // android_ripple={{color: "#000"}}
      // disabled={true}
        style={styles.createButtonStyle}>
        <AntDesing name="plus" size={20} color="#47A7FF" />
        <Text style={{fontFamily: 'Poppins-Medium', fontSize: 16, color:"#47A7FF", paddingLeft: 10}}>create</Text>
      </TouchableOpacity>
    </View>
  </View>
  )
}

export default SubHeader

const styles = StyleSheet.create({
    createButtonStyle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: "#47A7FF",
        borderRadius: BORDER_RADIUS,
        height: 38,
        paddingHorizontal: 14,
      },
      containerViewStyle: {
        height: 58,
        width: '100%',
        backgroundColor: '#FFF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
        borderRadius: BORDER_RADIUS,
      }
})