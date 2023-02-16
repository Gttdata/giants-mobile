import {
  ActivityIndicator,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Header2 from '../../../components/Header2';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {apiCallPost} from '../../../services/Services';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../../constants/Constants';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import Entypo from 'react-native-vector-icons/Entypo';
import PlusBtn from '../../../components/PlusBtn';
import {RefreshControl} from 'react-native';
import FullScreenLoader from '../../../components/FullScreenLoader';
import {useSelector} from 'react-redux';
import Fontisto from 'react-native-vector-icons/Fontisto';

const PAGE_SIZE = 10;

const Members = ({navigation, route}) => {
  const [loader, setLoader] = useState(false);
  console.log('route g id', route.params);
  const [member, setMember] = useState([]);
  const [searchText, setSearchText] = useState('');

  const flatRef = useRef(null);
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [footerLoader, setFooterLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const count = useSelector(state => state.community);
  console.log('\n\ncount in members', count);

  useEffect(() => {
    getMembers();
  }, []);

  const getMembers = async searchText => {
    try {
      if (!searchText) {
        setLoader(true);
      }
      isLoadingRef.current = true;
      pageIndexRef.current = 1;
      let filter = " AND STATUS=1 AND ACTIVE_STATUS='A'";

      if (route.params?.item?.ID) {
        filter = ` AND GROUP_ID=${route.params?.item.ID}`;
      }

      if (searchText) {
        filter = ` AND (NAME like '%${searchText}%' OR MOBILE_NUMBER like '%${searchText}%' OR GENDER like '%${searchText}%' OR MARITAL_STATUS like '%${searchText}%' OR MEMBERSHIP_DATE like '%${searchText}%' OR FEDERATION_NAME like '%${searchText}%' OR UNIT_NAME like '%${searchText}%' OR GROUP_NAME like '%${searchText}%')`;
      }
      let res = await apiCallPost('api/member/get', {
        filter: filter,
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        sortKey: 'NAME',
        sortValue: 'desc',
      });
      console.log('ressss ', res);
      console.log('ressss code', res.count);
      console.log(' resss size', res.data.length);
      setMember(res.data);
      isLoadingRef.current = false;
      // let lastPageNumber = Math.ceil(count.totalMembersCount / PAGE_SIZE);
      let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
      lastPageIndexRef.current = lastPageNumber;
    } catch (error) {
      console.error('get units error', error);
    } finally {
      setLoader(false);
    }
  };

  const loadMoreMembers = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;
    let filter = " AND STATUS=1 AND ACTIVE_STATUS='A'";

    if (route.params?.item?.ID) {
      filter = ` AND GROUP_ID=${route.params?.item.ID}`;
    }

    if (searchText != '') {
      filter = ` AND (NAME like '%${searchText}%' OR MOBILE_NUMBER like '%${searchText}%' OR GENDER like '%${searchText}%' OR MARITAL_STATUS like '%${searchText}%' OR MEMBERSHIP_DATE like '%${searchText}%' OR FEDERATION_NAME like '%${searchText}%' OR UNIT_NAME like '%${searchText}%' OR GROUP_NAME like '%${searchText}%')`;
    }
    let res = await apiCallPost('api/member/get', {
      filter: filter,
      pageIndex: pageIndex,
      pageSize: 10,
      sortKey: 'NAME',
      sortValue: 'desc',
    });

    setMember([...member, ...res.data]);
    isLoadingRef.current = false;
    setFooterLoader(false);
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
        { searchText.length >= 1 ? null : <ActivityIndicator color={SECONDARY_COLOR} size="large" />}
      </View>
    ) : (
      <View style={{width: '100%', alignItems: 'flex-end', padding: 20}}>
        {searchText.length >= 1 ? (
          null
        ) :  <FontAwesome5
        name="arrow-up"
        size={26}
        color={PRIMARY_COLOR}
        style={styles.goToUpBtnStyle}
        onPress={() =>
          flatRef.current.scrollToOffset({
            x: 0,
            y: 0,
            animated: false,
          })
        }
      /> }
      </View>
    );
  };

  const ListFooterHandler = useCallback(() => {
    () =>
      footerLoader ? (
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
                flatRef.current.scrollToOffset({
                  x: 0,
                  y: 0,
                  animated: false,
                })
              }
            />
          ) : null}
        </View>
      );
  }, [footerLoader]);

  const onSearch = async text => {
    setSearchText(text);
    getMembers(text);
    // let res = await apiCallPost('api/member/get',{
    //   filter: ` AND (NAME like '%${text}%' OR MOBILE_NUMBER like '%${text}%' OR GENDER like '%${text}%' OR MARITAL_STATUS like '%${text}%' OR MEMBERSHIP_DATE like '%${text}%' OR FEDERATION_NAME like '%${text}%' OR UNIT_NAME like '%${text}%' OR GROUP_NAME like '%${text}%')`
    // });
    // console.log('search result',res);
    // setMember(res.data);
  };

  console.log('pageIndexRef.current',pageIndexRef.current);
  console.log('lastPageIndexRef.current',lastPageIndexRef.current);

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreMembers(pageIndexRef.current);
    }
  };

  const renderItem = useCallback(
    ({item, index}) => (
      <View
        style={{
          // borderWidth: 0.7,
          // borderColor: '#A9A9A9',
          borderRadius: BORDER_RADIUS,
          padding: 10,
          backgroundColor: '#fff',
          elevation: 7
        }}>
        {/* Image View */}
        <View
          style={
            {
              flexDirection: 'row',
              borderBottomColor: '#A9A9A9',
              justifyContent: 'space-between',
              borderBottomWidth: 1,
              paddingBottom: 10,
              marginBottom: 10,
            }
          }>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingBottom: 10,
              marginBottom: 10,
            }}>
            <Image
              source={ item.PROFILE_IMAGE == null || item.PROFILE_IMAGE == " " ? require('../../../assets/Avataar.jpg') : {uri: `${BASE_URL}static/profileImage/${item.PROFILE_IMAGE}`}}
              style={{height: 70, width: 70, borderRadius: 35}}
            />

            <View style={{marginLeft: 14}}>
              <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12}}>
                {item.NAME}
              </Text>

              <View style={{flexDirection: 'row'}}>
                <Fontisto
                  name="unity"
                  size={14}
                  color={SECONDARY_COLOR}
                  style={{}}
                />
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    fontSize: 10,
                    paddingLeft: 4,
                  }}>
                  {item.UNIT_NAME} / {item.GROUP_NAME}
                </Text>
              </View>

              {item.ADDRESS1 && (
                <View style={{flexDirection: 'row'}}>
                  <Ionicons name="location-outline" size={14} color="#FF7A7A" />
                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: 10,
                      paddingLeft: 4,
                    }}>
                    {item.ADDRESS1} {item.ADDRESS2}
                  </Text>
                </View>
              )}

              {item.MOBILE_NUMBER && (
                <View style={{flexDirection: 'row'}}>
                  <Entypo name="mobile" size={14} color="#FF7A7A" />
                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: 10,
                      paddingLeft: 4,
                    }}>
                    {item.MOBILE_NUMBER}
                  </Text>
                </View>
              )}
            </View>
          </View>

          <View style={{alignItems: 'flex-end'}}>
            {/* <Feather
              onPress={() => {
                // navigation.navigate('CommunityEditMember',{item});


                // navigation.navigate('EditEvent_Stack', {
                //   item,
                //   from: 'editEvent',
                // });
              }}
              // style={{alignSelf: 'center'}}
              name="edit"
              size={24}
              color="#fff"
            /> */}
          </View>
        </View>

        <View
          style={{
            flexWrap: 'wrap',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View>
            <Text style={styles.countsStyle}>0{/* {item.POST_COUNT} */}</Text>
            <Text style={styles.countsDetailsTextStyle}>Posts</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              0{/* {item.MEETING_COUNT} */}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Likes</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>0{/* {item.EVENT_COUNT} */}</Text>
            <Text style={styles.countsDetailsTextStyle}>Comments</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              0{/* {item.CIRCULAR_COUNT} */}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Meeting Attended</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              0{/* {item.PROJECT_COUNT} */}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Circulars Created</Text>
          </View>
        </View>
      </View>
    ),
    [member],
  );

  const onRefresh = () => {
    setRefreshing(true);
    getMembers();
    setRefreshing(false);
  };

  return (
    <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
      <Header2
        title="Members"
        onBack={() => {
          navigation.goBack();
        }}
      />

      <View style={{flex: 1, }}>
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
            marginTop: 10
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
                getMembers();
              }}
              name="cross"
              size={20}
              style={{paddingLef: 7}}
            />
          ) : (
            <AntDesign name="search1" size={20} style={{paddingLef: 7}} />
          )}
        </View>

        {/* New Tile  */}


        {/* <Text>Hello Members</Text> */}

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
          <FlatList
            data={member}
            ref={flatRef}
            contentContainerStyle={{paddingBottom: 70, paddingHorizontal: 10, paddingTop: 10}}
            // estimatedItemSize={153.1}
            getItemLayout={(data, index) => ({
              length: 153.1,
              offset: 153.1 * index + 10,
              index,
            })}
            ItemSeparatorComponent={() => <View style={{height: 10}} />}
            ListFooterComponent={myList}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.05}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={renderItem}
          />
        )}

        {/* {footerLoader ? (
          <ActivityIndicator size={'large'} color="blue" />
        ) : null} */}
        {/* <PlusBtn onPress={() => navigation.push('CommunityCreateMember')} /> */}
      </View>
    </View>
  );
};

export default Members;

const styles = StyleSheet.create({
  footerStyle: {
    width: '100%',
    marginVertical: 10,
    height: 50,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  countsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 9,
    textAlign: 'center',
  },
  countsDetailsTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 9,
  },
});
