import {ActivityIndicator, Image, StyleSheet, Text, View, TouchableOpacity, RefreshControl} from 'react-native';
import React, {useCallback, useRef, useState, useEffect} from 'react';
import Header2 from '../../components/Header2';
import {
  BACKGROUND_COLOR,
  BASE_URL,
  BORDER_RADIUS,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
  TIRNARY_TEXT_COLOR,
  windowHeight,
} from '../../constants/Constants';
import moment from 'moment';
import {apiCallPost} from '../../services/Services';
import {useFocusEffect} from '@react-navigation/native';
import {FlashList} from '@shopify/flash-list';
import {toast} from '../../global/GlobalFunctions';
import Lottie from 'lottie-react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ImageView from "react-native-image-viewing";
import RenderItem from './RenderItem';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { EventRegister } from 'react-native-event-listeners';

const Spacer = () => <View style={{height: 20, width: '100%'}} />;
const PAGE_SIZE = 10;

const Notifications = ({navigation}) => {
  const flatRef = useRef(null);
  const lastIndex = useRef(10);
  const isLoading = useRef(false);
  const currentIndex = useRef(1);

  const [data, setData] = useState([]);
  const [footerLoader, setFooterLoader] = useState(false);
  const [loader, setLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [imgVisible, setImgIsVisible] = useState({visible: false, data: [{uri: null}]});

  useFocusEffect(
    useCallback(() => {
      setBadgeCount();
      lastIndex.current = 10;
      currentIndex.current = 1;
      getNotifications();
    }, []),
  );

  useEffect(() => {
    console.log('in BLUR effect');
    const unsubscribe = navigation.addListener('blur', () => {
      setData([]);
      lastIndex.current = 10;
      currentIndex.current = 1;
      isLoading.current = false;
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const setBadgeCount = async () => {
    let cnt = await AsyncStorage.getItem('unreadNotiCount');
    if(cnt){
      await AsyncStorage.setItem('unreadNotiCount', 0 + "");
      EventRegister.emit('myCustomEventM5', 0);
      await AsyncStorage.removeItem('fromNoti');
      // setBadgeCount(0);
    }
  }

  const getNotifications = async () => {
    try {
      setLoader(true);
      let body = {
        FEDERATION_ID: global.homeFederationID,
        GROUP_ID: global.homeGroupID,
        MEMBER_ID: global.userID,
        UNIT_ID: global.homeUnitID,
        pageIndex: 1,
        pageSize: 10,
      };

      let res = await apiCallPost('api/notification/getNotifications', body);

      // console.log('res of notifi', res);
      if (res.code == 200) {
        lastIndex.current = Math.ceil(res.count / PAGE_SIZE);
        setData(res.data);
      } else {
        toast(res.message);
      }
    } catch (error) {
      console.error('getNotification error', error);
    } finally {
      setLoader(false);
    }
  };

  const loadMoreNotifications = async pageIndex => {
    try {
      setFooterLoader(true);
      let body = {
        FEDERATION_ID: global.homeFederationID,
        GROUP_ID: global.homeGroupID,
        MEMBER_ID: global.userID,
        UNIT_ID: global.homeUnitID,
        pageIndex: pageIndex,
        pageSize: 10,
      };

      let res = await apiCallPost('api/notification/getNotifications', body);

      console.log('loadMoreNotifications pageIndex', pageIndex);
      if (res.code == 200) {
        setData([...data, ...res.data]);
      } else {
        toast('We are facing some unknown issues');
      }
    } catch (error) {
      console.error('loadMoreNotification error', error);
    } finally {
      setFooterLoader(false);
    }
  };

  console.log('data length', data.length);

  const _onEndReached = () => {
    if (currentIndex.current >= lastIndex.current) return;

    if (isLoading.current) return;

    currentIndex.current = currentIndex.current + 1;
    loadMoreNotifications(currentIndex.current);
  };

  const ListFooterComponent = () => {
    if (footerLoader) {
      return <ActivityIndicator size="large" color={SECONDARY_COLOR} />;
    } else if (currentIndex.current >= lastIndex.current) {
      return (
        <View
          style={{
            elevation: 7,
            shadowColor: '#1890ff',
            borderRadius: BORDER_RADIUS,
            flexDirection: 'row',
            backgroundColor: '#fff',
            padding: 10,
            marginVertical: 20,
          }}>
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 12,
              color: TIRNARY_TEXT_COLOR,
              textAlign: 'center',
              flex: 1,
            }}>
            You have reached the End of the Notifications List
          </Text>

          <Ionicons
            name="arrow-up"
            size={24}
            color="#1890ff"
            onPress={() => {
              if (flatRef?.current != null) {
                flatRef.current.scrollToOffset({
                  x: 0,
                  y: 0,
                  animated: true,
                });
              }
            }}
          />
        </View>
      );
    }
  };

  const onRefresh  = async () => {
    setRefreshing(true);
    lastIndex.current = 10;
    currentIndex.current = 1;
    isLoading.current = false;
    await getNotifications();
    setRefreshing(false);
  }

  const _rendeItem = ({item, index}) => {
    return (
      <View
        style={{
          elevation: 9,
        //   shadowColor: '#1890ff',
          shadowColor: '#000',
          width: '100%',
          backgroundColor: '#fff',
          padding: 20,
          borderRadius: BORDER_RADIUS,
        }}>
        <Text style={styles.title}>{item.TITLE}</Text>
        <Text style={styles.desc}>{item.DESCRIPTION}</Text>

        {item.ATTACHMENT != '' ? (
            <TouchableOpacity 
            onPress={() => {
                setImgIsVisible({visible: true, data: [{uri: item.ATTACHMENT}]})
            }}
            >
          <Image
            source={{uri: item.ATTACHMENT}}
            style={{
              width: '100%',
              height: windowHeight * 0.35,
              marginVertical: 10,
              borderRadius: BORDER_RADIUS,
            }}
            resizeMode="contain"
          />
          </TouchableOpacity>
        ) : null}

        <Text style={styles.sender}>Sender: {item.NOTIFY_SENDER_NAME}</Text>
        <Text style={styles.time}>
          {moment(item.CREATED_MODIFIED_DATE).format('DD MMM YYYY, h:mm A')}
        </Text>
      </View>
    );
  };

  const _render = ({item, index}) => {
    return(
        <RenderItem item={item} setImgIsVisible={setImgIsVisible} />
    )
  }

  return (
    <View style={{flex: 1, backgroundColor: BACKGROUND_COLOR}}>
      <Header2
        onBack={() => {
          navigation.goBack();
        }}
        title="Notifications"
      />
      {/* <Image source={{uri: "https://giantsdemo.uvtechsoft.com:8928/static/notifications/N249688.png"}} style={{width: '100%', height: '100%'}} resizeMode="contain"  /> */}
      {/* <Text>Notifications</Text> */}

      <View style={{flex: 1}}>
        {loader ? (
          <Lottie
            source={require('../../assets/lottie/98432-loading.json')}
            style={{height: '100%', width: '100%', alignSelf: 'center'}}
            colorFilters={[
              {
                //   keypath: 'button',
                color: '#F00000',
              },
              {
                //   keypath: 'Sending Loader',
                color: '#F00000',
              },
            ]}
            autoPlay
            loop
          />
        ) : (
          <FlashList
            data={data}
            ref={flatRef}
            contentContainerStyle={{padding: 20}}
            estimatedItemSize={270}
            ItemSeparatorComponent={Spacer}
            onEndReachedThreshold={0.1}
            onEndReached={_onEndReached}
            ListFooterComponent={ListFooterComponent}
            refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
            // renderItem={_rendeItem}
            renderItem={_render}
          />
        )}
      </View>

      <ImageView
        images={imgVisible.data}
        imageIndex={0}
        visible={imgVisible.visible}
        onRequestClose={() => setImgIsVisible({ visible: false, data: [{uri: null}]})}
      />
    </View>
  );
};

export default Notifications;

const styles = StyleSheet.create({
  title: {fontFamily: 'Poppins-Bold', color: PRIMARY_TEXT_COLOR, fontSize: 12},
  desc: {
    fontFamily: 'Poppins-SemiBold',
    color: SECONDARY_TEXT_COLOR,
    fontSize: 10,
  },
  sender: {
    fontFamily: 'Poppins-Regular',
    color: TIRNARY_TEXT_COLOR,
    fontSize: 10,
    textTransform: 'capitalize',
    textAlign: 'right',
  },
  time: {
    fontFamily: 'Poppins-Medium',
    color: TIRNARY_TEXT_COLOR,
    fontSize: 11,
    textAlign: 'right',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 45,
    paddingHorizontal: 25,
    width: '100%',
    marginVertical: 10,
  },
  elevation: {
    elevation: 20,
    shadowColor: '#52006A',
  },
});
