import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import Feather from "react-native-vector-icons/Feather";
import SimpleHeader from '../../components/new_components/SimpleHeader';
import { FlatList } from 'react-native';
import GWFSmallRedUser from '../../assets/new_svg/GWFSmallRedUser.svg';
import { NEW_BACKGROUND_COLOR, NEW_PRIMARY_COLOR, NEW_SECONDARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color';
import { Image } from 'react-native';
import { useEffect } from 'react';
import { useState } from 'react';
import { apiCallPost } from '../../services/Services';
import NewLoader from '../../components/new_components/NewLoader';
import { ActivityIndicator } from 'react-native';
import { StatusBar } from 'react-native';
import FullScreenLoader2 from '../../components/FullScreenLoader2';

const ItemSeparatorComponent = () => <View style={{ height: 10, backgroundColor: NEW_BACKGROUND_COLOR }} />

const GWFUnit = ({ navigation, route }) => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [loader2 ,setLoader2] = useState(false);

  useEffect(() => { getData() }, []);

  const getData = async () => {
    try {
      setLoader(true);

      let filter = ""

      if(route?.params && route?.params?.FEDERATION_ID){
        filter = ` AND FEDERATION_ID=${route?.params?.FEDERATION_ID}`;
      }


      body = {
        filter: filter,
        // pageIndex: 1,
        // pageSize: 10,
        sortKey: "UNIT_ID",
        sortValue: "desc",
      }

      let res = await apiCallPost('api/unit/getTilesUnitCount', body);
      if (res.code == 200) {
        setData(res.data);
      }
    } catch (err) {
      console.warn('getData err', err);
    } finally {
      setLoader(false);
    }
  }
  const backHandler = () => {
    navigation.goBack();
  }

  const onBodPress = async (it) => {
    try {
      setLoader2(true);
        let body = {
            filter: ` AND FEDERATION_ID=${it.FEDERATION_ID} AND UNIT_ID=${it.UNIT_ID} AND STATUS=1 `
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
    } finally{
      setLoader2(false);
    }
}

  return (
    <View style={{ flex: 1 }}>
      <StatusBar
      backgroundColor={NEW_PRIMARY_COLOR}
      />
      <SimpleHeader label="GWF Unit" backHandler={backHandler} />
      <FullScreenLoader2 isVisible={loader2} />

      <View style={{ flex: 1, padding: 10, backgroundColor: NEW_BACKGROUND_COLOR }}>

        {/* Card Design */}


        {loader ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
          <ActivityIndicator size="large" color={NEW_PRIMARY_COLOR} />
          <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 14, color: NEW_TEXT_COLOR, marginTop: 14 }}>Getting Data</Text>
        </View> : <FlatList
          data={data}
          ItemSeparatorComponent={<ItemSeparatorComponent />}
          renderItem={({ item, index }) => {
            return (
              <View style={{ padding: 10, backgroundColor: '#fff', borderRadius: 8 }}>

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Text style={{ fontFamily: "Poppins-Medium", fontSize: 14, color: NEW_TEXT_DARK_COLOR, flex: 3.2 }}>{item.UNIT_NAME}</Text>

                  <TouchableOpacity 
                  onPress={() => onBodPress(item)} style={{ flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
                    <GWFSmallRedUser />
                    <Text style={{ fontFamily: "Poppins-Regular", fontSize: 10, color: NEW_SECONDARY_COLOR, marginLeft: 4 }}>BOD</Text>
                  </TouchableOpacity>
                </View>


                {/* Middle Part */}
                <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 10, marginBottom: 12 }}>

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
                    <Image source={require('../../assets/new_images/EventIconImg.png')} style={{ height: 18, width: 18 }} resizeMode='contain' />
                    <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 4 }}>Events</Text>
                  </View>

                  <View style={{ alignItems: 'center' }}>
                    <Text style={{ fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, }}>{item.CIRCULAR_COUNT ? item.CIRCULAR_COUNT : 0}</Text>
                    <Image source={require('../../assets/new_images/CircularIconImg.png')} style={{ height: 18, width: 18 }} resizeMode='contain' />
                    <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 4 }}>Circulars</Text>
                  </View>

                  <View style={{ alignItems: 'center' }}>
                    <Text style={{ fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, }}>{item.PROJECT_COUNT ? item.PROJECT_COUNT : 0}</Text>
                    <Image source={require('../../assets/new_images/ProjectIconImg.png')} style={{ height: 18, width: 18 }} resizeMode='contain' />
                    <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_TEXT_SECONDARY_COLOR, marginTop: 4 }}>Projects</Text>
                  </View>

                </View>


                {/* Bottom Part */}
                <View style={{ flexDirection: 'row', justifyContent: 'center' }}>


                  <View style={{ flexDirection: 'row', marginRight: 10 }}>
                    <TouchableOpacity
                     onPress={() => {navigation.navigate("GWFGroup", {UNIT_ID: item.UNIT_ID})}}
                     style={{ paddingHorizontal: 22, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, borderRadius: 8, backgroundColor: "#FFECEC", paddingVertical: 5 }}>
                      <Image source={require('../../assets/new_images/GroupIconImg.png')} style={{ height: 18, width: 26, marginRight: 14 }} resizeMode='contain' />
                      <View>
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_PRIMARY_COLOR, marginLeft: 4 }}>{item.GROUP_COUNT ? item.GROUP_COUNT : 0}</Text>
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 9, color: NEW_PRIMARY_COLOR, marginLeft: 4 }}>Groups</Text>
                      </View>
                    </TouchableOpacity>
                  </View>



                  <View style={{ flexDirection: 'row' }}>
                    <TouchableOpacity 
                    onPress={() => {navigation.navigate("GWFMember", {UNIT_ID: item.UNIT_ID})}}
                    style={{ paddingHorizontal: 22, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, borderRadius: 8, backgroundColor: "#FFECEC", paddingVertical: 5 }}>
                      <Feather name="user-check" size={18} color={NEW_PRIMARY_COLOR} style={{ marginRight: 14 }} />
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
        />}



      </View>
    </View>
  )
}

export default GWFUnit

const styles = StyleSheet.create({})