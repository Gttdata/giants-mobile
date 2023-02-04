import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { SECONDARY_COLOR } from '../constants/Constants';
import { TouchableOpacity } from 'react-native';

const PlusBtn = ({onPress}) => {
  return (
    <TouchableOpacity
    onPress={onPress? onPress : null}
          style={styles.viewStyle}>
          <MaterialIcons name="add" size={45} color="#fff" />
        </TouchableOpacity>
  )
}

export default PlusBtn

const styles = StyleSheet.create({
    viewStyle: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        justifyContent: 'center',
        alignItems: 'center',
        height: 60,
        width: 60,
        borderRadius: 30,
        backgroundColor: SECONDARY_COLOR,
        elevation: 10,
        // shadowColor: '#52006A',
        // shadowColor: '#03fc49'
        // shadowColor: '#000',
        shadowColor: '#FF7A7A'
      }
})