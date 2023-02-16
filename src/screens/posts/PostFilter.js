import {
  StyleSheet,
  Text,
  View,
  Modal,
  Pressable,
  TextInput,
  TouchableOpacity,
  ScrollView,
  LogBox
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  deviceHeight,
  PRIMARY_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
} from '../../constants/Constants';
import {MultiSelect} from 'react-native-element-dropdown';
import {apiCallPost} from '../../services/Services';
import Entypo from 'react-native-vector-icons/Entypo';
import {FlatList} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
// import { ScrollView } from 'react-native-virtualized-view';

const PostFilter = ({
  fedList,
  selectedFed,
  setSelectedFed,
  selectedGroups,
  setSelectedGroups,
  selectedUnits,
  setSelectedUnits,
  selectedPostCreatedBy,
  setSelectedPostCreatedBy,
  selectedHashtags,
  setSelectedHashtags,
  getPosts,
  firstParam,
  date,
  setDate,
  onClose,
}) => {

  LogBox.ignoreLogs(['VirtualizedLists should never be nested inside plain ScrollViews with the same orientation because it can break windowing and other functionality - use another VirtualizedList-backed container instead.']);
  // LogBox.ignoreLogs('')
  const [dateVisible, setDateVisible] = useState({
    fromDate: false,
    toDate: false,
  });

  const [groupList, setGroupList] = useState([]);
  const [groupTextinput, setGroupTextinput] = useState('');
  const [unitList, setUnitList] = useState([]);
  const [unitTextinput, setUnitTextinput] = useState('');
  const [federList, setFederList] = useState([]);
  const [federTextinput, setFederTextinput] = useState('');
  const [postCreatedByTextinput, setPostCreatedByTextinput] = useState('');
  const [postCreatedByList, setPostCreatedByList] = useState([]);
  const [hashList, setHashList] = useState([]);
  const [hashTextinput, setHashTextinput] = useState('');

  const getGroups = async text => {
    try {
      let body = {
        filter: ` AND STATUS=1 AND NAME LIKE '%${text}%'`,
      };
      let res = await apiCallPost('api/group/get', body);

      if (res.code === 200) {
        setGroupList(res.data);
      }
    } catch (error) {
      console.error('get groups ', error);
    }
  };

  const getUnits = async text => {
    try {
      let body = {
        filter: ` AND STATUS=1 AND NAME LIKE '%${text}%'`,
      };
      let res = await apiCallPost('api/unit/get', body);

      if (res.code === 200) {
        setUnitList(res.data);
      }
    } catch (error) {
      console.error('get groups ', error);
    }
  };

  const getFederations = async text => {
    try {
      let body = {
        filter: ` AND STATUS=1 AND NAME LIKE '%${text}%'`,
      };
      let res = await apiCallPost('api/federation/get', body);

      if (res.code === 200) {
        setFederList(res.data);
      }
    } catch (error) {
      console.error('get federation ', error);
    }
  };
  
  const getHashtags = async text => {
    try {
      let body = {
        filter: ` AND STATUS=1 AND NAME LIKE '%${text}%'`,
      };
      let res = await apiCallPost('api/hashtag/get', body);

      if (res.code === 200) {
        setHashList(res.data);
      }
    } catch (error) {
      console.error('get groups ', error);
    }
  };


  const getPostCreatedBy = async text => {
    try {
      let body = {
        filter: ` AND STATUS=1 AND NAME LIKE '%${text}%'`,
      };
      let res = await apiCallPost('api/member/get', body);

      if (res.code === 200) {
        setPostCreatedByList(res.data);
      }
    } catch (error) {
      console.error('get Post created by list ', error);
    }
  };

  console.log('group list length', groupList.length);
  return (
    <Modal visible={true} onRequestClose={onClose} transparent>
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#33333395'}}>
        {/* Main Container */}
        <View style={styles.mainContainerView}>
          <View style={styles.headerContainerView}>
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: 16,
                paddingHorizontal: 10,
                color: PRIMARY_TEXT_COLOR
              }}>
              Advance Filter
            </Text>
          </View>

          {/* Middle Part */}
          <ScrollView contentContainerStyle={{padding: 14}} showsVerticalScrollIndicator={false} >
            {/* Date Part */}
            <View
            key={`idn`}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                // backgroundColor: 'yellow',
              }}>
              {/* Left Side */}
              <View style={{flex: 1, paddingRight: 5}}>
                <Text style={[styles.textLabelStyle, {marginTop: 0}]}>
                  From Date
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setDateVisible({...dateVisible, fromDate: true});
                  }}
                  style={styles.dateAndIconWrapper}>
                  <Text style={[styles.textLabelStyle,{marginTop: 0 }]}>
                    {date.fromDate == null
                      ? 'Select Date'
                      : moment(date.fromDate).format('DD/MMM/YYYY')}
                  </Text>
                  <AntDesign name="calendar" size={16} />
                </TouchableOpacity>
              </View>

              {/* Right Side */}
              <View style={{flex: 1, paddingLeft: 5}}>
                <Text style={[styles.textLabelStyle, {marginTop: 0}]}>
                  To Date
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setDateVisible({...dateVisible, toDate: true});
                  }}
                  style={styles.dateAndIconWrapper}>
                  <Text style={[styles.textLabelStyle,{marginTop: 0 }]}>
                    {date.toDate == null
                      ? 'Select Date'
                      : moment(date.toDate).format('DD/MMM/YYYY')}
                  </Text>
                  <AntDesign name="calendar" size={16} />
                </TouchableOpacity>
              </View>
            </View>

            {/* <Text style={styles.textLabelStyle}>Federation</Text>
            <MultiSelect
              style={styles.dropdown}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              search
              data={fedList}
              // activeColor="#c4efff"
              activeColor="#FF7A7A"
              labelField="NAME"
              valueField="ID"
              placeholder="Select Units"
              searchPlaceholder="Search..."
              value={selectedFed}
              onChange={item => {
                console.log('selected units', item);
                setSelectedFed(item);
                // setSelectedUnits(item);
                // getGroups(item);
              }}
              // renderLeftIcon={
              //   () => null
              //   // <AntDesign
              //   //   style={styles.icon}
              //   //   color="black"
              //   //   name="Safety"
              //   //   size={20}
              //   // />
              // }
              selectedStyle={styles.selectedStyle}
            /> */}

                        {/* Federation Part */}
                        <Text key={`idnds`} style={styles.textLabelStyle}>Federation</Text>
            <TextInput
            key={`idnti`}
              placeholder="Enter Federation"
              placeholderTextColor='#828282'
              value={federTextinput}
              style={{
                borderRadius: BORDER_RADIUS,
                borderColor: BOX_BORDER_COLOR,
                borderWidth: 0.7,
                fontSize: 12,
                fontFamily: 'Poppins-Regular',
                color: '#000',
                marginBottom: 4,
              }}
              onChangeText={e => {
                setFederTextinput(e);
                if (e.length >= 3) {
                  getFederations(e);
                }
              }}
            />

            {/* Selected Federation View */}
            <ScrollView
            key={`idnscrl`}
             style={[{maxHeight: deviceHeight * 0.15, marginTop: 4, borderRadius: BORDER_RADIUS,   }, selectedFed.length >=1 ? {borderWidth: 0.7, borderColor: BOX_BORDER_COLOR, padding: 4, marginBottom: 4} : null]}
              contentContainerStyle={{
                flexDirection: 'row',
                overflow: 'hidden',
                flexWrap: 'wrap',
              }}>
              {selectedFed.map((item, index) => (
                <TouchableOpacity
                  key={`key_${index}`}
                  style={{
                    flexDirection: 'row',
                    borderWidth: 0.7,
                    borderColor: BOX_BORDER_COLOR,
                    borderRadius: BORDER_RADIUS,
                    marginRight: 14,
                    paddingHorizontal: 7,
                    paddingVertical: 4,
                    marginBottom: 4,
                    alignItems: 'center',
                  }}>
                  <Text style={[styles.textLabelStyle, {marginTop: 0,}]}>{item}</Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedFed.filter(
                        elem => elem != item,
                      );
                      setSelectedFed(updatedList);
                      // _getMeetings(updatedList);

                      // setSearchState({...searchState, searchInput: ''});
                    }}
                    name="cross"
                    size={18}
                    style={{paddingLeft: 7}}
                    color="#828282"
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>

             {/* Search Result of Federation */}
             {federTextinput.length >= 3 && (
              <View
              key={`idnview`}
                style={{
                  maxHeight: deviceHeight * 0.2,
                  overflow: 'hidden',
                  borderColor: BOX_BORDER_COLOR,
                  borderWidth: 0.7,
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                }}>
                <Text key={`idntest`} style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                  {federList.length>=1 ?  "Search Results" : "No Search Result Found" }
                </Text>
                <ScrollView horizontal contentContainerStyle={{width: '100%'}}>
                <FlatList
                  data={federList}
                  keyExtractor={(item, index) => `index_kde${index}`}
                  renderItem={({item, index}) => (
                    <TouchableOpacity
                      onPress={() => {
                        let newArr = [...selectedFed, item.NAME];
                        setSelectedFed(newArr);
                      }}
                      key={`key_${index}`}
                      style={{marginBottom: 7}}>
                      <Text
                        style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: '#000'}}>
                        {item.NAME}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
                </ScrollView>
              </View>
            )}









            {/* Units Part */}
            <Text key={`idnun`} style={styles.textLabelStyle}>Units</Text>
            <TextInput
            key={`idnuntx`}
              placeholder="Enter Units"
              placeholderTextColor='#828282'
              value={unitTextinput}
              style={{
                borderRadius: BORDER_RADIUS,
                borderColor: BOX_BORDER_COLOR,
                borderWidth: 0.7,
                fontSize: 12,
                fontFamily: 'Poppins-Regular',
                color: '#000',
                marginBottom: 4,
              }}
              onChangeText={e => {
                setUnitTextinput(e);
                if (e.length >= 3) {
                  getUnits(e);
                }
              }}
            />

            {/* Selected Units View */}
            <ScrollView
            key={`idnscun`}
            nestedScrollEnabled={true}
            style={[{maxHeight: deviceHeight * 0.15, marginTop: 4, borderRadius: BORDER_RADIUS,   }, selectedUnits.length >=1 ? {borderWidth: 0.7, borderColor: BOX_BORDER_COLOR, padding: 4, marginBottom: 4} : null]}
              contentContainerStyle={{
                flexDirection: 'row',
                overflow: 'hidden',
                flexWrap: 'wrap',
              }}>
              {selectedUnits.map((item, index) => (
                <TouchableOpacity
                  key={`key_${index}`}
                  style={{
                    flexDirection: 'row',
                    borderWidth: 0.7,
                    borderColor: BOX_BORDER_COLOR,
                    borderRadius: BORDER_RADIUS,
                    marginRight: 14,
                    paddingHorizontal: 7,
                    paddingVertical: 4,
                    marginBottom: 4,
                  }}>
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10, color: '#000'}}>{item}</Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedUnits.filter(
                        elem => elem != item,
                      );
                      setSelectedUnits(updatedList);
                      // _getMeetings(updatedList);

                      // setSearchState({...searchState, searchInput: ''});
                    }}
                    name="cross"
                    size={18}
                    style={{paddingLeft: 7}}
                    color="#828282"
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>

             {/* Search Result of Units */}
             {unitTextinput.length >= 3 && (
              <View
              key={`idnseares`}
                style={{
                  maxHeight: deviceHeight * 0.2,
                  overflow: 'hidden',
                  borderColor: BOX_BORDER_COLOR,
                  borderWidth: 0.7,
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                }}>
                <Text key={`idnss`} style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                  {unitList.length>=1 ?  "Search Results" : "No Search Result Found" }
                </Text>
                <ScrollView horizontal contentContainerStyle={{width: '100%'}}>
                <FlatList
                keyExtractor={(item,index) => `_dw${index}`}
                nestedScrollEnabled={true}
                  data={unitList}
                  renderItem={({item, index}) => (
                    <TouchableOpacity
                      onPress={() => {
                        let newArr = [...selectedUnits, item.NAME];
                        setSelectedUnits(newArr);
                      }}
                      key={`key_${index}`}
                      style={{marginBottom: 7}}>
                      <Text
                        style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                        {item.NAME}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
                </ScrollView>
              </View>
            )}






            {/* Group Section */}
            <Text key={`idnsssw`}  style={styles.textLabelStyle}>Groups</Text>
            <TextInput
            key={`idnssentg`}
              placeholder="Enter Groups"
              placeholderTextColor='#828282'
              style={{
                borderRadius: BORDER_RADIUS,
                borderColor: BOX_BORDER_COLOR,
                borderWidth: 0.7,
                fontSize: 12,
                fontFamily: 'Poppins-Regular',
                color: '#000',
              }}
              onChangeText={e => {
                setGroupTextinput(e);
                if (e.length >= 3) {
                  getGroups(e);
                }
              }}
            />

            {/* Selected Groups View */}
            <ScrollView
            key={`idnssaz`}
            nestedScrollEnabled={true}
            style={[{maxHeight: deviceHeight * 0.15, marginTop: 4, borderRadius: BORDER_RADIUS,   }, selectedGroups.length >=1 ? {borderWidth: 0.7, borderColor: BOX_BORDER_COLOR, padding: 4, marginBottom: 4} : null]}
              contentContainerStyle={{
                flexDirection: 'row',
                overflow: 'hidden',
                flexWrap: 'wrap',
                // paddingTop: 7,
                paddingBottom: 14,
              }}>
              {selectedGroups.map((item, index) => (
                <TouchableOpacity
                  key={`key_${index}`}
                  style={{
                    flexDirection: 'row',
                    borderWidth: 0.7,
                    borderColor: BOX_BORDER_COLOR,
                    borderRadius: BORDER_RADIUS,
                    marginRight: 14,
                    paddingHorizontal: 7,
                    paddingVertical: 4,
                    marginBottom: 4,
                  }}>
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10, color: PRIMARY_TEXT_COLOR}}>{item}</Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedGroups.filter(
                        elem => elem != item,
                      );
                      setSelectedGroups(updatedList);
                      // _getMeetings(updatedList);

                      // setSearchState({...searchState, searchInput: ''});
                    }}
                    name="cross"
                    size={18}
                    style={{paddingLeft: 7}}
                    color="#828282"
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Search Result of Groups */}
            {groupTextinput.length >= 3 && (
              <View
              key={`idnssslslxl`}
                style={{
                  maxHeight: deviceHeight * 0.2,
                  overflow: 'hidden',
                  borderColor: BOX_BORDER_COLOR,
                  borderWidth: 0.7,
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                }}>
                <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                  {groupList.length>=1 ?  "Search Results" : "No Search Result Found" }
                </Text>
                <ScrollView horizontal contentContainerStyle={{width: '100%'}}>
                <FlatList
                  nestedScrollEnabled={true}
                  data={groupList}
                  renderItem={({item, index}) => (
                    <TouchableOpacity
                      onPress={() => {
                        let newArr = [...selectedGroups, item.NAME];
                        setSelectedGroups(newArr);
                      }}
                      key={`key_${index}`}
                      style={{marginBottom: 7}}>
                      <Text
                        style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                        {item.NAME}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
                </ScrollView>

              </View>
            )}








            {/* selectedPostCreatedBy Created By Section */}
            <Text key={`idnsvenus`} style={styles.textLabelStyle}>Post Created By</Text>
            <TextInput
            key={`idnssvenuestextin`}
              placeholder="Enter Post Created By"
              placeholderTextColor='#828282'
              value={postCreatedByTextinput}
              onSubmitEditing={() => {
                let updatedList = [...selectedPostCreatedBy, postCreatedByTextinput];
                setSelectedPostCreatedBy(updatedList);
                setPostCreatedByTextinput('');
              }}
              style={{
                borderRadius: BORDER_RADIUS,
                borderColor: BOX_BORDER_COLOR,
                borderWidth: 0.7,
                fontSize: 12,
                fontFamily: 'Poppins-Regular',
                color: '#000',
                marginBottom: 4,
              }}
              onChangeText={e => {
                setPostCreatedByTextinput(e);
                if (e.length >= 3) {
                  getPostCreatedBy(e);
                }
              }}
            />

            {/* Selected selectedPostCreatedBy View  postCreatedByList */}
            <ScrollView
            nestedScrollEnabled={true}
            style={[{maxHeight: deviceHeight * 0.15, marginTop: 4, borderRadius: BORDER_RADIUS,   }, selectedPostCreatedBy.length >=1 ? {borderWidth: 0.7, borderColor: BOX_BORDER_COLOR, padding: 4, marginBottom: 4} : null]}
              contentContainerStyle={{
                flexDirection: 'row',
                overflow: 'hidden',
                flexWrap: 'wrap',
              }}>
              {selectedPostCreatedBy.map((item, index) => (
                <TouchableOpacity
                  key={`key_${index}`}
                  style={{
                    flexDirection: 'row',
                    borderWidth: 0.7,
                    borderColor: BOX_BORDER_COLOR,
                    borderRadius: BORDER_RADIUS,
                    marginRight: 14,
                    paddingHorizontal: 7,
                    paddingVertical: 4,
                    marginBottom: 4,
                  }}>
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10, color: PRIMARY_TEXT_COLOR}}>{item}</Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedPostCreatedBy.filter(
                        elem => elem != item,
                      );
                      setSelectedPostCreatedBy(updatedList);
                      // _getMeetings(updatedList);

                      // setSearchState({...searchState, searchInput: ''});
                    }}
                    name="cross"
                    size={18}
                    style={{paddingLeft: 7}}
                    color="#828282"
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Search Result of Hashtags */}
            {postCreatedByTextinput.length >= 3 && (
              <View
              key={`idnssafjiowehsdnc`}
                style={{
                  maxHeight: deviceHeight * 0.2,
                  overflow: 'hidden',
                  borderColor: BOX_BORDER_COLOR,
                  borderWidth: 0.7,
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                }}>
                <Text key={`idnsswzd`} style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                  {postCreatedByList.length>=1 ?  "Search Results" : "No Search Result Found" }
                </Text>
                <ScrollView horizontal contentContainerStyle={{width: '100%'}}>
                <FlatList
                  nestedScrollEnabled={true}
                  data={postCreatedByList}
                  renderItem={({item, index}) => (
                    <TouchableOpacity
                      onPress={() => {
                        let newArr = [...selectedPostCreatedBy, item.NAME];
                        setSelectedPostCreatedBy(newArr);
                      }}
                      key={`key_${index}`}
                      style={{marginBottom: 7}}>
                      <Text
                        style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                        {item.NAME}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
                </ScrollView>

              </View>
            )}










            {/* postCreatedByList Section */}
            <Text key={`idnsszewerf`} style={styles.textLabelStyle}>Hashtags</Text>
            <TextInput
            key={`idnssasdhv`}
              placeholder="Enter Hashtags"
              placeholderTextColor='#828282'
              value={hashTextinput}
              style={{
                borderRadius: BORDER_RADIUS,
                borderColor: BOX_BORDER_COLOR,
                borderWidth: 0.7,
                fontSize: 12,
                fontFamily: 'Poppins-Regular',
                color: '#000',
              }}
              onChangeText={e => {
                setHashTextinput(e);
                if (e.length >= 3) {
                  getHashtags(e);
                }
              }}
            />

            {/* Selected Hashtags View */}
            <ScrollView
            nestedScrollEnabled={true}
            style={[{maxHeight: deviceHeight * 0.15, marginTop: 4, borderRadius: BORDER_RADIUS,   }, selectedHashtags.length >=1 ? {borderWidth: 0.7, borderColor: BOX_BORDER_COLOR, padding: 4, marginBottom: 4} : null]}
              contentContainerStyle={{
                flexDirection: 'row',
                overflow: 'hidden',
                flexWrap: 'wrap',
                // paddingTop: 7,
                paddingBottom: 14,
              }}>
              {selectedHashtags.map((item, index) => (
                <TouchableOpacity
                  key={`key_${index}`}
                  style={{
                    flexDirection: 'row',
                    borderWidth: 0.7,
                    borderColor: BOX_BORDER_COLOR,
                    borderRadius: BORDER_RADIUS,
                    marginRight: 14,
                    paddingHorizontal: 7,
                    paddingVertical: 4,
                    marginBottom: 4,
                  }}>
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10, color: PRIMARY_TEXT_COLOR}}>{item}</Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedHashtags.filter(
                        elem => elem != item,
                      );
                      setSelectedHashtags(updatedList);
                      // _getMeetings(updatedList);

                      // setSearchState({...searchState, searchInput: ''});
                    }}
                    name="cross"
                    size={18}
                    style={{paddingLeft: 7}}
                    color="#828282"
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Search Result of Hashtags */}
            {hashTextinput.length >= 3 && (
              <View
              key={`idnssafjiowehsdnc`}
                style={{
                  maxHeight: deviceHeight * 0.2,
                  overflow: 'hidden',
                  borderColor: BOX_BORDER_COLOR,
                  borderWidth: 0.7,
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                }}>
                <Text key={`idnsswzd`} style={{fontFamily: 'Poppins-SemiBold', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                  {hashList.length>=1 ?  "Search Results" : "No Search Result Found" }
                </Text>
                <ScrollView horizontal contentContainerStyle={{width: '100%'}}>
                <FlatList
                  nestedScrollEnabled={true}
                  data={hashList}
                  renderItem={({item, index}) => (
                    <TouchableOpacity
                      onPress={() => {
                        let newArr = [...selectedHashtags, item.NAME];
                        setSelectedHashtags(newArr);
                      }}
                      key={`key_${index}`}
                      style={{marginBottom: 7}}>
                      <Text
                        style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: SECONDARY_TEXT_COLOR}}>
                        {item.NAME}
                      </Text>
                    </TouchableOpacity>
                  )}
                />
                </ScrollView>

              </View>
            )}
   



          </ScrollView>

          {/* Bottom Buttons Part */}

          <View
            style={{
              flexDirection: 'row',
              borderTopColor: BOX_BORDER_COLOR,
              height: 60,
              justifyContent: 'center',
              borderTopWidth: 0.7,
              alignItems: 'center',
              // marginTop: 60,
            }}>
            <TouchableOpacity
              onPress={() => {
                getPosts(firstParam, selectedFed, selectedUnits, selectedGroups, selectedPostCreatedBy, selectedHashtags, true);
                onClose();
              }}
              style={styles.bottomBtnStyle}>
              <Text style={styles.bottomBtnTextStyle}>Apply</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setSelectedGroups([]);
                setSelectedUnits([]);
                setSelectedFed([]);
                setSelectedPostCreatedBy([]);
                setSelectedHashtags([]);
                setDate({fromDate: null, toDate: null})
                getPosts(firstParam, [], [], [], [], [], false);
                onClose();

              }}
              style={styles.bottomBtnStyle}>
              <Text style={styles.bottomBtnTextStyle}>Clear</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onClose} style={styles.bottomBtnStyle}>
              <Text style={styles.bottomBtnTextStyle}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>

        {dateVisible.fromDate && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={date.fromDate == null ? new Date() : date.fromDate}
            mode={'date'}
            // is24Hour={true}
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setDateVisible({...dateVisible, fromDate: false});
                return;
              }
              setDateVisible({...dateVisible, fromDate: false});
              setDate({...date, fromDate: selectedDate});
            }}
          />
        )}
        {dateVisible.toDate && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={date.toDate == null ? new Date() : date.toDate}
            mode={'date'}
            // is24Hour={true}
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setDateVisible({...dateVisible, toDate: false});
                return;
              }
              setDateVisible({...dateVisible, toDate: false});
              setDate({...date, toDate: selectedDate});
            }}
          />
        )}
      </View>
    </Modal>
  );
};

export default PostFilter;

const styles = StyleSheet.create({
  mainContainerView: {
    backgroundColor: '#fff',
    borderColor: '#D9D9D9',
    borderWidth: 1,
    width: '95%',
    // minHeight: '70%',
    borderRadius: BORDER_RADIUS,
    // flex: 1,
    height: '80%',
  },
  bottomBtnStyle: {
    borderWidth: 0.7,
    borderColor: PRIMARY_COLOR,
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  bottomBtnTextStyle: {
    fontFamily: 'Poppins-Regular',
    color: PRIMARY_COLOR,
  },
  headerContainerView: {
    borderBottomColor: '#D9D9D9',
    height: 60,
    justifyContent: 'center',
    borderBottomWidth: 0.7,
  },
  textLabelStyle: {fontFamily: 'Poppins-Regular', fontSize: 12, marginTop: 10, color: PRIMARY_TEXT_COLOR },
  dateAndIconWrapper: {
    flexDirection: 'row',
    borderWidth: 0.7,
    borderColor: '#D9D9D9',
    // flex: 1,
    // minHeight: 40,
    height: 40,
    borderRadius: BORDER_RADIUS,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    // backgroundColor: 'yellow',
  },
  dropdown: {
    height: 48,
    // backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    borderColor: BOX_BORDER_COLOR,
    borderWidth: 0.7,
    // borderBottomColor: 'gray',
    // borderBottomWidth: 0.5,
  },
  addBtnStyle: {
    fontFamily: 'Poppins-Regular',
    width: '30%',
    backgroundColor: SECONDARY_COLOR,
    color: '#fff',
    alignSelf: 'center',
    textAlign: 'center',
    padding: 7,
    borderRadius: BORDER_RADIUS,
    marginVertical: 4,
  },
  placeholderStyle: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
  },
  selectedTextStyle: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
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
    // borderWidth: 1,
    // borderColor: '#000'
  },
});
