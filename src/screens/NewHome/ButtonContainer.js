import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
import { ScrollView } from 'react-native'
import UnitWhiteIcon from '../../assets/new_svg/UnitWhiteIcon.svg';

import GroupWhiteIcon from '../../assets/new_svg/GroupWhiteIcon.svg';
import MeetingIcon from '../../assets/new_svg/MeetingIcon.svg';
import EventIcon from '../../assets/new_svg/EventIcon.svg';
import CircularIcon from '../../assets/new_svg/CircularIcon.svg';
import ProjectIcon from '../../assets/new_svg/ProjectIcon.svg';
import CollectedFeesIcon from '../../assets/new_svg/CollectedFeesIcon.svg';
import MyFederationIcon from '../../assets/new_svg/MyFederationIcon.svg';

import PostIcon from '../../assets/new_svg/PostIcon.svg';
import { NEW_TEXT_COLOR } from '../../color/Color';
import { useState } from 'react';
import { useEffect } from 'react';



const ButtonContainer = ({navigation}) => {

  const [DATA, setDATA] = useState([]);

  // const DATA = [];
  useEffect(() => {
    if(global.memberRole != 'Member'){
      setDATA([{ lable: "Posts", icon: <PostIcon />, onPress: () => navigation.navigate("Posts") }, { lable: "Meetings", icon: <MeetingIcon />, onPress: () => navigation.navigate("Meetings") }, { lable: "Events", icon: <EventIcon />, onPress: () => navigation.navigate("Events") }, { lable: "Circulars", icon: <CircularIcon />, onPress: () => navigation.navigate("Circulars") }, { lable: "Projects", icon: <ProjectIcon />, onPress: () => navigation.navigate("Project") }, { lable: "Collected \n Fee", icon: <CollectedFeesIcon />, onPress: () => navigation.navigate("CollectedFees") }, { lable: "My Federation", icon: <MyFederationIcon />, onPress: () => navigation.navigate("MyFederation") }, { lable: "My Unit", icon: <UnitWhiteIcon width="22" height="22" />, onPress: () => navigation.navigate("MyUnit") }, { lable: "My Group", icon: <GroupWhiteIcon />, onPress: () => navigation.navigate("MyGroup") },])
    }else{
      setDATA([{ lable: "Posts", icon: <PostIcon />, onPress: () => navigation.navigate("Posts") }, { lable: "Meetings", icon: <MeetingIcon />, onPress: () => navigation.navigate("Meetings") }, { lable: "Events", icon: <EventIcon />, onPress: () => navigation.navigate("Events") }, { lable: "Circulars", icon: <CircularIcon />, onPress: () => navigation.navigate("Circulars") }, { lable: "Projects", icon: <ProjectIcon />, onPress: () => navigation.navigate("Project") }, { lable: "My Federation", icon: <MyFederationIcon />, onPress: () => navigation.navigate("MyFederation") }, { lable: "My Unit", icon: <UnitWhiteIcon width="22" height="22" />, onPress: () => navigation.navigate("MyUnit") }, { lable: "My Group", icon: <GroupWhiteIcon />, onPress: () => navigation.navigate("MyGroup") },])
    }
  },[]);
  // [{ lable: "Posts", icon: <PostIcon />, onPress: () => navigation.navigate("Posts") }, { lable: "Meetings", icon: <MeetingIcon />, onPress: () => navigation.navigate("Meetings") }, { lable: "Events", icon: <EventIcon />, onPress: () => navigation.navigate("Events") }, { lable: "Circulars", icon: <CircularIcon />, onPress: () => navigation.navigate("Circulars") }, { lable: "Projects", icon: <ProjectIcon />, onPress: () => navigation.navigate("Project") }, global.memberRole != 'Member' && { lable: "Collected \n Fee", icon: <CollectedFeesIcon />, onPress: () => navigation.navigate("CollectedFees") }, { lable: "My Federation", icon: <MyFederationIcon />, onPress: () => navigation.navigate("MyFederation") }, { lable: "My Unit", icon: <UnitWhiteIcon width="22" height="22" />, onPress: () => navigation.navigate("MyUnit") }, { lable: "My Group", icon: <GroupWhiteIcon />, onPress: () => navigation.navigate("MyGroup") },];

  const DATA2 = [{ lable: "GWF Federation", icon: <MyFederationIcon />, onPress: () => navigation.navigate("GWFFederation") }, { lable: "GWF Unit", icon: <UnitWhiteIcon width="22" height="22" />, onPress: () => navigation.navigate("GWFUnit", null) }, { lable: "GWF Group", icon: <GroupWhiteIcon />, onPress: () => navigation.navigate("GWFGroup", null) }, ];


  return (
    <View style={{flex: 1 ,
        // backgroundColor: '#fff', 
        marginHorizontal: 20}}>
          <ScrollView style={{ flex: 1 }}>


              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>

                  {DATA.map((item, index) => <TouchableOpacity onPress={item.onPress} key={`key_is_${index}`} style={{ width: '25%', alignItems: 'center', paddingTop: 10, paddingBottom: 14 }}>
                      <LinearGradient colors={['#FF4B4B', '#FF7A7A']} style={{ height: 40, width: 40, justifyContent: 'center', alignItems: 'center', borderRadius: 8 }}>
                        {item.icon}
                          {/* <PostIcon /> */}
                      </LinearGradient>
                      <Text style={{ marginBottom: 14, fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_COLOR, textAlign: 'center' }}>{item.lable}</Text>
                  </TouchableOpacity>)}

              </View>

              <Text style={{marginLeft: 20, marginBottom: 20, color: NEW_TEXT_COLOR, fontFamily: "Poppins-Medium", fontSize: 14}}>Giants International</Text>

              <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>

                  {DATA2.map((item, index) => <TouchableOpacity onPress={item.onPress} key={`key_is_${index}`} style={{ width: '25%', alignItems: 'center', paddingTop: 10, paddingBottom: 14 }}>
                      <LinearGradient colors={['#FF4B4B', '#FF7A7A']} style={{ height: 40, width: 40, justifyContent: 'center', alignItems: 'center', borderRadius: 8 }}>
                        {item.icon}
                          {/* <PostIcon /> */}
                      </LinearGradient>
                      <Text style={{ marginBottom: 14, fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_COLOR, textAlign: 'center' }}>{item.lable}</Text>
                  </TouchableOpacity>)}

              </View>
          </ScrollView>
        
    </View>
  )
}

export default ButtonContainer

const styles = StyleSheet.create({})