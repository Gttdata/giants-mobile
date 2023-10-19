import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import Feather from "react-native-vector-icons/Feather";
import FontAwesome from "react-native-vector-icons/FontAwesome";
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
import { useCallback } from 'react';
import { BORDER_RADIUS, PLACEHOLDER_TEXT_COLOR } from '../../constants/Constants';
import MemberPostIcon from '../../assets/new_svg/MemberPostIcon.svg';
import SpeakerIcon from '../../assets/new_svg/SpeakerIcon.svg';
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

const GWFMember = ({navigation, route}) => {

  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);


  const [data, setData] = useState([]);
  const [routeInfo, setRouteInfo] = useState(null);
  const [loader, setLoader] = useState(false);


  const [search, setSearch] = useState({isVisible: false, text: ""});
  

  useEffect(() => {getData({pageIndex: 1})},[]);

  console.log('route in GWF Member =>', route);

  const getData = async (arg) => {
      try {

        if(arg?.pageIndex == 1){
          setLoader(true);
        }

        isLoadingRef.current = true;
        if(arg.pageIndex == 1){
          pageIndexRef.current = 1;
        }


        let filter = " AND ACTIVE_STATUS='A'"

        if(route?.params && route?.params?.GROUP_ID){
          filter = ` AND GROUP_ID=${route?.params?.GROUP_ID} AND ACTIVE_STATUS='A'`;
        }

        if(route?.params && route?.params?.UNIT_ID){
          filter = ` AND UNIT_ID=${route?.params?.UNIT_ID} AND ACTIVE_STATUS='A'`;
        }

        if(route?.params && route?.params?.FEDERATION_ID){
          filter = ` AND FEDERATION_ID=${route?.params?.FEDERATION_ID} AND ACTIVE_STATUS='A'`;
        }

        if(arg?.searchText){
          filter = ` AND ( NAME like '%${arg?.searchText}%' OR MOBILE_NUMBER like '%${arg?.searchText}%' OR FEDERATION_NAME like '%${arg?.searchText}%' OR UNIT_NAME like '%${arg?.searchText}%' OR GROUP_NAME like '%${arg?.searchText}%' )` + filter;
        }

          body = {
            // filter: " AND UNIT_ID=20 AND ACTIVE_STATUS='A'",
            filter: filter,
            pageIndex: arg.pageIndex ? arg.pageIndex : 1,
            pageSize: PAGE_SIZE,
            sortKey: "NAME",
            sortValue: "asc",
          }

          let res = await apiCallPost('api/member/get',body);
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

  const renderItem = useCallback(
    ({item, index}) => (
      <View
        style={{
          borderRadius: BORDER_RADIUS,
          padding: 10,
          backgroundColor: '#fff',
          // elevation: 7,
          // marginBottom: 10,
        }}>

          <View style={{flexDirection: 'row'}}>

            {/* Image */}
            <Image source={require('../../assets/Avataar.jpg')} style={{height: 44, width: 44, borderRadius: 22}} />

            {/* Name View */}
            <View style={{marginLeft: 10}}>
              <Text  style={{fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_DARK_COLOR,  }}>{item.NAME}</Text>
              <View style={{flexDirection: 'row'}}>
                <Text style={{fontFamily: 'Poppins-Medium', fontSize: 12, color: NEW_PRIMARY_COLOR}}>({item.MUID_NUMBER})</Text>
                <Text style={{fontFamily: 'Poppins-Medium', fontSize: 12, color: NEW_TEXT_DARK_COLOR, marginLeft: 10}}>{item.UNIT_SHORT_NAME}/{item.GROUP_SHORT_NAME}/{item.GROUP_SHORT_NAME}</Text>
              </View>
            </View>

          </View>


          {/* Bottom Part */}
          <View style={{flexDirection: 'row', justifyContent: 'space-around', marginTop: 18}}>
              <View style={{alignItems: 'center'}}>
                <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: '#a2a2a2', marginBottom: 4}}>{item.LIKED_COUNT ? item.LIKED_COUNT : 0}</Text>
                <Feather name='heart' color={"#A2A2A2"} size={20} />
              </View>
              <View style={{alignItems: 'center'}}>
                <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: '#a2a2a2', marginBottom: 4}}>{item.COMMENT_COUNT ? item.COMMENT_COUNT : 0}</Text>
                <FontAwesome name='comment-o' color={"#A2A2A2"} size={20}/>
              </View>
              <View style={{alignItems: 'center'}}>
                <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: '#a2a2a2', marginBottom: 4}}>{item.POST_COUNT ? item.POST_COUNT : 0}</Text>
                <MemberPostIcon  />
              </View>
              <View style={{alignItems: 'center'}}>
                <Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: '#a2a2a2', marginBottom: 4}}>{item.EVENT_PLANNED ? item.EVENT_PLANNED : 0}</Text>
                <Feather name='calendar' color={"#A2A2A2"} size={20}/>
              </View>
              <View style={{alignItems: 'center'}}><Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: '#a2a2a2', marginBottom: 4}}>{item.CIRCULAR_COUNT ? item.CIRCULAR_COUNT : 0}</Text><SpeakerIcon  /></View>
          </View>


      </View>
    ),
    [data],
  );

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
        : <HEADER label="GWF Member" backHandler={backHandler} onSearchPress={onSearchPress}  />}


        <View style={{flex: 1, padding: 10, backgroundColor: NEW_BACKGROUND_COLOR}}>


            {loader ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
          <ActivityIndicator size="large" color={NEW_PRIMARY_COLOR} />
          <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 14, color: NEW_TEXT_COLOR, marginTop: 14 }}>Getting Data</Text>
        </View> :
        <FlatList
        data={data}
        ItemSeparatorComponent={<ItemSeparatorComponent/>}
        onEndReached={onEndReached}
        renderItem={renderItem}
        />
      }
          


        </View>
    </View>
  )
}

export default GWFMember

const styles = StyleSheet.create({})