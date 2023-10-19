import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
// import BackIcon from "../../../assets/new_svg/BackIcon.svg";
import BackIcon from "../../assets/new_svg/BackIcon.svg";
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { NEW_TEXT_COLOR } from '../../color/Color';

const hitSlopConfig = {top: 10, bottom: 10, left: 10, right: 10}

const SimpleHeader = ({backHandler, label, }) => {
    return (
        <View style={{ height: 52, width: '100%', backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center',  paddingHorizontal: 20, elevation: 7, zIndex: 4 }}>
            {/* left side */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <TouchableOpacity hitSlop={hitSlopConfig} onPress={backHandler}>
                <Ionicons name='chevron-back' size={24} color={NEW_TEXT_COLOR} />
                </TouchableOpacity>
                <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_COLOR, marginLeft: 16 }}>{label}</Text>
            </View>

        </View>
    )
}

export default SimpleHeader

const styles = StyleSheet.create({})