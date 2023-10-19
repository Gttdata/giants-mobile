import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
// import BackIcon from "../../../assets/new_svg/BackIcon.svg";
import BackIcon from "../../assets/new_svg/BackIcon.svg";
import AntDesign from 'react-native-vector-icons/AntDesign';
import { NEW_TEXT_COLOR } from '../../color/Color';
import Ionicons from 'react-native-vector-icons/Ionicons';

const hitSlopConfig = {top: 10, bottom: 10, left: 10, right: 10}

const Header = ({backHandler, label, searchHandler, filterHandler, hideFilter }) => {
    return (
        <View style={{ height: 52, width: '100%', backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, elevation: 7 }}>
            {/* left side */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {/* <TouchableOpacity onPress={backHandler}>
                <BackIcon />
                </TouchableOpacity> */}
                <TouchableOpacity  hitSlop={hitSlopConfig}  onPress={backHandler}>
                <Ionicons name='chevron-back' size={24} color={NEW_TEXT_COLOR} />
                </TouchableOpacity>
                <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_COLOR, marginLeft: 16 }}>{label}</Text>
            </View>

            {/* right side */}
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <AntDesign
                    onPress={searchHandler}
                    // onPress={() => {
                    //     setSearchVisible(true);
                    // }}
                    name="search1"
                    size={22}
                    style={{ paddingLef: 7 }}
                    color={NEW_TEXT_COLOR}
                />
                {hideFilter ? null : <AntDesign
                    onPress={filterHandler}
                    // onPress={() => {
                    //     setFilterModal(true);
                    //     // toast("Coming Soon");
                    // }}
                    name="filter"
                    size={22}
                    style={{ paddingLeft: 10 }}
                    color={NEW_TEXT_COLOR}
                /> }
            </View>
        </View>
    )
}

export default Header

const styles = StyleSheet.create({})