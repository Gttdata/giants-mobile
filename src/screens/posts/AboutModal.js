import {StyleSheet, Text, View, Modal, Image} from 'react-native';
import React, {useEffect, useState, useCallback, useRef} from 'react';
import {apiCallPost} from '../../services/Services';
import Header2 from '../../components/Header2';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {
  BASE_URL,
  windowWidth,
  windowHeight,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PAGE_SIZE,
  PRIMARY_COLOR,
} from '../../constants/Constants';
import moment from 'moment';
// import RenderItem from './RenderItem';
import {RefreshControl} from 'react-native';
import {FlatList} from 'react-native';
import {ActivityIndicator} from 'react-native';
import AboutRenderItem from './AboutRenderItem';
import ImageView from 'react-native-image-viewing';
import Lottie from 'lottie-react-native';
import {FlashList} from '@shopify/flash-list';
import NestedAboutRenderItem from './NestedAboutRenderItem';
import {ScrollView} from 'react-native';
import { TouchableOpacity } from 'react-native';
import HtmlToNativeView from '../../components/HtmlToNativeView';

const AboutModal = ({
  ID,
  onClose,
  imageView,
  setImageView,
  imageData,
  setImageData,
}) => {
  const flatRef = useRef();
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [readDescModal, setReadDescModal] = useState({
    visible: false,
    text: null,
  });

  const [loader, setLoader] = useState(false);
  const [userData, setUserData] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const [footerLoader, setFooterLoader] = useState(false);

  const [data, setData] = useState([]);

  const [add1, setAdd1] = useState('');
  const [add2, setAdd2] = useState('');


  useEffect(() => {
    getData();
    getPosts();
  }, []);

  const getData = async () => {
    try {
      setLoader(true);

      const res = await apiCallPost('api/member/get', {
        filter: ` AND ID=${ID}`,
      });

      console.log('res user', res);
      if(res.code == 200){
        setUserData(res.data[0]);
        let ad1 = "";
        let ad2 = "";
        res.data[0]?.ADDRESS1 ? res.data[0]?.ADDRESS1.replace(/\n/g,'') : ad1="";
        res.data[0]?.ADDRESS2 ? res.data[0]?.ADDRESS2.replace(/\n/g,'') : ad1="";
        //  ad1 = res.data[0]?.ADDRESS1.replace(/\n/g,'');
        //  ad2 = res.data[0]?.ADDRESS2.replace(/\n/g,'');
        console.log('ad1',ad1);
        console.log('ad1',ad1.length);
        if(ad1.length != 0){
          ad1 = ad1.trim();
          ad2 = ad2.trim();
        }

        setAdd1(ad1);
        setAdd2(ad2);

      }else {

      }
    } catch (e) {
      console.warn('getData error', e);
    } finally {
      if (data.length != 0) setLoader(false);
    }
  };

  const getPosts = async () => {
    try {
      //   if (pageIndex === 1) {
      //     setLoader(true);
      //   } else {
      //     setFooterLoader(true);
      //   }

      isLoadingRef.current = true;
      pageIndexRef.current = 1;

      let body = {
        // filter:' AND MEMBER_ID='+ID ,
        filter:
          ' AND MEMBER_ID=' +
          ID +
          ` AND ((IS_DELETED=0 AND MEMBER_ID=${global.userID}) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='P') OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='G' AND find_in_set('${global.homeGroupID}',TYPE_ID)) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='U' AND find_in_set('${global.homeUnitID}',TYPE_ID)) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='F' AND find_in_set('${global.homeFederationID}',TYPE_ID)))`,
        // pageIndex: pageIndex,  global.homeGroupID
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        memberId: global.userID,
        sortKey: 'POST_CREATED_DATETIME',
        sortValue: 'desc',
      };

      let res = await apiCallPost('api/post/getUser', body);

      if (res.code === 200) {
        let postArray = doIt(res.data);
        setData(postArray);
        isLoadingRef.current = false;
        let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
        lastPageIndexRef.current = lastPageNumber;
        return;
      }
    } catch (error) {
      console.warn('get posts call error', error);
    } finally {
      // if(userData != null)
      setLoader(false);

      setFooterLoader(false);
    }
  };

  const doIt = arr => {
    let postArray = [];
    arr.forEach(item => {
      let refinedImages = [];
      let images = [
        {uri: item.IMAGE_URL1},
        {uri: item.IMAGE_URL2},
        {uri: item.IMAGE_URL3},
      ];
      for (let i = 0; i < images.length; i++) {
        if (images[i] && images[i].uri?.trim() == '') {
        } else {
          refinedImages.push({
            uri: BASE_URL + 'static/postImages/' + images[i].uri,
          });
        }
      }

      postArray.push({
        ...item,
        images: refinedImages,
      });
    });

    return postArray;
  };

  const loadMorePosts = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;

    let res = await apiCallPost('api/post/getUser', {
      filter:
        ' AND MEMBER_ID=' +
        ID +
        ` AND ((IS_DELETED=0 AND MEMBER_ID=${global.userID}) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='P') OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='G' AND find_in_set('${global.homeGroupID}',TYPE_ID)) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='U' AND find_in_set('${global.homeUnitID}',TYPE_ID)) OR (IS_DELETED=0 AND POST_STATUS='P' AND POST_TYPE='F' AND find_in_set('${global.homeFederationID}',TYPE_ID)))`,
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      memberId: global.userID,
      sortKey: 'POST_CREATED_DATETIME',
      sortValue: 'desc',
    });

    let postArray = doIt(res.data);
    let arr = [...data, ...postArray];
    setData(arr);
    isLoadingRef.current = false;
    setFooterLoader(false);
  };

  const onRefresh = () => {
    // console.log("refreshing called");
    setRefreshing(true);
    setTimeout(() => {
      getData();
      setRefreshing(false);
    }, 700);
  };

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMorePosts(pageIndexRef.current);
    }
  };

  const ListFooterComponent = useCallback(
    () =>
      footerLoader ? (
        <View style={styles.footerStyle}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        <View
          style={{
            width: '100%',
            alignItems: 'flex-end',
            padding: 20,
          }}>
          <FontAwesome5
            name="arrow-up"
            size={26}
            color={PRIMARY_COLOR}
            style={styles.goToUpBtnStyle}
            onPress={() =>
              flatRef.current.scrollToOffset({
                x: 0,
                y: 0,
                animated: true,
              })
            }
          />
        </View>
      ),
    [footerLoader],
  );

  const _render = useCallback(
    ({item, index}) => {
      if (
        item.POST_CREATED_MEMBER_ID != null &&
        item.POST_CREATED_MEMBER_ID != 0
      ) {
        return (
          <NestedAboutRenderItem
            item={item}
            index={index}
            setImageData={setImageData}
            setImageView={setImageView}
            setReadDescModal={setReadDescModal}
          />
        );
      } else
        return (
          <AboutRenderItem
            item={item}
            index={index}
            setImageData={setImageData}
            setImageView={setImageView}
            setReadDescModal={setReadDescModal}
            // onPress={() => {setReadDescModal({visible: true, text: item.DESCRIPTION})}}
          />
        );
    },
    [data],
  );

  const ListHeaderComponent = () => (
    <View style={{width: '100%', paddingVertical: 10}}>
      <View
        style={{
          elevation: 7,
          marginHorizontal: 10,
          borderRadius: BORDER_RADIUS,
          overflow: 'hidden',
          borderColor: 'green',
          borderRadius: BORDER_RADIUS,
        }}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            padding: 20,
            backgroundColor: '#fff',
            borderBottomWidth: 1,
            borderBottomColor: BOX_BORDER_COLOR,
          }}>
          <View
            style={{
              width: '100%',
              flex: 1.25,
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
              marginRight: 18,
            }}>
            <Image
              source={
                userData && userData.PROFILE_IMAGE
                  ? {
                      uri: `${BASE_URL}static/profileImage/${userData.PROFILE_IMAGE}`,
                    }
                  : require('../../assets/Avataar.jpg')
              }
              style={{
                width: '100%',
                height: windowHeight * 0.15,
                borderRadius: BORDER_RADIUS,
              }}
              resizeMode="cover"
            />
          </View>

          <View
            style={{
              flex: 3,
              justifyContent: 'space-between',
              paddingLeft: 4,
            }}>
            <Text style={styles.name}>{userData && userData.NAME}</Text>
            <Text style={styles.designation}>
              {userData && userData.MEMBER_ROLE}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}>
              <Ionicons
                name="globe-outline"
                size={20}
                color={SECONDARY_COLOR}
                style={{marginRight: 4}}
              />
              <Text style={styles.community1}>
                {userData && userData.FEDERATION_NAME}
              </Text>
            </View>

            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}>
              <Fontisto
                name="unity"
                size={18}
                color={SECONDARY_COLOR}
                style={{marginRight: 4}}
              />
              <Text style={styles.community2}>
                {userData && userData.UNIT_NAME}
              </Text>
            </View>

{     userData &&    userData?.GROUP_NAME   &&     <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}>
              <Feather
                name="users"
                size={14}
                color="#82defa"
                style={{marginHorizontal: 4}}
              />
              <Text style={styles.community3}>
                {userData && userData.GROUP_NAME}
              </Text>
            </View>}

{   userData &&    userData?.EMAIL_ID   &&      <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}>
              <Fontisto
                name="email"
                size={14}
                color="#FF7A7A"
                style={{marginHorizontal: 5}}
              />
              <Text style={styles.community3}>
                {userData && userData.EMAIL_ID}
              </Text>
            </View>}

 {   userData &&    userData?.MOBILE_NUMBER   &&    <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}>
              <Entypo
                name="mobile"
                size={14}
                color="#FF7A7A"
                style={{marginHorizontal: 5}}
              />
              <Text style={styles.community3}>
                {userData && userData.MOBILE_NUMBER}
              </Text>
            </View>}
 {   userData &&    userData?.BUSSINESS_EMAIL   &&       <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}>
              <Fontisto
                name="email"
                size={14}
                color="#FF7A7A"
                style={{marginHorizontal: 5}}
              />
              <Text style={styles.community3}>
                {userData && userData.BUSSINESS_EMAIL}
              </Text>
            </View>}

{  userData &&    userData?.COMMUNICATION_MOBILE_NUMBER  &&      <View
              style={{
                flexDirection: 'row',
                justifyContent: 'flex-start',
              }}>
              <Entypo
                name="mobile"
                size={14}
                color="#FF7A7A"
                style={{marginHorizontal: 5}}
              />
              <Text style={styles.community3}>
                {userData && userData.COMMUNICATION_MOBILE_NUMBER}
              </Text>
            </View>}
          </View>
        </View>

        <View
          style={{
            width: '100%',
            padding: 20,
            backgroundColor: '#fff',
          }}>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.detailLeft}>Gender</Text>
            <Text style={styles.detailRight}>
              : {userData && userData?.GENDER == 'M' ? "Male" : userData?.GENDER == 'F' ? "Female" : ''}
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.detailLeft}>Date of Birth</Text>
            <Text style={styles.detailRight}>
              :{' '}
              {userData &&
                userData.DOB &&
                moment(userData.DOB).format('DD MMM YYYY')}
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.detailLeft}>Marital Status</Text>
            <Text style={styles.detailRight}>
              : {userData && userData?.MARITAL_STATUS == "M" ? "Married" : userData?.MARITAL_STATUS == "U" ? "Single" : userData?.MARITAL_STATUS == "W" ? "Widowed" : userData?.MARITAL_STATUS == "D" ? "Divorced" : userData?.MARITAL_STATUS == "S" ? "Separated" : "" } 
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.detailLeft}>Address</Text>

            <Text style={styles.detailRight}>
              : {userData ?`${add1} ${add2}` : null} 
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.detailLeft}>City</Text>
            <Text style={styles.detailRight}>
              : {userData && userData.CITY}
            </Text>
          </View>
          <View style={{flexDirection: 'row'}}>
            <Text style={styles.detailLeft}>Pincode</Text>
            <Text style={styles.detailRight}>
              : {userData && userData.PINCODE}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1}}>
        <Header2 title={'Profile'} onBack={onClose} />
        <View style={{flex: 1}}>
          {/* Image Tile Design */}

          {/* Post Tile Design */}

          {/* <FlashList */}

          {loader ? (
            <View
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <Lottie
                source={require('../../assets/lottie/98432-loading.json')}
                style={{height: 300, width: 300, alignSelf: 'center'}}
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
            </View>
          ) : (
            <FlashList
              data={data}
              ref={flatRef}
              // estimatedItemSize={450}
              // getItemLayout={(data, index) => ({
              //   length: 563, offset: (563*index)+10, index
              // })}
              showsVerticalScrollIndicator={false}
              keyExtractor={(_, index) => `keys_${index}`}
              initialNumToRender={7}
              ListHeaderComponent={ListHeaderComponent}
              ListFooterComponent={ListFooterComponent}
              contentContainerStyle={{paddingBottom: 60}}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.1}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              // renderItem={_renderItem}
              renderItem={_render}
            />
          )}
        </View>

        {readDescModal.visible && (
          <RenderText
            text={readDescModal.text}
            onBack={() =>
              setReadDescModal({visible: false, text: readDescModal.text})
            }
          />
        )}

        {imageView && (
          <View style={{flex: 1, width: '100%', height: '100%'}}>
            <ImageView
              images={imageData}
              imageIndex={0}
              visible={true}
              presentationStyle="overFullScreen"
              backgroundColor="#000"
              onRequestClose={() => {
                setImageData([]);
                setImageView(false);
              }}
            />
          </View>
        )}
      </View>
    </Modal>
  );
};

export default AboutModal;

const styles = StyleSheet.create({
  name: {
    fontFamily: 'Poppins-Bold',
    color: PRIMARY_TEXT_COLOR,
    fontSize: 14,
    width: '100%',
  },
  designation: {
    fontFamily: 'Poppins-SemiBold',
    color: '#545350',
    width: '100%',
    fontSize: 13,
  },
  community1: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: SECONDARY_TEXT_COLOR,
    flex: 1,
  },
  community2: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: SECONDARY_TEXT_COLOR,
    // backgroundColor: 'yellow',
    flex: 1,
  },
  community3: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: SECONDARY_TEXT_COLOR,
    // backgroundColor: 'yellow',
    flex: 1,
  },
  detailLeft: {
    flex: 3.5,
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: SECONDARY_TEXT_COLOR,
  },
  detailRight: {
    flex: 6.5,
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: SECONDARY_TEXT_COLOR,
  },
});

const RenderText = ({text, onBack}) => {
  return (
    <Modal visible={true} onRequestClose={onBack} transparent>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#33333370',
        }}>
        <View
          style={{
            width: '90%',
            height: windowHeight * 0.5,
            backgroundColor: '#fff',
            padding: 6
          }}>
            <View style={{flexDirection: 'row', padding: 6, justifyContent: 'space-between',borderBottomColor: BOX_BORDER_COLOR, borderBottomWidth: 1}}>
              <Text style={{fontFamily: 'Poppins-SemiBold', color: PRIMARY_TEXT_COLOR, fontSize: 14, }}>Read Description</Text>

              <Entypo onPress={onBack} name='cross' size={24} color={'#000'} />
            </View>
          <ScrollView style={{height: '100%', width: '100%'}}>
            
            <HtmlToNativeView data={text} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
