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
import Ionicons from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';

const HEADER = ({label, backHandler, onSearchPress}) => {
  return(
    <View style={{ height: 52, width: '100%', backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center',  paddingHorizontal: 20, elevation: 7, zIndex: 4, justifyContent: 'space-between' }}>
    {/* left side */}
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity onPress={backHandler}>
        <Ionicons name='chevron-back' size={24} color={NEW_TEXT_COLOR} />
        </TouchableOpacity>
        <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_COLOR, marginLeft: 16 }}>{label}</Text>
    </View>

    {/* right side */}
    <View>
    <AntDesign
                  onPress={onSearchPress}
                  name="search1"
                  size={22}
                  style={{ paddingLef: 7 }}
                  color={NEW_TEXT_COLOR}
              />
    </View>

</View>
  )
}

const HEADER_WITH_SEARCH_TEXTINPUT = ({onSubmitEditing, onChangeText, search, onSearchCancel}) => {
  return (
<View style={{ height: 52, width: '100%', backgroundColor: '#fff', flexDirection: 'row', alignItems: 'center',  paddingHorizontal: 20, elevation: 7, zIndex: 4, justifyContent: 'space-between' }}>
      {/* left side */}
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity onPress={onSearchCancel}>
          <Ionicons name='chevron-back' size={24} color={NEW_TEXT_COLOR} />
          </TouchableOpacity>

          <TextInput
          style={{flex: 1 , backgroundColor: '#fff', color: NEW_TEXT_COLOR}}
          autoFocus={true}
          placeholder='Enter Member Name'
          placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
          value={search.text}
          onSubmitEditing={onSubmitEditing}
          onChangeText={onChangeText}
          />
      </View>

  </View>
  )
}


const MyGroup = ({navigation}) => {

    const [drawer, setDrawer] = useState(false);
    const [loader, setLoader] = useState(false);

    const [search, setSearch] = useState({isVisible: false, text: ""});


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
            let res = await apiCallPost('api/group/getTilesGroupData',body);
            if(res.code == 200){
                let item = res.data[0];
                console.log('pressed');
                // navigation.navigate('Community_BOD_Groups', {
                //   ID: item.ID,
                // });

                console.log('on Press item', item);
                let param = {};
                let tempAr = [];
                if (item.DIRECTOR1) {
                  tempAr.push(item.DIRECTOR1);
                  param['DIRECTOR1'] = item.DIRECTOR1;
                }

                if (item.DIRECTOR2) {
                  tempAr.push(item.DIRECTOR2);
                  param['DIRECTOR2'] = item.DIRECTOR2;
                }

                if (item.DIRECTOR3) {
                  tempAr.push(item.DIRECTOR3);
                  param['DIRECTOR3'] = item.DIRECTOR3;
                }

                if (item.DIRECTOR4) {
                  tempAr.push(item.DIRECTOR4);
                  param['DIRECTOR4'] = item.DIRECTOR4;
                }
                if (item.DIRECTOR5) {
                  tempAr.push(item.DIRECTOR5);
                  param['DIRECTOR5'] = item.DIRECTOR5;
                }
                if (item.PRESIDENT) {
                  tempAr.push(item.PRESIDENT);
                  param['PRESIDENT'] = item.PRESIDENT;
                }
                if (item.TREASURER) {
                  tempAr.push(item.TREASURER);
                  param['TREASURER'] = item.TREASURER;
                }
                if (item.VPE) {
                  tempAr.push(item.VPE);
                  param['VPE'] = item.VPE;
                }
                if (item.GROUP_IPP) {
                  tempAr.push(item.GROUP_IPP);
                  param['IPP'] = item.GROUP_IPP;
                }
                // if (item.IPP) {
                //   tempAr.push(item.IPP);
                //   param['IPP'] = item.IPP;
                // }
                if (item.VPI) {
                  tempAr.push(item.VPI);
                  param['VPI'] = item.VPI;
                }
                if (item.SECRETORY) {
                  tempAr.push(item.SECRETORY);
                  param['SECRETORY'] = item.SECRETORY;
                }

                param['groupBODID'] = tempAr;
                param['GROUP_ID'] = item.ID;
                param['UNIT_ID'] = item.UNIT_ID;
                // param['']  
                navigation.navigate('GroupBOD', {
                  param,
                  ARRAY_OF_BOD_IDS: tempAr,
                  GROUP_ID: item.ID,
                  UNIT_ID: item.UNIT_ID,
                  GROUP_NAME: item.NAME,
                  FEDERATION_ID: item.FEDERATION_ID,
                });
                // navigation.navigate("");
            }
        } catch (err) {
            console.warn('onBodPress',err);
        } finally {
          setLoader(false);
        }
    }



  const DATA = [{
    lable: "Members", icon: <MemberIcon />, onPress: () => navigation.navigate("CommunityMember", {
      item: { GROUP_ID: drawerInfo.GROUP_ID } ,
      fromWhichScreen: 'group',
      headerName: "My Group Member"
    })
  }, { lable: "BOD", icon: <BODIcon />, onPress: () => { onBodPress() } }, 
  { lable: "Calendar", icon: <EventIcon />, onPress: () => navigation.navigate("GroupCalendar") }, 
  { lable: "Monthly Reports", icon: <MonthlyReports />, onPress: () => navigation.navigate("MonthlyReport") }, 
  { lable: "Award Bidding", icon: <EvilIcons name='trophy' size={34} color='#fff' />, onPress: () => {} },];




    const backHandler = () => {
        navigation.goBack();
    }

    const onSearchPress = ()=> {
      // setSearch({...search, isVisible: true});
      setSearch(prevState => {
        return (
          {...prevState, isVisible: !prevState.isVisible}
        )
      })
    }
  
    const onSearchCancel = () => {
      setSearch({isVisible: false, text: ""});
      getData({pageIndex: 1})
    }
  
  
  const onSubmitEditing = () => {
    getData({pageIndex: 1, searchText: search.text});
  }
  
  const onChangeText = e => {
    setSearch(prevState => {
      return ({...prevState, text: e});
    })
  }

    console.log('drawerInfo',drawerInfo);

  return (
    <View style={{flex: 1}}>
    
    <StatusBar
      backgroundColor={NEW_PRIMARY_COLOR}
      />

{ search.isVisible ?  
        <HEADER_WITH_SEARCH_TEXTINPUT onChangeText={onChangeText} onSubmitEditing={onSubmitEditing} onSearchCancel={onSearchCancel} search={search} />
        : <HEADER label="GWF Groups" backHandler={backHandler} onSearchPress={onSearchPress}  />}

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

export default MyGroup

const styles = StyleSheet.create({})