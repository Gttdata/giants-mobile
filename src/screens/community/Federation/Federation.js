import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { withTheme , useTheme } from 'react-native-paper';
import React, {useCallback, useState} from 'react';
import Header2 from '../../../components/Header2';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Fontisto from 'react-native-vector-icons/Fontisto';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
} from '../../../constants/Constants';
import {Spacer} from '../../../components/Spacer';
import {apiCallPost} from '../../../services/Services';
import {FlatList} from 'react-native';
import {useEffect} from 'react';
import {TouchableOpacity} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {setCompleteBOD} from '../../../redux/features/userDataSlice';
import EditFederation from './EditFederation';
import { setFederationArray } from '../../../redux/features/federation/federation_BOD_data';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';

const ICON_SIZE = 20;
const Federation = ({ theme, navigation}) => {
  const colors = theme.colors;
  const dispatch = useDispatch();
  const data = useSelector(state => state.federation.federationArray);
  // const reduxState = useSelector(state => state.user.shouldFedCouncilListUpdate);
  // const reduxxx = useSelector(state => state.user);
  // console.log("\n\n\n\nreduxState",reduxState);
  // console.log("\n\n\n\nreduxxxxxxxx",reduxxx);

  const [searchText, setSearchText] = useState('');
  // const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);
  const [fedEditModal, setFedEditModal] = useState({visible: false, item: null});
  const [loggedInUserDetails, setLoggedInUserDetails] = useState({});

  // useEffect(() => {
  //   getUserDetails();
  //   getFed();
  // }, []);

  useFocusEffect(
    useCallback(() => {
      console.log('\n\n\n\nin focus');
      getUserDetails();
      getFed();
    }, []),
  );

  const getFed = async searchText => {
    try {
      setLoader(true);
      let filter = '';
      if (searchText) {
        filter = ` AND (NAME like '%${searchText}%')`;
      }

      const res = await apiCallPost('api/federation/getTilesFederationCount', {
        filter: filter,
      });

      console.log('fed res', res);
      if (res.code === 200) {
        // setData(res.data);  
        dispatch(setFederationArray(res.data));
      }
    } catch (error) {
      console.error('getFed method error in Federation.js', error);
    } finally {
      setLoader(false);
    }
  };

  const onSearch = async text => {
    setSearchText(text);
    getFed(text);
    // let res = await apiCallPost('api/member/get',{ 
    //   filter: ` AND (NAME like '%${text}%' OR MOBILE_NUMBER like '%${text}%' OR GENDER like '%${text}%' OR MARITAL_STATUS like '%${text}%' OR MEMBERSHIP_DATE like '%${text}%' OR FEDERATION_NAME like '%${text}%' OR UNIT_NAME like '%${text}%' OR GROUP_NAME like '%${text}%')`
    // });
    // console.log('search result',res);
    // setMember(res.data);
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
          <Text style={styles.groupNameStyle}>
            {/* Federation Name */}
            {item.NAME}
          </Text>

          {/* { global.userID == item.PRESIDENT  &&  <Feather
            onPress={() => {
              setFedEditModal({visible: true, item: item});
              // navigation.push('CommunityEditMember', {item, from: 'editMember'});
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
          {item.SHORT_NAME != null &&
            item.SHORT_NAME != ' ' &&
            item.SHORT_NAME != '' && (
              <View
                style={{
                  borderWidth: 0.7,
                  borderColor: '#000',
                  flexDirection: 'row',
                  borderRadius: BORDER_RADIUS - 4,
                }}>
                <Text style={styles.shortNameStyle}>
                  {/* FED_SH_NM */}
                  {item.SHORT_NAME}
                </Text>
              </View>
            )}
        </View>


        {/* Center Member Count */}
        <View style={{justifyContent: 'space-around', flexDirection: 'row'}}>
          <TouchableOpacity
            onPress={() => {
              // console.log("in grou itm",item); 
              // setEditUnitModal({visible: true, item: item});
              navigation.navigate('Community_Units', {
                item,
                fromWhichScreen: 'federation',
              });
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
            <Fontisto
              name="unity"
              size={ICON_SIZE}
              color={SECONDARY_COLOR}
              style={{marginRight: 0, paddingVertical: 5}}
            />
            <Text style={styles.mainTextStyle}>Units</Text>

            <Text style={styles.mainTextCountStyle}>
              {/* 14 */}
              {item.UNIT_COUNT}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              // console.log("in grou itm",item);
              // setEditUnitModal({visible: true, item: item});
              navigation.navigate('Community_Groups', {
                item,
                fromWhichScreen: 'federation',
              });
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
            <Text style={styles.mainTextStyle}>Groups</Text>

            <Text style={styles.mainTextCountStyle}>
              {/* 101 */}
              {item.GROUP_COUNT}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              // console.log("in grou itm",item);
              // setEditUnitModal({visible: true, item: item});
              navigation.navigate('CommunityMember', {
                item,
                fromWhichScreen: 'federation',
              });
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

            <Text style={styles.mainTextCountStyle}>
              {/* 25 */}
              {item.MEMBER_COUNT}
            </Text>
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
            <Text style={styles.countsStyle}>
              {/* 44 */}
              {item.POST_COUNT}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Posts</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              {/* 55 */}
              {item.MEETING_COUNT}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Meetings</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              {/* 11 */}
              {item.EVENT_COUNT}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Events</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              {item.CIRCULAR_COUNT}
              {/* 295 */}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Circulars</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              {/* 45 */}
              {item.PROJECT_COUNT}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Projects</Text>
          </View>
        </View>

        {/* Lower Buttons View */}

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
          }}>
          <TouchableOpacity
          style={{flexDirection: 'row', borderWidth: 1, borderColor: BOX_BORDER_COLOR, padding: 10, borderRadius: BORDER_RADIUS}}
             onPress={() => {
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
            }}>
            <Feather
              name="users"
              size={14}
              color="#82defa"
              style={{marginRight: 5}}
            />
            <Text style={styles.btnTextStyle}>Council</Text>
            <Feather
              onPress={() => {
                // navigation.push('CommunityEditMember', {item, from: 'editMember'});
              }}
              name="edit"
              size={14}
              color="#707070"
              style={{marginLeft: 5}}
            />
          </TouchableOpacity>
        </View>
      </View>
    ),
    [data],
  );

  const getUserDetails = async () => {
    const res = await AsyncStorage.getItem('GET_USER');
    console.log("\n\n\n\nresssss",res);
    console.log("resssss",res);
    console.log("resssss",res);
    console.log("resssss",res);
    if(res){
      let details = await JSON.parse(res);
      setLoggedInUserDetails(details);
    }
    // ("GET_USER", value);

  }



  return (
    <View style={{flex: 1, 
    // backgroundColor: '#fff',
    backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
    }}>
      <Header2
        title="Federation"
        onBack={() => {
          navigation.goBack();
        }}
      />

      {fedEditModal.visible && <EditFederation getFed={getFed} item={fedEditModal.item} onClose={() => {setFedEditModal({visible: false, item: null})}} />}

      <View style={{flex: 1}}>
        <View style={styles.searchViewStyle}>
          <TextInput
            placeholder="Seach Federation"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            value={searchText}
            onChangeText={e => {
              onSearch(e);
            }}
            style={{flex: 1, backgroundColor: '#fff', color: '#000'}}
          />
          {searchText.length >= 1 ? (
            <Entypo
              onPress={() => {
                setSearchText('');
                // getMembers();
              }}
              name="cross"
              size={20}
              style={{paddingLef: 7}}
            />
          ) : (
            <AntDesign name="search1" size={20} style={{paddingLef: 7}} />
          )}
        </View>

        {/* <Spacer /> */}

        {loader ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator size="small" color={PRIMARY_COLOR} />
          </View>
        ) : (
          <FlashList
          // <FlatList
            data={data}
            contentContainerStyle={{padding: 10}}
            estimatedItemSize={257}
            ItemSeparatorComponent={() => (
              <View style={{height: 10, width: '100%'}} />
            )}
            renderItem={renderItem}
          />
        )}

        {/* Federation */}
      </View>
    </View>
  );
};

export default withTheme(Federation);

const styles = StyleSheet.create({
  searchViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A9A9A9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginHorizontal: 10,
    marginTop: 10,
  },
  mainTextStyle: {
    paddingVertical: 10,
    marginRight: 8,
    marginLeft: 5,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 10,
    color: PRIMARY_TEXT_COLOR,
  },
  groupNameStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR,
  },
  mainTextCountStyle: {
    borderLeftColor: '#000',
    borderLeftWidth: 0.7,
    textAlignVertical: 'center',
    paddingVertical: 5,
    paddingLeft: 10,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 10,
    color: '#707070',
  },
  containerViewStyle: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS,
    elevation: 7,
  },
  shortNameStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    paddingHorizontal: 7,
    paddingVertical: 3,
    color: '#707070',
  },
  btnTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    color: SECONDARY_TEXT_COLOR,
  },
  countsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 11,
    textAlign: 'center',
    color: '#707070',
  },
  countsDetailsTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: SECONDARY_TEXT_COLOR,
  },
});
