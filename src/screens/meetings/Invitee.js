import {
  StyleSheet,
  Text,
  View,
  Modal,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  ScrollView,
  TextInput,
} from 'react-native';
import React, {useCallback, useState, useEffect} from 'react';
import {MultiSelect} from 'react-native-element-dropdown';
import {
  BACKGROUND_COLOR,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PLACEHOLDER_TEXT_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  windowWidth,
} from '../../constants/Constants';
import {Button} from 'react-native-elements';
import {apiCallPost} from '../../services/Services';
// import {storagemmkv} from '../../..';
// import {storagemmkv} from '../../../index';
import {storagemmkv} from '../../constants/Constants';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {toast} from '../../global/GlobalFunctions';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TopHeader = ({header, handleLeft, handleRight}) => {
  return (
    <View style={{flexDirection: 'row', padding: 8}}>
      <View
        style={{
          flex: 1,
          borderRadius: BORDER_RADIUS,
          overflow: 'hidden',
          flexDirection: 'row',
          borderWidth: 1,
          borderColor: '#1890ff',
        }}>
        <TouchableOpacity
          onPress={handleLeft}
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 7,
            backgroundColor: header == 1 ? '#1890ff' : '#fff',
          }}>
          <Text
            style={{
              color: header == 1 ? '#fff' : '#1890ff',
              fontFamily: 'Poppins-SemiBold',
            }}>
            Find Invities
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={handleRight}
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 7,
            backgroundColor: header == 2 ? '#1890ff' : '#fff',
          }}>
          <Text
            style={{
              color: header == 2 ? '#fff' : '#1890ff',
              fontFamily: 'Poppins-SemiBold',
            }}>
            Invite
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const Invitee = ({_getMeetings, item, onClose}) => {
  const [header, setHeader] = useState(1);
  const [selectedFed, setSelectedFed] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);
  const [selectedPosts, setSelectedPosts] = useState([]);

  const [rightSideMembers, setRightSideMembers] = useState([]);

  const [fedData, setFedData] = useState([]);
  const [unitsData, setUnitsData] = useState([]);
  const [groupsData, setGroupsData] = useState([]);
  const [postsData, setPostsData] = useState([]);
  const [members, setMembers] = useState([]);

  const [searchData, setSearchData] = useState([]);
  const [searchText, setSearchText] = useState('');

  const [unitLoader, setUnitLoader] = useState(false);
  const [groupLoader, setGroupLoader] = useState(false);
  const [postLoader, setPostLoader] = useState(false);
  const [applyLoader, setApplyLoader] = useState(false);


  useEffect(() => {
    if(item.IS_HOSTED == 1 && item.HOSTING_LEVEL == 'F'){
      getFederation();
    }else if(item.IS_HOSTED == 1 && item.HOSTING_LEVEL == 'U'){
      getUnitsIfHosted();
    }else {
    getUnits();
    getGroups();
    getPosts();
    }

  }, []);

  const getFederation = async () => {
    try {
      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }
      // console.log('resMemAsy', memberGetUser);
      console.log('item.FEDE_ID_TO)')
      // let body = {
      //   filter:  ` AND STATUS=1 AND ID=${item.FEDERATION_ID_TO_SHOW}`
      // }
      let body = {
        filter:  ` AND STATUS=1 AND ID=${memberGetUser.FEDERATION_ID}`
      }

      let res = await apiCallPost('api/federation/get',body);
console.log('res of getFed',res);
      if(res.code == 200){
        setFedData(res.data);
      }
      
    } catch (error) {
      console.warn('getFederatin error',error);
    }

  }
  const getUnitsIfHosted = async () => {
    try {
      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }
      // let body = {
      //   filter:  ` AND STATUS=1 AND ID=${item.UNIT_ID_TO_SHOW}`
      // }
      let body = {
        filter:  ` AND STATUS=1 AND ID=${memberGetUser.UNIT_ID}`
      }

      let res = await apiCallPost('api/unit/get',body);

      if(res.code == 200){
        setUnitsData(res.data);
      }
      
    } catch (error) {
      console.warn('getUnitsIfHosted error',error);
    }

  }

  const getUnits = useCallback(async () => {
    try {
      setUnitLoader(true);

      let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
      let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
      let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
      let homeUnitID = storagemmkv.getNumber('homeUnitID');

      var federationFilter = '';

      if (FEDERATION_ID != 0) {
        federationFilter = ' AND FEDERATION_ID=' + FEDERATION_ID;
      }

      var unitFilter = '';

      if (UNIT_ID != 0) {
        unitFilter = ' AND ID=' + UNIT_ID;
      }

      var groupFilter = '';

      if (GROUP_ID != 0) {
        groupFilter =
          ' AND ID=(SELECT UNIT_ID FROM group_master WHERE ID=' +
          GROUP_ID +
          ')';
      }

      var homeUnitFilter = '';

      if (FEDERATION_ID == 0 && UNIT_ID == 0 && GROUP_ID == 0) {
        homeUnitFilter = ' AND ID=' + homeUnitID;
      }

      //" AND STATUS=1" + federationFilter + unitFilter + groupFilter + homeUnitFilter

      let body = {
        filter: ` AND STATUS=1${federationFilter}${unitFilter}${groupFilter}${homeUnitFilter}`,
      };
      let res = await apiCallPost('api/unit/get', body);
      console.log('unit res',res.code);
      console.log('unit res',res.count);
      if (res.code == 200) {
        setUnitsData(res.data);
      }
    } catch (error) {
      console.warn('getUnits error', error);
    } finally {
      setUnitLoader(false);
    }
  }, [unitsData]);

  const getGroups = useCallback(async unitsID => {
    try {
      setGroupLoader(true);
      let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
      let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
      let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
      let homeGroupID = storagemmkv.getNumber('homeGroupID');

      let federationFilter = '';

      if (FEDERATION_ID != 0) {
        federationFilter = ' AND FEDERATION_ID=' + FEDERATION_ID;
      }

      let unitFilter = '';

      if (UNIT_ID != 0) {
        unitFilter = ' AND UNIT_ID=' + UNIT_ID;
      }

      let groupFilter = '';

      if (GROUP_ID != 0) {
        groupFilter = ' AND ID=' + GROUP_ID;
      }

      let homeGroupFilter = '';

      if (FEDERATION_ID == 0 && UNIT_ID == 0 && GROUP_ID == 0) {
        homeGroupFilter = ' AND ID=' + homeGroupID;
      }

      let filter = ` AND STATUS=1${federationFilter}${unitFilter}${groupFilter}${homeGroupFilter}`;

      if (unitsID != undefined && unitsID != null) {
        filter = ` AND STATUS=1${federationFilter}${unitFilter}${groupFilter}${homeGroupFilter} AND UNIT_ID IN (${unitsID})`;
      }
      let body = {
        filter: filter,
      };
      let res = await apiCallPost('api/group/get', body);
      console.log('group res',res.code);
      console.log('group res',res.count);
      if (res.code == 200) {
        setGroupsData(res.data);
      }
    } catch (error) {
      console.warn('getGroups error', error);
    } finally {
      setGroupLoader(false);
    }
  }, []);

  const getPosts = useCallback(async () => {
    try {
      setPostLoader(true);
      let body = {
        filter: ` AND STATUS=1 AND PARENT_ROLE_ID != 0`,
      };

      let res = await apiCallPost('api/role/get', body);
      if (res.code == 200) {
        setPostsData(res.data);
      }
    } catch (error) {
      console.warn('getGroups error', error);
    } finally {
      setPostLoader(false);
    }
  }, []);

  const getMembers = async () => {
    try {
      let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
      let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
      let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
      let homeFederationID = storagemmkv.getNumber('homeFederationID');

      let memberGetUser = null;
      const resMemAsy = await AsyncStorage.getItem('GET_USER');
      if (resMemAsy) {
        let parsed = await JSON.parse(resMemAsy);
        memberGetUser = parsed;
      }

      let ifIsHostedThenFilter = '';
      if(item.IS_HOSTED == 1){
        if(item.HOSTING_LEVEL == 'F'){
          ifIsHostedThenFilter = ` AND ACTIVE_STATUS='A' AND FEDERATION_ID IN (${memberGetUser.FEDERATION_ID})`;
        }else{
          ifIsHostedThenFilter = ` AND ACTIVE_STATUS='A' AND UNIT_ID IN (${memberGetUser.UNIT_ID})`;
        }
      }


      let newFilter = '';

      if(FEDERATION_ID){
        newFilter = ` AND ACTIVE_STATUS='A' AND FEDERATION_ID=${FEDERATION_ID}`;
      }else if(UNIT_ID){
        newFilter = ` AND ACTIVE_STATUS='A' AND UNIT_ID=${UNIT_ID}`;
      }else if(GROUP_ID){
        newFilter = ` AND ACTIVE_STATUS='A' AND GROUP_ID=${GROUP_ID}`;
      }

      setApplyLoader(true);
      let stringify = selectedPosts.map(item => item + '');

      let postString = '';
      for (let i = 0; i < stringify.length; i++) {
        if (i == 0) {
          // postString = postString + stringify[i]
          postString = postString + `'${stringify[i]}'`;
          continue;
        }

        // if(i == stringify.length - 1){

        //     // postString = postString + ',' + stringify[i];
        //     postString = postString = `, '${stringify[i]}'`;
        //     // continue;
        //     break;
        // }

        // postString = postString + ',' +stringify[i] + ',';
        postString = postString + `, '${stringify[i]}'`;
      }

      // if(FEDERATION_ID != 0 || UNIT_ID != 0){
      //   filter = ` AND STATUS=1 AND FEDERATION_ID=${storagemmkv.getNumber(
      //     'homeFederationID',
      //   )} AND UNIT_ID IN (${selectedUnits.join()}) AND GROUP_ID IN (${selectedGroups.join()}) AND MEMBER_ROLE IN (${postString})`
      // }

      // if(GROUP_ID != 0){
      //   filter = ` AND STATUS=1 AND FEDERATION_ID=${storagemmkv.getNumber(
      //     'homeFederationID',
      //   )} AND GROUP_ID IN (${selectedGroups.join()}) AND MEMBER_ROLE IN (${postString})`
      // }


      // let unitid = selectedUnits.join();
      // let groupid = selectedGroups.join();
      let MEMBER_ROLE = selectedPosts.length == 0 ? '' :  ` AND MEMBER_ROLE IN (${postString})`
      // let normalfil = ` AND STATUS=1 AND FEDERATION_ID=${homeFederationID} ${unitid.length == 0 ? `` : ` AND UNIT_ID IN (${unitid})`} AND GROUP_ID IN (${groupid}) ${MEMBER_ROLE}`;

      let updatedFilter = newFilter + " " + MEMBER_ROLE;
      let body = {
        // filter: ` AND STATUS=1 AND FEDERATION_ID=${storagemmkv.getNumber(      
        //   'homeFederationID',
        // )} AND UNIT_ID IN (${unitid}) AND GROUP_ID IN (${groupid}) AND MEMBER_ROLE IN (${postString})`,
        filter: item.IS_HOSTED == 1 ? ifIsHostedThenFilter : updatedFilter ,
        sortKey: 'NAME',
        sortValue: 'asc',
      };

      console.log("getMemeber body",body);

      let res = await apiCallPost('api/member/get', body);
      
      console.log('getMembers', res.code);
      console.log('getMembers', res.count);
      if (res.code == 200) {
        setMembers(res.data);
        setHeader(2);
      }
    } catch ({error}) {
      console.warn('getMembers error', error);
    } finally {
      setApplyLoader(false);
    }
  };

  const handleLeft = useCallback(() => {
    setHeader(1);
  }, []);
  const handleRight = useCallback(() => {
    setHeader(2);
  }, []);

  const handleSearch = async e => {
    setSearchText(e);
    let newList = members.filter(item => {
      // return item;
      if (item?.NAME.toLowerCase().includes(e.toLowerCase())) {
        return true;
      }
    });


    setSearchData(newList);
  };

  const handleCrossBtn = () => {
    if (rightSideMembers.length == 0) {
      toast('Already Removed From List');
      return;
    }

    setRightSideMembers([]);
    toast('Removed All Successfully');
  };

  const handleAddBtn = () => {
    if (members.length == rightSideMembers.length) {
      toast('Already Selected All');
      return;
    }
    setRightSideMembers([...members]);
    toast('Selected All');
  };

  const handleSaveBtn = async () => {
    try {

      let mappedList = rightSideMembers.map((item) => {

        return({MEMBER_ID: item.ID, MEETING_ID: item.ID,P_A: 1})
         })


      let body = {
        CLIENT_ID: 1,
        IS_ATTENDANCE_MARKED: false,
        IS_INVITION_SEND: true,
        MEETING_ID: item.ID,
        data: mappedList
      };


      let res = await apiCallPost('api/groupMeetingAttendance/addBulk',body);
      console.log('body of addBull',body);
      console.log('res',res);
      if(res.code == 200){
        toast('Invite Mapped Successfully');
        _getMeetings();
        onClose();
      }else {
        toast(res?.message);
      }
    } catch (error) {
      console.error('handleSaveBtn', error);
    } finally {
      // onClose();
    }
  };
  // console.log('item',item);
  // console.log("FFFFFFFFFF");
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1}}>
        <TopHeader
          header={header}
          handleLeft={handleLeft}
          handleRight={handleRight}
        />

        {header == 1 ? (
          <View style={{flex: 1}}>
            <ScrollView style={{flex: 1}}>

            {( item.IS_HOSTED == 1 &&  global.memberRole == 'Federation President' ||
              global.memberRole == 'Unit Director') || (item.IS_HOSTED == 1 && item.HOSTING_LEVEL == 'F' ) ? (
                <View style={[styles.container, {paddingTop: 32}]}>
                  <Text>Federation</Text>
                  <View
                  //   style={styles.container}
                  >
                    {unitLoader ? (
                      <ActivityIndicator
                        size={'small'}
                        color={SECONDARY_COLOR}
                      />
                    ) : (
                      <MultiSelect
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        // search
                        data={fedData}
                        labelField="NAME"
                        valueField="ID"
                        placeholder="Select Federation"
                        searchPlaceholder="Search..."
                        value={selectedFed}
                        onChange={item => {
                          // setSelected(item);
                          setSelectedFed(item);
                          // let unitsID = item.join();

                          // let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
                          // if (UNIT_ID != 0) {
                          //   return;
                          // } else {
                          //   getGroups(unitsID);
                          // }
                        }}
                        selectedStyle={styles.selectedStyle}
                      />
                    )}
                  </View>
                </View>
              ) : null}


              {( item.IS_HOSTED != 1 &&  global.memberRole == 'Federation President' ||
              global.memberRole == 'Unit Director') || (item.IS_HOSTED == 1 && item.HOSTING_LEVEL == 'U' ) ? (
                <View style={[styles.container, {paddingTop: 32}]}>
                  <Text>Units</Text>
                  <View
                  //   style={styles.container}
                  >
                    {unitLoader ? (
                      <ActivityIndicator
                        size={'small'}
                        color={SECONDARY_COLOR}
                      />
                    ) : (
                      <MultiSelect
                        style={styles.dropdown}
                        placeholderStyle={styles.placeholderStyle}
                        selectedTextStyle={styles.selectedTextStyle}
                        inputSearchStyle={styles.inputSearchStyle}
                        iconStyle={styles.iconStyle}
                        search
                        data={unitsData}
                        labelField="NAME"
                        valueField="ID"
                        placeholder="Select Units"
                        searchPlaceholder="Search..."
                        value={selectedUnits}
                        onChange={item => {
                          // setSelected(item);
                          setSelectedUnits(item);
                          let unitsID = item.join();

                          let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
                          if (UNIT_ID != 0) {
                            return;
                          } else {
                            getGroups(unitsID);
                          }
                        }}
                        selectedStyle={styles.selectedStyle}
                      />
                    )}
                  </View>
                </View>
              ) : null}
{ item.IS_HOSTED != 1 ?             <View style={styles.container}>
                <Text>Groups</Text>
                <View
                //   style={styles.container}
                >
                  {groupLoader ? (
                    <ActivityIndicator size={'small'} color={SECONDARY_COLOR} />
                  ) : (
                    <MultiSelect
                      style={styles.dropdown}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      search
                      data={groupsData}
                      labelField="NAME"
                      valueField="ID"
                      placeholder="Select Groups"
                      searchPlaceholder="Search..."
                      value={selectedGroups}
                      onChange={item => {
                        setSelectedGroups(item);
                      }}
                      selectedStyle={styles.selectedStyle}
                    />
                  )}
                </View>
              </View> : null}
              { item.IS_HOSTED != 1 ? <View style={styles.container}>
                <Text>Posts</Text>
                <View
                //   style={styles.container}
                >
                  {postLoader ? (
                    <ActivityIndicator size={'small'} color={SECONDARY_COLOR} />
                  ) : (
                    <MultiSelect
                      style={styles.dropdown}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      search
                      data={postsData}
                      labelField="NAME"
                      valueField="NAME"
                      placeholder="Select Posts"
                      searchPlaceholder="Search..."
                      value={selectedPosts}
                      onChange={item => {
                        let stringify = item.map(item => item + '');
                        setSelectedPosts(stringify);
                      }}
                      selectedStyle={styles.selectedStyle}
                    />
                  )}
                </View>
              </View> : null}
            </ScrollView>

            <View
              style={{
                flexDirection: 'row',
                padding: 10,
                borderTopWidth: 1,
                borderTopColor: BOX_BORDER_COLOR,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              {applyLoader ? (
                <ActivityIndicator color="#1890ff" size="large" />
              ) : (
                <TouchableOpacity
                  onPress={getMembers}
                  style={{
                    flex: 1,
                    padding: 8,
                    backgroundColor: '#1890ff',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: BORDER_RADIUS,
                  }}>
                  <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
                    Apply
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ) : (
          <View style={{flex: 1}}>
            <View style={{padding: 10}}>
              <View
                style={{
                  flexDirection: 'row',
                  borderWidth: 1,
                  borderColor: BOX_BORDER_COLOR,
                  alignItems: 'center',
                  paddingHorizontal: 8,
                  borderRadius: BORDER_RADIUS,
                }}>
                <TextInput
                  placeholder="Search Member"
                  style={{flex: 1}}
                  value={searchText}
                  onChangeText={handleSearch}
                />
                <AntDesign
                  name="search1"
                  size={16}
                  color={PLACEHOLDER_TEXT_COLOR}
                />
              </View>
            </View>
            <ScrollView horizontal style={{flex: 1, flexDirection: 'row'}}>
              <View style={{width: windowWidth * 0.75}}>
                <View style={{padding: 10}}>
                  <View
                    style={[
                      styles.listHeaderSty,
                      {backgroundColor: BACKGROUND_COLOR},
                    ]}>
                    <Text
                      style={{
                        textAlign: 'center',
                        flex: 1,
                        fontFamily: 'Poppins-SemiBold',
                        color: '#333333',
                      }}>
                      Select Invities From
                    </Text>

                    <View
                      style={{
                        borderRadius: 30,
                        borderWidth: 1,
                        borderColor: '#333333',
                        padding: 4,
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginRight: 4
                      }}>
<Text style={{
                        textAlign: 'center',
                        flex: 1,
                        fontFamily: 'Poppins-Regular',
                        fontSize: 10,
                        color: '#333333',
                      }}>Count : {members.length}</Text>
                    </View>

                    <View
                      style={{
                        borderRadius: 30,
                        borderWidth: 2,
                        borderColor: '#333333',
                      }}>
                      <MaterialIcons
                        name="add"
                        onPress={handleAddBtn}
                        size={24}
                        color="#333333"
                      />
                    </View>
                  </View>
                </View>
                <FlatList
                  data={searchData.length >= 1 ? searchData : members}
                  style={{backgroundColor: '#fff'}}
                  contentContainerStyle={{padding: 10}}
                  // ListHeaderComponent={() => ()}
                  ItemSeparatorComponent={() => <View style={{height: 10}} />}
                  renderItem={({item, index}) => {
                    return (
                      <View
                        style={{
                          width: '100%',
                          backgroundColor: BACKGROUND_COLOR,
                          padding: 8,
                          borderRadius: BORDER_RADIUS,
                        }}>
                        <View style={{flexDirection: 'row'}}>
                          <Text
                            style={{
                              fontFamily: 'Poppins-Regular',
                              flex: 1,
                              fontSize: 12,
                            }}>
                            {item?.NAME}
                          </Text>
                          <Ionicons
                            onPress={() => {
                              if (searchData.length >= 1) {
                                setRightSideMembers(prevList => {
                                  let shouldAdd = true;
                                  for (let i = 0; i < prevList.length; i++) {
                                    if (item.ID == prevList[i].ID) {
                                      toast('Invitee Already Selected');
                                      shouldAdd = false;
                                      break;
                                    }
                                  }

                                  if (shouldAdd) {
                                    let newList = [item, ...prevList];
                                    return newList;
                                  } else if (shouldAdd == false) {
                                    return prevList;
                                  }
                                });

                                return;
                              }

                              setRightSideMembers(prevList => {
                                let shouldAdd = true;
                                for (let i = 0; i < prevList.length; i++) {
                                  if (item.ID == prevList[i].ID) {
                                    toast('Invitee Already Selected');
                                    shouldAdd = false;
                                    break;
                                  }
                                }

                                if (shouldAdd) {
                                  let newList = [item, ...prevList];
                                  return newList;
                                } else if (shouldAdd == false) {
                                  return prevList;
                                }
                              });
                            }}
                            name="person-add-outline"
                            size={20}
                            color="#000"
                          />
                        </View>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Regular',
                            flex: 1,
                            fontSize: 12,
                          }}>
                          {item?.MOBILE_NUMBER}
                        </Text>
                      </View>
                    );
                  }}
                />
              </View>
              {/* Divider */}

              <View style={{width: windowWidth * 0.75}}>
                <View style={{padding: 10}}>
                  <View
                    style={[
                      styles.listHeaderSty,
                      {backgroundColor: SECONDARY_COLOR},
                    ]}>
                    <Text
                      style={{
                        textAlign: 'center',
                        color: '#000',
                        flex: 1,
                        fontFamily: 'Poppins-SemiBold',
                        color: '#333333',
                      }}>
                      Selected Invities
                    </Text>

                    <View
                      style={{
                        borderRadius: 30,
                        borderWidth: 1,
                        borderColor: '#333333',
                        padding: 4,
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginRight: 4
                      }}>
                      <Text style={{
                        textAlign: 'center',
                        flex: 1,
                        fontFamily: 'Poppins-Regular',
                        fontSize: 10,
                        color: '#333333',
                      }}>Count : {rightSideMembers.length}</Text>
                    </View>

                    <View
                      style={{
                        borderRadius: 30,
                        borderWidth: 2,
                        borderColor: '#333333',
                      }}>
                      <Entypo
                        name="cross"
                        onPress={handleCrossBtn}
                        size={24}
                        color="#333333"
                      />
                    </View>
                  </View>
                </View>

                <FlatList
                  data={rightSideMembers}
                  style={{backgroundColor: '#fff'}}
                  contentContainerStyle={{padding: 10}}
                  // ListHeaderComponent={() => ()}
                  ItemSeparatorComponent={() => <View style={{height: 10}} />}
                  renderItem={({item, index}) => {
                    return (
                      <View
                        style={{
                          width: '100%',
                          backgroundColor: SECONDARY_COLOR,
                          padding: 8,
                          borderRadius: BORDER_RADIUS,
                        }}>
                        <View style={{flexDirection: 'row'}}>
                          <Text
                            style={{
                              fontFamily: 'Poppins-Regular',
                              flex: 1,
                              fontSize: 12,
                            }}>
                            {item.NAME}
                          </Text>
                          <Ionicons
                            onPress={() => {
                              setRightSideMembers(prevList => {
                                let updatedList = prevList.filter(
                                  elem => elem.ID != item.ID,
                                );

                                return updatedList;
                              });
                            }}
                            name="person-remove-outline"
                            size={20}
                            color="#000"
                          />
                        </View>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Regular',
                            flex: 1,
                            fontSize: 12,
                          }}>
                          {item.MOBILE_NUMBER}
                        </Text>
                      </View>
                    );
                  }}
                />
              </View>
            </ScrollView>
          </View>
        )}

        {header == 2 && (
          <View
            style={{
              flexDirection: 'row',
              padding: 8,
              borderTopColor: 'gray',
              borderTopWidth: 1,
            }}>
            <TouchableOpacity
            onPress={onClose}
              style={{
                padding: 8,
                backgroundColor: '#fff',
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                marginRight: 8,
                borderRadius: BORDER_RADIUS,
                borderWidth: 1,
                borderColor: '#1890ff',
              }}>
              <Text style={{fontFamily: 'Poppins-Regular', color: '#1890ff'}}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
            onPress={handleSaveBtn}
              style={{
                padding: 8,
                backgroundColor: '#1890ff',
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                borderRadius: BORDER_RADIUS,
              }}>
              <Text style={{fontFamily: 'Poppins-Regular', color: '#fff'}}>
                Save
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </Modal>
  );
};

export default Invitee;

const styles = StyleSheet.create({
  container: {padding: 16},
  dropdown: {
    height: 50,
    backgroundColor: 'transparent',
    //   borderBottomColor: 'gray',
    //   borderBottomWidth: 0.5,
    borderWidth: 0.5,
    borderColor: 'gray',
    padding: 7,
    borderRadius: BORDER_RADIUS,
  },
  placeholderStyle: {
    fontSize: 16,
    //   color: PRIMARY_TEXT_COLOR
    color: 'gray',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  icon: {
    marginRight: 5,
  },
  selectedStyle: {
    borderRadius: 12,
    //   backgroundColor: SECONDARY_COLOR
  },
  listHeaderSty: {
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS,
    padding: 8,
  },
});
