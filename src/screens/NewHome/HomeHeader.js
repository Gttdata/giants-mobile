import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NEW_PRIMARY_COLOR } from '../../color/Color'
import { Image } from 'react-native'
import Entypo from 'react-native-vector-icons/Entypo';
import NotificationsIcon from '../../assets/new_svg/NotificationsIcon.svg';
import { TouchableOpacity } from 'react-native';



const HomeHeader = ({navigation, setDrawer}) => <View style={{height: 52, width: "100%", flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20,
//  backgroundColor: '#FFE8E8',
  justifyContent: 'space-between'}}>
{/* left view */}
<View style={{flexDirection: 'row'}}>
<Entypo
      name="menu"
      color={NEW_PRIMARY_COLOR}
      size={34}
      onPress={() => {
        console.log("Menu");
        setDrawer(prevState => !prevState)}}
    />

<Image
source={require("../../assets/new_images/GiantsHeaderLogo.png")}
style={{height: 32, width: 104, marginLeft: 12}}

/>

</View>
{/* right view */}
<TouchableOpacity onPress={() => navigation.navigate('Notifications')} hitSlop={{bottom: 14, left: 14, right: 14, top: 14}} style={{height: 24, width: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', backgroundColor: NEW_PRIMARY_COLOR}}>
    <NotificationsIcon/>
</TouchableOpacity>
</View>

export default HomeHeader

const styles = StyleSheet.create({})