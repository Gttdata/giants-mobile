import { StyleSheet, Text, View, TextInput } from 'react-native'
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
import { ActivityIndicator } from 'react-native';
import { StatusBar } from 'react-native';
import { useRef } from 'react';
import FullScreenLoader2 from '../../components/FullScreenLoader2';
import { PLACEHOLDER_TEXT_COLOR } from '../../constants/Constants';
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


const ItemSeparatorComponent = () => <View style={{height:10, backgroundColor: NEW_BACKGROUND_COLOR}}/>

const PAGE_SIZE = 10;

const GWFGroup = ({navigation, route}) => {

  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [search, setSearch] = useState({isVisible: false, text: ""});


  const [data, setData] = useState([]);
  const [routeInfo, setRouteInfo] = useState(null);
  const [loader, setLoader] = useState(false);
  const [loader2, setLoader2] = useState(false);

  

  useEffect(() => {getData({pageIndex: 1})},[]);

  console.log('route in GWF Group =>', route);

  const getData = async (arg) => {
      try {

        if(arg?.pageIndex == 1){
          setLoader(true);
        }

        isLoadingRef.current = true;
        if(arg.pageIndex == 1){
          pageIndexRef.current = 1;

        }


        let filter = " AND STATUS=1"

        if(route?.params && route?.params?.UNIT_ID){
          filter = ` AND UNIT_ID=${route?.params?.UNIT_ID} AND STATUS=1`;
        }

        if(route?.params && route?.params?.FEDERATION_ID){
          filter = ` AND FEDERATION_ID=${route?.params?.FEDERATION_ID} AND STATUS=1`;
        }

        if(arg?.searchText){
          filter = ` AND ( FEDERATION_NAME like '%${arg.searchText}%' OR UNIT_NAME like '%${arg.searchText}%' OR GROUP_NAME like '%${arg.searchText}%' )` + filter;
        }

          body = {
            filter: filter,
            pageIndex: arg.pageIndex ? arg.pageIndex : 1,
            pageSize: PAGE_SIZE,
            sortKey: "GROUP_ID",
            sortValue: "desc",
          }

          let res = await apiCallPost('api/group/getTilesGroupData',body);
          console.log('body',body);
          console.log('res.code',res.code);
          console.log('res.code.length',res.data.length);
          console.log('res.count',res.count);
          if(res.code== 200){
              if(arg.pageIndex == 1){
                setData(res.data);
                isLoadingRef.current = false;
                let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
                lastPageIndexRef.current = lastPageNumber;
              }else{
                setData(prevState => [...prevState, ...res.data]);
                isLoadingRef.current = false;
                let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
                lastPageIndexRef.current = lastPageNumber;
              }
          }
      } catch (err) {
          console.warn('getData err',err);
      }finally {
        setLoader(false);
      }
  }

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      getData({pageIndex: pageIndexRef.current, searchText: search.text});
    }
  };


  const backHandler = () => {
      navigation.goBack();
  }

  const onBodPress = async (it) => {
    try {
      setLoader2(true);
        let body = {
            filter: ` AND FEDERATION_ID=${it.FEDERATION_ID} AND GROUP_ID=${it.GROUP_ID} AND STATUS=1 `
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
      setLoader2(true);
    }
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
  return (
    <View style={{flex: 1}}>
      <StatusBar
      backgroundColor={NEW_PRIMARY_COLOR}
      />


        { search.isVisible ?  
        <HEADER_WITH_SEARCH_TEXTINPUT onChangeText={onChangeText} onSubmitEditing={onSubmitEditing} onSearchCancel={onSearchCancel} search={search} />
        : <HEADER label="GWF Groups" backHandler={backHandler} onSearchPress={onSearchPress}  />}
        <FullScreenLoader2 isVisible={loader2} />
        <View style={{flex: 1, padding: 10, backgroundColor: NEW_BACKGROUND_COLOR}}>


            {loader ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
          <ActivityIndicator size="large" color={NEW_PRIMARY_COLOR} />
          <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 14, color: NEW_TEXT_COLOR, marginTop: 14 }}>Getting Data</Text>
        </View> :
        <FlatList
        data={data}
        ItemSeparatorComponent={<ItemSeparatorComponent/>}
        onEndReached={onEndReached}
        renderItem={({item, index}) => {
            return (
                <View style={{padding: 10, backgroundColor: '#fff', borderRadius: 8}}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Text style={{ fontFamily: "Poppins-Medium", fontSize: 14, color: NEW_TEXT_DARK_COLOR, flex: 3.2 }}>{item.GROUP_NAME}</Text>

                    <TouchableOpacity
                    onPress={() => onBodPress(item)} style={{ flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'flex-end'}}>
                        <GWFSmallRedUser />
                        <Text style={{ fontFamily: "Poppins-Regular", fontSize: 10, color: NEW_SECONDARY_COLOR, marginLeft: 4 }}>BOD</Text>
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
                <View style={{flexDirection: 'row', justifyContent: 'center'}}>

                    <View style={{ flexDirection: 'row' }}>
                        <TouchableOpacity 
                        onPress={() => {navigation.navigate("GWFMember", {GROUP_ID: item.GROUP_ID})}}
                        style={{paddingHorizontal: 22, flexDirection: 'row',justifyContent: 'center',alignItems: 'center', borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, borderRadius: 8, backgroundColor: "#FFECEC", paddingVertical: 5 }}>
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
      }
          


        </View>
    </View>
  )
}

export default GWFGroup

const styles = StyleSheet.create({})