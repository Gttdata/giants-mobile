import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import { TextInput } from 'react-native'
import BackIcon from "../../assets/new_svg/BackIcon.svg";
import { Pressable } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { NEW_TEXT_COLOR } from '../../color/Color';

const hitSlopConfig = {top: 10, bottom: 10, left: 10, right: 10}

const SearchHeader = ({value , closeSearch, placeholder, onSubmitEditing, onChangeText}) => {
  return (
    <View style={{ height: 52, width: '100%', backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20 }}>

    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity  hitSlop={hitSlopConfig} onPress={() => { closeSearch(); }}>
          <Ionicons name='chevron-back' size={24} color={NEW_TEXT_COLOR} />
        </TouchableOpacity>

      <TextInput
        placeholder={ placeholder ? placeholder : "Search"}
        autoFocus
        value={value? value : ""}
        placeholderTextColor="#AAAAAA"
        onSubmitEditing={onSubmitEditing ? onSubmitEditing : null}
        onChangeText={onChangeText ? onChangeText : null}
        style={{
          flex: 1,
          backgroundColor: '#fff',
          fontFamily: 'Poppins-Regular',
          color: '#000',
          fontSize: 12,
          marginLeft: 16,

        }}
      />

    </View>
  </View>
  )
}

export default SearchHeader

const styles = StyleSheet.create({})