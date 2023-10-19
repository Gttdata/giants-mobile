import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SimpleHeader from '../../components/new_components/SimpleHeader';
import UnitWhiteIcon from '../../assets/new_svg/UnitWhiteIcon.svg';

import GroupWhiteIcon from '../../assets/new_svg/GroupWhiteIcon.svg';
import MeetingIcon from '../../assets/new_svg/MeetingIcon.svg';
import EventIcon from '../../assets/new_svg/EventIcon.svg';
import CircularIcon from '../../assets/new_svg/CircularIcon.svg';
import ProjectIcon from '../../assets/new_svg/ProjectIcon.svg';
import CollectedFeesIcon from '../../assets/new_svg/CollectedFeesIcon.svg';
import MyFederationIcon from '../../assets/new_svg/MyFederationIcon.svg';

import MemberIcon from '../../assets/new_svg/MemberIcon.svg';
import BODIcon from '../../assets/new_svg/BODIcon.svg';
import MonthlyReports from '../../assets/new_svg/MonthlyReports.svg';
import { NEW_PRIMARY_COLOR, NEW_TEXT_COLOR } from '../../color/Color';
import { ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { storagemmkv } from '../../constants/Constants';
import { useEffect } from 'react';
import { apiCallPost } from '../../services/Services';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import { StatusBar } from 'react-native';
import FullScreenLoader2 from '../../components/FullScreenLoader2';


const MyUnit = ({navigation}) => {

    const [drawer, setDrawer] = useState(false);
    const [loader, setLoader] = useState(false);
    const [drawerInfo, setDrawerInfo] = useState({NAME: "", MEMBER_ROLE: "",  FEDERATION_NAME: "", UNIT_NAME: "", GROUP_NAME: "", GROUP_ID: 0});
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
      setDrawerDetails();
    },[]);

    const setDrawerDetails = async () => {
      let raw = storagemmkv.getString("memberGet");
      let parsed = await JSON.parse(raw);
      console.log('\n\nparsed',parsed);
      console.log('parsed',parsed);
      setDrawerInfo(parsed);
    }


    const onBodPress = async () => {
        try {
          setLoader(true);
            let body = {
                filter: ` AND FEDERATION_ID=${drawerInfo.FEDERATION_ID} AND UNIT_ID=${drawerInfo.UNIT_ID} AND STATUS=1 `
            }
            let res = await apiCallPost('api/unit/getTilesUnitCount',body);
            if(res.code == 200){
                let item = res.data[0];
                            // console.log('on Press item',item);
            let param = {};
            let tempAr = [];
            if(item.DIRECTOR){
              tempAr.push(item.DIRECTOR);
              param['DIRECTOR'] = item.DIRECTOR;
            }

            if(item.OFFICER1){
              tempAr.push(item.OFFICER1);
              param['OFFICER1'] = item.OFFICER1;
            }

            if(item.OFFICER2){
              tempAr.push(item.OFFICER2);
              param['OFFICER2'] = item.OFFICER2;
            }

            if(item.VP){
              tempAr.push(item.VP);
              param['VP'] = item.VP;
            }
            param['unitBODID'] = tempAr;
            param['UNIT_ID'] = item.ID;
            // param['']

            navigation.navigate('UnitBOD',{param, BOD_ID: tempAr, UNIT_ID: item.ID, header: item.UNIT_NAME });
            }
        } catch (err) {
            console.warn('onBodPress',err);
        } finally {
          setLoader(false);
        }
    }



  const DATA = [{
    lable: "Members", icon: <MemberIcon />, onPress: () => navigation.navigate("CommunityMember", {
      item: { UNIT_ID: drawerInfo.UNIT_ID },
      fromWhichScreen: 'unit',
      headerName: "My Unit Member"
    })
  }, { lable: "BOD", icon: <BODIcon />, onPress: () => { onBodPress() } }, 
  { lable: "Calendar", icon: <EventIcon />, onPress: () => navigation.navigate("UnitCalendar") }, 
  { lable: "Monthly Reports", icon: <MonthlyReports />, onPress: () => navigation.navigate("UnitMonthlyReport") }, 
 ];




    const backHandler = () => {
        navigation.goBack();
    }

    console.log('drawerInfo',drawerInfo);

  return (
    <View style={{flex: 1}}>
        <StatusBar
                backgroundColor={NEW_PRIMARY_COLOR}
            />
    <SimpleHeader label="My Unit" backHandler={backHandler} />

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

          </ScrollView>
        
        <FullScreenLoader2 isVisible={loader} />
    </View>
    </View>
  )
}

export default MyUnit

const styles = StyleSheet.create({})