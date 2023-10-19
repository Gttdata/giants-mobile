import {
    StyleSheet,
    Text,
    View,
    Modal,
    Image,
    FlatList,
    RefreshControl,
  } from 'react-native';
  import React, {useState, useRef, useEffect} from 'react';
  import {apiCallPost} from '../../services/Services';
  import Header2 from '../../components/Header2';
  import {
    BASE_URL,
    deviceWidth,
    PRIMARY_COLOR,
    SHIMMERING_HIGHLITER,
  } from '../../constants/Constants';
  import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
  import moment from 'moment';
  import {ActivityIndicator} from 'react-native';
  import Feather from 'react-native-vector-icons/Feather';
import SimpleHeader from '../../components/new_components/SimpleHeader';
import { NEW_PRIMARY_COLOR, NEW_TEXT_SECONDARY_COLOR, NEW_TEXT_TIRNARY_COLOR } from '../../color/Color';
  
  const DATA = [0, 0, 0, 0];
  const PAGE_SIZE = 10;
  
  const LikedMember = ({ID, onClose}) => {
    const flatRef = useRef();
    const pageIndexRef = useRef(1);
    const lastPageIndexRef = useRef(4);
    const isLoadingRef = useRef(false);
  
    const [loader, setLoader] = useState(false);
    const [footerLoader, setFooterLoader] = useState(false);
    const [likeList, setLikeList] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
  
    console.log('likeList count', likeList.length);
  
    useEffect(() => {
      getLikedMember(1);
    }, []);
  
    const onRefresh = () => {
      // console.log("refreshing called");
      setRefreshing(true);
      pageIndexRef.current = 1;
      getLikedMember(1);
  
      setTimeout(() => {
        setRefreshing(false);
      }, 500);
    };
  
    const getLikedMember = async pageIndex => {
      try {
        if (pageIndex == 1) {
          pageIndexRef.current = 1;
          setLoader(true);
        } else {
          setFooterLoader(true);
        }
  
        isLoadingRef.current = true;
        let body = {
          filter: `AND EVENT_ID =${ID}`,
          pageIndex: pageIndex,
          pageSize: PAGE_SIZE,
          sortKey: 'CREATED_MODIFIED_DATE',
          sortValue: 'DESC',
        };
  
        let res = await apiCallPost('api/groupProjectActivity/getLikes', body);
        console.log('\n\n\n\ngroupProjectActivity/getLikes res ', res);
        console.log('groupProjectActivity/getLikes res count', res.count);
        console.log('lastPageIndexRef.current', lastPageIndexRef.current);
        console.log('pageIndexRef.current', pageIndexRef.current);
        if (res.code === 200) {
          if (pageIndex == 1) {
            setLikeList(res.data);
            lastPageIndexRef.current = Math.ceil(res.count / PAGE_SIZE);
          } else {
            setLikeList([...likeList, ...res.data]);
          }
        }
      } catch (error) {
        console.warn('groupProjectActivity/getLikes error', error);
      } finally {
        isLoadingRef.current = false;
        setLoader(false);
        setFooterLoader(false);
      }
    };
  
    return (
      <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1}}>
        <SimpleHeader
          label={`Like ${likeList.length}`}
          backHandler={() => {
            onClose();
          }}
        />

        <View
          style={{
            flex: 1,
            backgroundColor: '#fff',
            paddingHorizontal: 10,
            marginVertical: 10,
          }}>
          {loader ? (
            // [0,0,0,0].map((item) => (

            <FlatList
              data={DATA}
              renderItem={() => {
                return (
                  <View key={(item, index) => Math.random() * 100 + ''}>
                    <SkeletonPlaceholder
                      highlightColor={SHIMMERING_HIGHLITER}
                      backgroundColor="#fff">
                      <View
                        style={{
                          marginLeft: 20,
                          marginTop: 20,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: 90,
                            height: 90,
                            marginRight: 20,
                            borderRadius: 45,
                          }}
                        />
                        <View>
                          <View
                            style={{
                              height: 40,
                              width: deviceWidth * 0.35,
                              marginBottom: 18,
                            }}
                          />
                          <View
                            style={{
                              width: deviceWidth * 0.65,
                              height: 80,
                              borderRadius: 5,
                            }}
                          />
                        </View>
                      </View>
                    </SkeletonPlaceholder>
                  </View>
                );
              }}
            />
          ) : (
            // ))
            <FlatList
              data={likeList}
              keyExtractor={(_, index) => `keys_${index}`}
              ItemSeparatorComponent={() => <View style={{height: 20}} />}
              onEndReached={() => {
                if (pageIndexRef.current >= lastPageIndexRef.current) {
                  return;
                }

                if (isLoadingRef.current == false) {
                  pageIndexRef.current = pageIndexRef.current + 1;
                  getLikedMember(pageIndexRef.current);
                }

                // setPageIndex(pageIndex + 1);
              }}
              ListEmptyComponent={() => (
                <View
                  style={{
                    flex: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-Light',
                      color: '#2e2e2e',
                      textAlign: 'center',
                    }}>
                    No one has liked yet this post
                  </Text>
                </View>
              )}
              ListFooterComponent={() => {
                if (footerLoader && pageIndexRef.current >= 2) {
                  return (
                    <View style={{height: 90, width: '100%'}}>
                      <ActivityIndicator size={'large'} color={PRIMARY_COLOR} />
                    </View>
                  );
                } else {
                  return (
                    <View style={{height: 90, width: '100%'}}>
                      <Text
                        style={{
                          fontFamily: 'Poppins-Light',
                          color: '#D9D9D9',
                          textAlign: 'center',
                        }}>
                        {' '}
                        {' '}
                      </Text>
                    </View>
                  );
                }
              }}
              onEndReachedThreshold={0.1}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              renderItem={({item, index}) => {
                return (
                  <View
                    style={{
                      width: '100%',
                      // height: 200,
                      borderRadius: 7,
                      // backgroundColor: '#fff',
                      // backgroundColor: '#fff9f9',
                    }}>
                    {/* Image , Name, Text */}
                    <View
                      style={{
                        flexDirection: 'row',
                        overflow: 'hidden',
                        marginRight: 10,
                      }}>
                      <Image
                        // source={require('../../assets/Avataar.jpg')}
                        source={
                          item.CREATER_MEMBER_PROFILE == null ||
                          item.CREATER_MEMBER_PROFILE == ' '
                            ? require('../../assets/user_avatar.jpg')
                            : {
                                uri: `${BASE_URL}static/profileImage/${item.CREATER_MEMBER_PROFILE}`,
                              }
                        }
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 20,
                          margin: 10,
                        }}
                      />
                      {/* Name, Text in vertical way */}
                      <View style={{ flex: 1}}>
                        <View style={{flexDirection: 'row'}}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Bold',
                            fontSize: 12,
                            // marginTop: 10,
                            color: NEW_TEXT_TIRNARY_COLOR,
                            flex: 1
                          }}>
                          {item.CREATER_MEMBER_NAME}
                        </Text>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Regular',
                            fontSize: 12,
                            // marginTop: 10,
                            color: NEW_PRIMARY_COLOR,
                            flex: 1,
                            textAlign: 'right'
                          }}>
                          {item.MEMBER_ROLE}
                        </Text>
                        </View>

                        <View style={{flexDirection: 'row', }}>
                        <Text
                          style={{flex:1, fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR}}>
                          F-2C / U-01 / G-12
                        </Text>
                        <View style={{flexDirection: 'row'}}>
                        <Feather
                          name="calendar"
                          size={13}
                          color="#FF7A7A"
                          style={{marginRight: 5, marginBottom: 3}}
                        />
                        <Text
                          style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_TIRNARY_COLOR}}>
                          {moment(item.CREATED_MODIFIED_DATE).format("DD MMM YYYY, h:mm a")}
                        </Text>
                        </View>
                        </View>
                      </View>
                    </View>

                  </View>
                );
              }}
            />
          )}
        </View>
      </View>
    </Modal>
    );
  };
  
  export default LikedMember;
  
  const styles = StyleSheet.create({});
  