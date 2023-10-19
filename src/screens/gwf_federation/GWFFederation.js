import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SimpleHeader from '../../components/new_components/SimpleHeader'
import { NEW_BACKGROUND_COLOR, NEW_PRIMARY_COLOR, NEW_SECONDARY_COLOR, NEW_TEXT_DARK_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color'
import GWFSmallRedUser from '../../assets/new_svg/GWFSmallRedUser.svg';
import PostIcon from '../../assets/new_svg/PostIcon.svg';
import { Image } from 'react-native';
import { TouchableOpacity } from 'react-native';
import Feather from "react-native-vector-icons/Feather";
import { useState } from 'react';
import { apiCallPost } from '../../services/Services';
import { useEffect } from 'react';
import { FlatList } from 'react-native';
import { StatusBar } from 'react-native';
import FullScreenLoader2 from '../../components/FullScreenLoader2';

const ItemSeparatorComponent = () => <View style={{height:10, backgroundColor: NEW_BACKGROUND_COLOR}}/>

const GWFFederation = ({navigation}) => {

    const [data, setData] = useState([]);
    const [loader ,setLoader] = useState(false);

    useEffect(() => {getData()},[]);

    const getData = async () => {
        try {
            body = {
                filter: "",
                // pageIndex: 1,
                // pageSize: 10,
                sortKey: "FEDERATION_ID",
                sortValue: "desc",
            }

            let res = await apiCallPost('api/federation/getTilesFederationCount',body);
            if(res.code== 200){
                setData(res.data);
            }
        } catch (err) {
            console.warn('getData err',err);
        }
    }
    const backHandler = () => {
        navigation.goBack();
    }

    // console.log('data',data);

    const onBodPress = async (it) => {
        try {
            setLoader(true);
            console.log('ite',it);
            let body = {
                filter: ` AND FEDERATION_ID=${it.FEDERATION_ID} AND STATUS=1 `
            }
            let res = await apiCallPost('api/federation/getTilesFederationCount',body);
            console.log('body',body)
            console.log('res',res);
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
        } finally{
            setLoader(false);
        }
    }

  return (
    <View style={{flex: 1}}>
        <StatusBar
      backgroundColor={NEW_PRIMARY_COLOR}
      />
        <SimpleHeader label="GWF Federations" backHandler={backHandler}  />
        <FullScreenLoader2 isVisible={loader} />
        <View style={{flex: 1, padding: 10, backgroundColor: NEW_BACKGROUND_COLOR}}>

            {/* Card Design */}


<FlatList
data={data}
ItemSeparatorComponent={<ItemSeparatorComponent/>}
renderItem={({item, index}) => {
    return (
        <View style={{padding: 10, backgroundColor: '#fff', borderRadius: 8}}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontFamily: "Poppins-Medium", fontSize: 14, color: NEW_TEXT_DARK_COLOR, flex: 3.2 }}>{item.NAME}</Text>

            <TouchableOpacity onPress={() => {onBodPress(item)}} style={{ flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'flex-end'}}>
                <GWFSmallRedUser />
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 10, color: NEW_SECONDARY_COLOR, marginLeft: 4 }}>Council List</Text>
            </TouchableOpacity>
        </View>


        {/* Middle Part */}
        <View style={{flexDirection: 'row', justifyContent: 'space-around', marginTop: 10, marginBottom: 12}}>

            <View style={{ alignItems: 'center' }}>
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, }}>{item.POST_COUNT ? item.POST_COUNT : 0}</Text>
                <Image source={require('../../assets/new_images/PostGreyIcon.png')} style={{ height: 18, width: 18 }} resizeMode='contain' />
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 4 }}>Posts</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, }}>{item.MEETING_COUNT ? item.MEETING_COUNT : 0}</Text>
                <Image source={require('../../assets/new_images/CalendarIconImg.png')} style={{ height: 18, width: 18 }} resizeMode='contain' />
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 4 }}>Meetings</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, }}>{item.EVENT_COUNT ? item.EVENT_COUNT : 0}</Text>
                <Image source={require('../../assets/new_images/EventIconImg.png')} style={{ height: 18, width: 18 }} resizeMode='contain'/>
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 4 }}>Events</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, }}>{item.CIRCULAR_COUNT ? item.CIRCULAR_COUNT : 0}</Text>
                <Image source={require('../../assets/new_images/CircularIconImg.png')} style={{ height: 18, width: 18 }} resizeMode='contain'/>
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 4 }}>Circulars</Text>
            </View>

            <View style={{ alignItems: 'center' }}>
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, }}>{item.PROJECT_COUNT ? item.PROJECT_COUNT : 0}</Text>
                <Image source={require('../../assets/new_images/ProjectIconImg.png')} style={{ height: 18, width: 18 }} resizeMode='contain'/>
                <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 4 }}>Projects</Text>
            </View>

        </View>


        {/* Bottom Part */}
        <View style={{flexDirection: 'row'}}>


            <View style={{ flex: 1,flexDirection: 'row',  }}>
                <TouchableOpacity 
                onPress={() => {navigation.navigate("GWFUnit", {FEDERATION_ID: item.FEDERATION_ID})}}
                style={{flex: 1, flexDirection: 'row', justifyContent: 'center',alignItems: 'center', borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, borderRadius: 8, backgroundColor: "#FFECEC", paddingVertical: 5 }}>
                    <Image source={require('../../assets/new_images/UnitRedIconImg.png')} style={{ height: 18, width: 18, marginRight: 14 }} resizeMode='contain' />
                    <View>
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_PRIMARY_COLOR, marginLeft: 4 }}>{item.UNIT_COUNT ? item.UNIT_COUNT : 0}</Text>
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_PRIMARY_COLOR, marginLeft: 4 }}>Units</Text>
                    </View>
                </TouchableOpacity>
            </View>


            <View style={{flex: 1, flexDirection: 'row', paddingHorizontal: 10 }}>
                <TouchableOpacity 
                onPress={() => {navigation.navigate("GWFGroup", {FEDERATION_ID: item.FEDERATION_ID})}}
                style={{ flex: 1,flexDirection: 'row',justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, borderRadius: 8, backgroundColor: "#FFECEC", paddingVertical: 5 }}>
                    <Image source={require('../../assets/new_images/GroupIconImg.png')} style={{ height: 18, width: 26, marginRight: 14 }} resizeMode='contain' />
                    <View>
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_PRIMARY_COLOR, marginLeft: 4 }}>{item.GROUP_COUNT ? item.GROUP_COUNT : 0}</Text>
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_PRIMARY_COLOR, marginLeft: 4 }}>Groups</Text>
                    </View>
                </TouchableOpacity>
            </View>



            <View style={{ flex: 1,flexDirection: 'row' }}>
                <TouchableOpacity 
                onPress={() => {navigation.navigate("GWFMember", {FEDERATION_ID: item.FEDERATION_ID})}}
                style={{flex: 1, flexDirection: 'row',justifyContent: 'center',alignItems: 'center', borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, borderRadius: 8, backgroundColor: "#FFECEC", paddingVertical: 5 }}>
                   <Feather name="user-check" size={18} color={NEW_PRIMARY_COLOR} style={{marginRight:14}}/>
                    <View>
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_PRIMARY_COLOR, marginLeft: 4 }}>{item.MEMBER_COUNT ? item.MEMBER_COUNT : 0}</Text>
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_PRIMARY_COLOR, marginLeft: 4 }}>Members</Text>
                    </View>
                </TouchableOpacity>
            </View>

        </View>
  </View>
    )
}}
/>
          


        </View>
    </View>
  )
}

export default GWFFederation

const styles = StyleSheet.create({})