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
import FullScreenLoader2 from '../../components/FullScreenLoader2';
import { StatusBar } from 'react-native';


const MyFederation = ({navigation}) => {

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
                filter: ` AND FEDERATION_ID=${drawerInfo.FEDERATION_ID} AND GROUP_ID=${drawerInfo.GROUP_ID} AND STATUS=1 `
            }
            let res = await apiCallPost('api/federation/getTilesFederationCount',body);
            if(res.code == 200){
                let item = res.data[0];
                console.log('pressed');
                // navigation.navigate('Community_BOD_Groups', {
                //   ID: item.ID,
                // });
  
                console.log('on Press item',item);
                let param = {};
                let tempAr = [];
                if(item.CENTRAL_COMMITTEE1){
                  tempAr.push(item.CENTRAL_COMMITTEE1);
                  param['CENTRAL_COMMITTEE1'] = item.CENTRAL_COMMITTEE1;
                }
    
                if(item.CENTRAL_COMMITTEE2){
                  tempAr.push(item.CENTRAL_COMMITTEE2);
                  param['CENTRAL_COMMITTEE2'] = item.CENTRAL_COMMITTEE2;
                }
    
                if(item.CENTRAL_COMMITTEE3){
                  tempAr.push(item.CENTRAL_COMMITTEE3);
                  param['CENTRAL_COMMITTEE3'] = item.CENTRAL_COMMITTEE3;
                }
    
                if(item.SPECIAL_COMMITTEE1){
                  tempAr.push(item.SPECIAL_COMMITTEE1);
                  param['SPECIAL_COMMITTEE1'] = item.SPECIAL_COMMITTEE1;
                }
                if(item.SPECIAL_COMMITTEE2){
                  tempAr.push(item.SPECIAL_COMMITTEE2);
                  param['SPECIAL_COMMITTEE2'] = item.SPECIAL_COMMITTEE2;
                }
                if(item.SPECIAL_COMMITTEE3){
                  tempAr.push(item.SPECIAL_COMMITTEE3);
                  param['SPECIAL_COMMITTEE3'] = item.SPECIAL_COMMITTEE3;
                }
                if(item.PRESIDENT){
                  tempAr.push(item.PRESIDENT);
                  param['PRESIDENT'] = item.PRESIDENT;
                }
                if(item.IPP){
                  tempAr.push(item.IPP);
                  param['IPP'] = item.IPP;
                }
                if(item.VP1){
                  tempAr.push(item.VP1);
                  param['VP1'] = item.VP1;
                }
                if(item.VP2){
                  tempAr.push(item.VP2);
                  param['VP2'] = item.VP2;
                }
                if(item.VP3){
                  tempAr.push(item.VP3);
                  param['VP3'] = item.VP3;
                }
                if(item.SECRETORY){
                  tempAr.push(item.SECRETORY);
                  param['SECRETORY'] = item.SECRETORY;
                }
                if(item.CO_SECRETORY){
                  tempAr.push(item.CO_SECRETORY);
                  param['CO_SECRETORY'] = item.CO_SECRETORY;
                }
                if(item.TREASURER){
                  tempAr.push(item.TREASURER);
                  param['TREASURER'] = item.TREASURER;
                }
                if(item.PRO1){
                  tempAr.push(item.PRO1);
                  param['PRO1'] = item.PRO1;
                }
                if(item.PRO2){
                  tempAr.push(item.PRO2);
                  param['PRO2'] = item.PRO2;
                }
                if(item.CO_ORDINATOR){
                  tempAr.push(item.CO_ORDINATOR);
                  param['CO_ORDINATOR'] = item.CO_ORDINATOR;
                }
                if(item.SPECIAL_OFFICER1){
                  tempAr.push(item.SPECIAL_OFFICER1);
                  param['SPECIAL_OFFICER1'] = item.SPECIAL_OFFICER1;
                }
                if(item.SPECIAL_OFFICER2){
                  tempAr.push(item.SPECIAL_OFFICER2);
                  param['SPECIAL_OFFICER2'] = item.SPECIAL_OFFICER2;
                }
                if(item.SPECIAL_OFFICER3){
                  tempAr.push(item.SPECIAL_OFFICER3);
                  param['SPECIAL_OFFICER3'] = item.SPECIAL_OFFICER3;
                }
                if(item.SPECIAL_OFFICER4){
                  tempAr.push(item.SPECIAL_OFFICER4);
                  param['SPECIAL_OFFICER4'] = item.SPECIAL_OFFICER4;
                }
                if(item.FEDERATION_OFFICER1){
                  tempAr.push(item.FEDERATION_OFFICER1);
                  param['FEDERATION_OFFICER1'] = item.FEDERATION_OFFICER1;
                }
                if(item.FEDERATION_OFFICER2){
                  tempAr.push(item.FEDERATION_OFFICER2);
                  param['FEDERATION_OFFICER2'] = item.FEDERATION_OFFICER2;
                }
                if(item.FEDERATION_OFFICER3){
                  tempAr.push(item.FEDERATION_OFFICER3);
                  param['FEDERATION_OFFICER3'] = item.FEDERATION_OFFICER3;
                }
                if(item.FEDERATION_OFFICER4){
                  tempAr.push(item.FEDERATION_OFFICER4);
                  param['FEDERATION_OFFICER4'] = item.FEDERATION_OFFICER4;
                }
                if(item.FEDERATION_OFFICER5){
                  tempAr.push(item.FEDERATION_OFFICER5);
                  param['FEDERATION_OFFICER5'] = item.FEDERATION_OFFICER5;
                }
                if(item.FEDERATION_OFFICER6){
                  tempAr.push(item.FEDERATION_OFFICER6);
                  param['FEDERATION_OFFICER6'] = item.FEDERATION_OFFICER6;
                }
                if(item.FEDERATION_OFFICER7){
                  tempAr.push(item.FEDERATION_OFFICER7);
                  param['FEDERATION_OFFICER7'] = item.FEDERATION_OFFICER7;
                }
                if(item.FEDERATION_OFFICER8){
                  tempAr.push(item.FEDERATION_OFFICER8);
                  param['FEDERATION_OFFICER8'] = item.FEDERATION_OFFICER8;
                }
                if(item.FEDERATION_OFFICER9){
                  tempAr.push(item.FEDERATION_OFFICER9);
                  param['FEDERATION_OFFICER9'] = item.FEDERATION_OFFICER9;
                }
                if(item.FEDERATION_OFFICER10){
                  tempAr.push(item.FEDERATION_OFFICER10);
                  param['FEDERATION_OFFICER10'] = item.FEDERATION_OFFICER10;
                }
  
                if(item.FEDERATION_OFFICER11){
                  tempAr.push(item.FEDERATION_OFFICER11);
                  param['FEDERATION_OFFICER11'] = item.FEDERATION_OFFICER11;
                }
                if(item.FEDERATION_OFFICER12){
                  tempAr.push(item.FEDERATION_OFFICER12);
                  param['FEDERATION_OFFICER12'] = item.FEDERATION_OFFICER12;
                }
                if(item.FEDERATION_OFFICER13){
                  tempAr.push(item.FEDERATION_OFFICER13);
                  param['FEDERATION_OFFICER13'] = item.FEDERATION_OFFICER13;
                }
                if(item.FEDERATION_OFFICER14){
                  tempAr.push(item.FEDERATION_OFFICER14);
                  param['FEDERATION_OFFICER14'] = item.FEDERATION_OFFICER14;
                }
                if(item.FEDERATION_OFFICER15){
                  tempAr.push(item.FEDERATION_OFFICER15);
                  param['FEDERATION_OFFICER15'] = item.FEDERATION_OFFICER15;
                }
                param['federationBODID'] = tempAr;
                param['FEDERATION_ID'] = item.ID;
                // param['']
                navigation.navigate('FedCouncilList',{param, ARRAY_OF_BOD_IDS: tempAr, FEDERATION_ID: item.ID });
                // navigation.navigate("");
            }
        } catch (err) {
            console.warn('onBodPress',err);
        } finally {
          setLoader(false);
        }
    }



  const DATA = [{
    lable: "Members", icon: <MemberIcon />, onPress: () => navigation.navigate('CommunityMember', {
        item: {FEDERATION_ID : drawerInfo.FEDERATION_ID},
        fromWhichScreen: 'federation',
        headerName: "My Federation Member"
      })
  }, { lable: "BOD", icon: <BODIcon />, onPress: () => { onBodPress() } }, 
  { lable: "Calendar", icon: <EventIcon />, onPress: () => navigation.navigate("FederationCalendar") }, 
  { lable: "Monthly Reports", icon: <MonthlyReports />, onPress: () => navigation.navigate("FederationMonthlyReport") }, 
  { lable: "Award Bidding", icon: <EvilIcons name='trophy' size={34} color='#fff' />, onPress: () => {} },];




    const backHandler = () => {
        navigation.goBack();
    }

    console.log('drawerInfo',drawerInfo);

  return (
    <View style={{flex: 1}}>
    <SimpleHeader label="My Federation" backHandler={backHandler} />
    <StatusBar
      backgroundColor={NEW_PRIMARY_COLOR}
      />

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

export default MyFederation

const styles = StyleSheet.create({})