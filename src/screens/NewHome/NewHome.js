import { StyleSheet, View, ImageBackground, ScrollView, RefreshControl } from 'react-native'
import React, { useState, useEffect } from 'react'
import HorizontalScrollComp from './HorizontalScrollComp';
import PersonalView from './PersonalView';
import CommunityContainer from './CommunityContainer';
import HomeHeader from './HomeHeader';
import ButtonContainer from './ButtonContainer';
import Drawer from '../../components/Drawer';
import { storagemmkv } from '../../constants/Constants';
import DeviceInfo from 'react-native-device-info';
import { apiCallPost } from '../../services/Services';
import ChangePassword from '../change_password/ChangePassword';





const NewHome = ({navigation}) => {
    const [drawer, setDrawer] = useState(false);
    const [changePassModal, setChangePassModal] = useState(false);
    
    const [drawerInfo, setDrawerInfo] = useState({NAME: "", MEMBER_ROLE: "",  FEDERATION_NAME: "", UNIT_NAME: "", GROUP_NAME: "", APP_VERSION: "", PROFILE_IMAGE: null});

    const [loader, setLoader] = React.useState(false);
    const [data, setData] = React.useState([]);
    const [dotSize, setDotSize] = React.useState([]);

    useEffect(() => {
      setDrawerDetails();
    },[]);

    const setDrawerDetails = async () => {
      let raw = storagemmkv.getString("memberGet");
      let parsed = await JSON.parse(raw);
      // console.log('\n\nparsed',parsed);
      // console.log('parsed',parsed); 
      // setDrawerInfo(parsed);
      let appVersion = await DeviceInfo.getVersion();
      console.log('appVersion',appVersion);
      setDrawerInfo({...parsed, APP_VERSION: appVersion});
    }


  const getBirth= async () => {
    try {
        setLoader(true);
        let res = await apiCallPost('api/employee/getTodaysBirthdayAnniversary');
        
        let birthArr = [];
        let anniArr = [];
        console.log('birth day res',res);
        if(res.code == 200){
            res.data.forEach(element => {
                if(element.TYPE == "A"){
                    anniArr.push(element);
                }else if(element.TYPE == "B"){
                    birthArr.push(element);
                }
            });
        }

        let userID = storagemmkv.getNumber('userID');
        body={
            MEMBER_ID: userID ? userID : 0
        }
        let res2 = await apiCallPost('api/group/getUpcomingMeeting', body);
        
        // console.log('up meet day body',body);
        console.log('up meet day res',res2);
        if(res2.code == 200){
        }

        let arr = [];



        if(res.code == 200 && birthArr.length >= 1){
            arr.push(birthArr[0]);
        }

        if(res.code == 200 && anniArr.length >= 1){
            arr.push(anniArr[0]);
        }

        if(res2.code == 200 && res2.eventData.length >= 1){
            arr.push(res2.eventData[0]);
        }

        if(res2.code == 200 && res2.meetingData.length >= 1){
            arr.push(res2.meetingData[0]);
        }

        console.log('aaaarrrrr',arr);
        if(arr.length >= 1){
            setData([...arr, {name: "More"}]);
        }
        setData([...arr, {name: "More"}]);
        setDotSize(arr);

    } catch (err) {
        console.warn('getBirth err',err);
    } finally{
        setLoader(false);
    }
  }

  return (
    <ImageBackground source={require('../../assets/new_images/HomeBG.png')} style={styles.imageBackgroundStyle}>

      {drawer && (
        <Drawer
          navigation={navigation}
          onClose={() => setDrawer(false)}
          drawerInfo={drawerInfo}
          setChangePassModal={setChangePassModal}
        />
      )}

        {/* Header */}
        <HomeHeader navigation={navigation} setDrawer={setDrawer}/>
      <View>
        <ScrollView
        refreshControl={
        <RefreshControl refreshing={loader} onRefresh={getBirth} />
        }
        >
        {/* Community Container */}
        <CommunityContainer drawerInfo={drawerInfo} />

        {/* PersonInfo View */}
        <PersonalView name={drawerInfo.NAME} profileImage={drawerInfo.PROFILE_IMAGE} memberRole={drawerInfo.MEMBER_ROLE} />

        {/* Event Horizontal ScrollView */}
        <HorizontalScrollComp navigation={navigation} dataFromHome={data} dotSizeFromHome={dotSize} />
        </ScrollView>
        </View>
        {/* Main Buttons */}
        <ButtonContainer navigation={navigation} />
        
        {changePassModal && <ChangePassword setModalVisible={setChangePassModal} />}

    </ImageBackground>
  )
}

export default NewHome

const styles = StyleSheet.create({
  imageBackgroundStyle: {flex: 1}
});
