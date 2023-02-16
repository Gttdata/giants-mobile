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
        console.error('groupProjectActivity/getLikes error', error);
      } finally {
        isLoadingRef.current = false;
        setLoader(false);
        setFooterLoader(false);
      }
    };
  
    return (
      <Modal visible={true} onRequestClose={onClose}>
        <View style={{flex: 1}}>
          <Header2
            title={'Liked Members'}
            onBack={() => {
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
                ItemSeparatorComponent={() => <View style={{height: 10}} />}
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
                co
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
                        backgroundColor: '#fff9f9',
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
                            item.PROFILE_IMAGE == null ||
                            item.PROFILE_IMAGE == ' '
                              ? require('../../assets/user_avatar.jpg')
                              : {
                                  uri: `${BASE_URL}static/profileImage/${item.PROFILE_IMAGE}`,
                                }
                          }
                          style={{
                            width: 60,
                            height: 60,
                            borderRadius: 30,
                            margin: 10,
                          }}
                        />
                        {/* Name, Text in vertical way */}
                        <View style={{paddingRight: 0}}>
                          <Text
                            style={{
                              fontFamily: 'Poppins-Bold',
                              fontSize: 14,
                              marginTop: 10,
                              color: '#000'
                            }}>
                            {item.NAME}
                          </Text>
                          <Text
                            style={{fontFamily: 'Poppins-Medium', fontSize: 12}}>
                            {item.COMMENT}
                          </Text>
                        </View>
                      </View>
                      {/* Timing */}
                      <Text
                        style={{
                          textAlign: 'right',
                          paddingRight: 10,
                          fontFamily: 'Poppins-Regular',
                          fontSize: 11,
                          color: '#828282'
                        }}>
                        {moment(item.COMMENT_CREATED_DATETIME).format(
                          'DD MMM YYYY,    h:mm A',
                        )}
                        {/* 29 Nov 2022, 10.54 AM */}
                      </Text>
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
  