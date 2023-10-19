import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Image } from 'react-native'
import { NEW_TEXT_DARK_COLOR } from '../../color/Color'
import { BASE_URL } from '../../constants/Constants'

const PersonalView = ({name, profileImage, memberRole}) => <View style={{flexDirection: 'row', alignSelf: 'center',}}>
<Image 
source={ profileImage ? 
    {
        uri: 
        `${BASE_URL}static/profileImage/${profileImage}`
    }
     : 
     require('../../assets/Avataar.jpg')}
style={{height: 60, width: 60, borderRadius: 30}} />
<View style={{marginLeft: 20, marginBottom: 20,}}>
    <Text style={styles.welcome}>Welcome</Text>
    <Text style={styles.name}>{name ? name : ""}</Text>
    <Text style={styles.memberRole}>{memberRole ? memberRole : ""}</Text>
</View>
</View>

export default PersonalView

const styles = StyleSheet.create({
    welcome: {color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 14},
    name: {color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 16},
    memberRole: {color: NEW_TEXT_DARK_COLOR + "90", fontFamily: "Poppins-Medium", fontSize: 12},
})