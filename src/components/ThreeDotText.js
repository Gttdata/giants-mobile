import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const ThreeDotText = ({text, color}) => {
  return (
    <Text style={{fontFamily: 'Poppins-Regular', color : color, textAlignVertical: 'center', paddingHorizontal: 4}}>{text}</Text>
  )
}

export default ThreeDotText

const styles = StyleSheet.create({})