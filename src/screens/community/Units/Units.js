import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { withTheme , useTheme } from 'react-native-paper';
import React, {useCallback, useEffect} from 'react';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import {
  BORDER_RADIUS,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../../constants/Constants';
import {apiCallPost} from '../../../services/Services';
import {useState} from 'react';
import {useRef} from 'react';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import Header2 from '../../../components/Header2';
import EditUnit from './EditUnit';
import PlusBtn from '../../../components/PlusBtn';
import CreateUnit from './CreateUnit';
import { toast } from '../../../global/GlobalFunctions';
import { useDispatch, useSelector } from 'react-redux';
import { setLoadMoreUnitArray, setUnitArray } from '../../../redux/features/unit/unit_BOD_data';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import SimpleHeader from '../../../components/new_components/SimpleHeader';

const Spacer = () => <View style={{height: 10}} />;

const ICON_SIZE = 20;
const PAGE_SIZE = 10;

const Units = ({theme, navigation, route}) => {
  const colors = theme.colors;
  const dispatch = useDispatch();
  const data = useSelector(state => state.unit.unitArray);

  // const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [searchText, setSearchText] = useState('');

  const flatRef = useRef(null);
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [footerLoader, setFooterLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [createUnitModal, setCreateUnitModal] = useState(false);
  const [editUnitModal, setEditUnitModal] = useState({
    visible: false,
    item: {},
  });

  const [loggedInUserDetails, setLoggedInUserDetails] = useState({});

  // useEffect(() => {
  //   getUserDetails();
  //   getUnits();
  // }, []);


  useFocusEffect(
    useCallback(() => {
      console.log('\n\n\n\nin focus');
    getUserDetails();
    getUnits();
    }, []),
  );


  const getUserDetails = async () => {
    const res = await AsyncStorage.getItem('GET_USER');
    console.log("\n\n\n\nresssss",res);
    if(res){
      let details = await JSON.parse(res);
      setLoggedInUserDetails(details);
    }
    // ("GET_USER", value);

  }

  // console.log("UNIT_IDDDD",loggedInUserDetails.UNIT_ID);
  // console.log("FEDERATION_ID",loggedInUserDetails.FEDERATION_ID);

  const getUnits = async text => {
    try {
      if (!searchText) {
        setLoader(true);
      }
      isLoadingRef.current = true;
      pageIndexRef.current = 1;
      let filter = '';

      // if(route.params?.item?.ID){
      //   filter = ` AND GROUP_ID=${route.params?.item.ID}`;
      // }

      let searchfilter = '';
      if (text) {
        searchfilter = ` AND ( UNIT_NAME like '%${text}%'  )` + ` AND FEDERATION_ID=${route.params?.item.FEDERATION_ID}`;
      }


      // if(route.params?.item?.ID && route.params?.fromWhichScreen == 'federation'){
      if(route.params?.item?.FEDERATION_ID && route.params?.fromWhichScreen == 'federation'){
        console.log('fed con satisfied');
        console.log('fed con satisfied');
        // filter = ` AND FEDERATION_ID=${route.params?.item.ID}`;
        filter = ` AND FEDERATION_ID=${route.params?.item.FEDERATION_ID}`;
      }


      let body = {
        filter: text ? searchfilter : filter,
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        sortKey: 'ID',
        sortValue: 'desc',
      }
      let res = await apiCallPost('api/unit/getTilesUnitCount', body);

      console.log('body',body);

      console.log('unit get res', res);
      if (res.code == 200) {
        dispatch(setUnitArray(res.data));
        // setData(res.data);
      }
      isLoadingRef.current = false;
      let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
      lastPageIndexRef.current = lastPageNumber;
    } catch (error) {
      console.error('get unit error', error);
    } finally {
      setLoader(false);
    }
  };

  const loadMoreUnits = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;
    let filter = '';

    // if(route.params?.item?.ID){
    //   filter = ` AND GROUP_ID=${route.params?.item.ID}`;
    // }

    let searchfilter = '';
    if (searchText != '') {
      searchfilter =
        ` AND (UNIT_NAME like '%${searchText}%')` +
        ` AND FEDERATION_ID=${route.params?.item.FEDERATION_ID}`;
    }

    // if(route.params?.item?.ID && route.params?.fromWhichScreen == 'federation'){
    if (
      route.params?.item?.FEDERATION_ID && route.params?.fromWhichScreen == 'federation'
    ) {
      console.log('fed con satisfied');
      console.log('fed con satisfied');
      // filter = ` AND FEDERATION_ID=${route.params?.item.ID}`;
      filter = ` AND FEDERATION_ID=${route.params?.item.FEDERATION_ID}`;
    }

    let res = await apiCallPost('api/unit/getTilesUnitCount', {
      filter: searchText != '' ? searchfilter : filter,
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      sortKey: 'ID',
      sortValue: 'desc',
    });

    dispatch(setLoadMoreUnitArray(res.data));
    // setData([...data, ...res.data]);
    isLoadingRef.current = false;
    setFooterLoader(false);
  };

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreUnits(pageIndexRef.current);
    }
  };

  const myList = () => {
    return footerLoader ? (
      <View
        style={{
          width: '100%',
          marginVertical: 10,
          height: 50,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <ActivityIndicator color={SECONDARY_COLOR} size="large" />
      </View>
    ) : (
      <View style={{width: '100%', alignItems: 'flex-end', padding: 20}}>
        {searchText.length >= 1 ? (
          <FontAwesome5
            name="arrow-up"
            size={26}
            color={PRIMARY_COLOR}
            style={styles.goToUpBtnStyle}
            onPress={() =>
              flatRef.current?.scrollToOffset({
                x: 0,
                y: 0,
                animated: false,
              })
            }
          />
        ) : null}
      </View>
    );
  };

  const onSearch = async text => {
    setSearchText(text);
    // text.length >= 3 ? getUnits(text) : null;
    getUnits(text);
    // let res = await apiCallPost('api/member/get',{
    //   filter: ` AND (NAME like '%${text}%' OR MOBILE_NUMBER like '%${text}%' OR GENDER like '%${text}%' OR MARITAL_STATUS like '%${text}%' OR MEMBERSHIP_DATE like '%${text}%' OR FEDERATION_NAME like '%${text}%' OR UNIT_NAME like '%${text}%' OR GROUP_NAME like '%${text}%')`
    // });
    // console.log('search result',res);
    // setMember(res.data);
  };

  const onRefresh = () => {
    setRefreshing(true);
    getUnits();
    setRefreshing(false);
  };

  const renderItem = useCallback(
    ({item, index}) => (
      <View style={styles.containerViewStyle}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
          <Text style={styles.groupNameStyle}>{item.UNIT_NAME}</Text>

        {/* {  ((loggedInUserDetails.FEDERATION_ID > 0 && loggedInUserDetails.FEDERATION_ID == item.FEDERATION_ID)  || loggedInUserDetails.UNIT_ID == item.UNIT_ID) &&  
          <Feather
            onPress={() => {
              setEditUnitModal({visible: true, item: item});
              // navigation.push('Community_Edit_Units', {item, from: 'editUnit'});
            }}
            name="edit"
            size={24}
            color="#707070"
          />} */}
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-end',
            marginBottom: 10,
          }}>
          <View
            style={{
              borderWidth: 0.7,
              borderColor: '#000',
              flexDirection: 'row',
              borderRadius: BORDER_RADIUS - 4,
            }}>
            <View style={{borderRightWidth: 0.7, borderRightColor: '#000'}}>
              <Text style={styles.shortNameStyle}>
                {item.FEDERATION_SHORT_NAME}
              </Text>
            </View>
            <View>
              <Text style={styles.shortNameStyle}>{item.SHORT_NAME}</Text>
            </View>
          </View>
        </View>

        {/* Center Member Count */}
        <View
          style={{
            justifyContent: 'space-around',
            flexDirection: 'row',
          }}>
          <TouchableOpacity
          onPress={() => {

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

            navigation.navigate('UnitBOD',{param, BOD_ID: tempAr, UNIT_ID: item.ID });
          }}
            style={{
              borderWidth: 0.7,
              borderColor: '#000',
              flexDirection: 'row',
              justifyContent: 'center',
              paddingHorizontal: 10,
              borderRadius: BORDER_RADIUS - 2,
            }}>
            <Feather
              name="users"
              size={ICON_SIZE}
              color="#82defa"
              style={{marginRight: 0, paddingVertical: 5}}
            />
            <Text style={styles.mainTextStyle}>BOD</Text>
          </TouchableOpacity>

          <TouchableOpacity
           onPress={() => {
            // console.log("in grou itm",item);
            // setEditUnitModal({visible: true, item: item});
            navigation.navigate('CommunityMember', {item, fromWhichScreen: 'unit'})
            // toast("Edit Unit Is Almost Done Available Tomorrow"); 
          }}
            style={{
              borderWidth: 0.7,
              borderColor: '#000',
              flexDirection: 'row',
              justifyContent: 'center',
              paddingHorizontal: 10,
              borderRadius: BORDER_RADIUS - 2,
            }}>
            <Feather
              name="user"
              size={ICON_SIZE}
              color={'#fa82fa'}
              style={{marginRight: 0, paddingVertical: 5}}
            />
            <Text style={styles.mainTextStyle}>Member</Text>

            <Text style={styles.mainTextCountStyle}>{item.MEMBER_COUNT}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              // console.log("in grou itm",item);
              // setEditUnitModal({visible: true, item: item});
              navigation.navigate('Community_Groups', {item, fromWhichScreen: 'unit'})
              // toast("Edit Unit Is Almost Done Available Tomorrow"); 
            }}
            style={{
              borderWidth: 0.7,
              borderColor: '#000',
              flexDirection: 'row',
              justifyContent: 'center',
              paddingHorizontal: 10,
              borderRadius: BORDER_RADIUS - 2,
            }}>
            <Feather
              name="users"
              size={ICON_SIZE}
              color="#82defa"
              style={{marginRight: 0, paddingVertical: 5}}
            />
            <Text style={styles.mainTextStyle}>Grpups</Text>

            <Text style={styles.mainTextCountStyle}>{item.GROUP_COUNT}</Text>
          </TouchableOpacity>
        </View>

        {/* Line */}
        <View
          style={{
            height: 1,
            backgroundColor: '#A9A9A9',
            width: '100%',
            marginTop: 10,
            marginBottom: 20,
          }}
        />

        {/* flex wrap view */}
        <View
          style={{
            overflow: 'hidden',
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
          <View>
            <Text style={styles.countsStyle}>{item.POST_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Posts</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>{item.MEETING_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Meetings</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>{item.EVENT_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Events</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>{item.CIRCULAR_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Circulars</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>{item.PROJECT_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Projects</Text>
          </View>
        </View>
      </View>
    ),
    [data],
  );

  return (
    <View style={{flex: 1, 
    // backgroundColor: '#fff'
    backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
    }}>
      {/* <Header2
        title="Units"
        onBack={() => {
          navigation.goBack();
        }}
      /> */}

      <SimpleHeader label={route?.params?.header ? route?.params?.header : "BOD"} />

      <View style={{flex: 1,  }}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#A9A9A9',
            borderRadius: BORDER_RADIUS,
            paddingHorizontal: 10,
            backgroundColor: '#fff',
            marginHorizontal: 10,
            marginTop: 10,

          }}>
          <TextInput
            placeholder="Seach Member"
            value={searchText}
            onChangeText={e => {
              onSearch(e);
            }}
            style={{flex: 1, backgroundColor: '#fff'}}
          />
          {searchText.length >= 1 ? (
            <Entypo
              onPress={() => {
                setSearchText('');
                getUnits();
              }}
              name="cross"
              size={20}
              style={{paddingLef: 7}}
            />
          ) : (
            <AntDesign name="search1" size={20} style={{paddingLef: 7}} />
          )}
        </View>


        {loader ? (
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
          </View>
        ) : (
          <FlashList
          // <FlatList
            data={data}
            estimatedItemSize={216}
            ItemSeparatorComponent={() => <View style={{height: 10}} />}
            ListFooterComponent={myList}
            onEndReached={onEndReached}
            contentContainerStyle={{paddingHorizontal: 10, paddingVertical:10}}
            onEndReachedThreshold={0.05}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={renderItem}
          />
        )}
 
        {/* <PlusBtn
          onPress={() => {
            setCreateUnitModal(true);
          }}
        /> */}
      </View>

      {editUnitModal.visible && (
        <EditUnit
          item={editUnitModal.item}
          getUnits={getUnits}
          onClose={() => setEditUnitModal({visible: false, item: {}})}
        />
      )}

      {createUnitModal && (
        <CreateUnit
          getUnits={getUnits}
          onClose={() => setCreateUnitModal(false)}
        />
      )}
    </View>
  );
};

export default withTheme(Units);

const styles = StyleSheet.create({
  searchViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A9A9A9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  mainTextStyle: {
    paddingVertical: 10,
    marginRight: 8,
    marginLeft: 5,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 10,
  },
  groupNameStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
  },
  mainTextCountStyle: {
    borderLeftColor: '#000',
    borderLeftWidth: 0.7,
    textAlignVertical: 'center',
    paddingVertical: 5,
    paddingLeft: 10,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 10,
  },
  containerViewStyle: {
    padding: 10,
    backgroundColor: '#fff',
    // borderColor: PRIMARY_COLOR,
    // borderColor: '#A9A9A9',
    // borderWidth: 0.7,
    borderRadius: BORDER_RADIUS,
    elevation: 7,
  },
  shortNameStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  btnTextStyle: {fontFamily: 'Poppins-Regular', fontSize: 10},
  countsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 11,
    textAlign: 'center',
  },
  countsDetailsTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
  },
});
