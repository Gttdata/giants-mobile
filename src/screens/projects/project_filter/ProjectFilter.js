import {
  StyleSheet,
  Text,
  View,
  Modal,
  Pressable,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  deviceHeight,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../../constants/Constants';
import {MultiSelect} from 'react-native-element-dropdown';
import {apiCallPost} from '../../../services/Services';
import Entypo from 'react-native-vector-icons/Entypo';
import {FlatList} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import {styles} from './Styles';

const ProjectFilter = ({
  selectedFed,
  setSelectedFed,
  selectedGroups,
  setSelectedGroups,
  selectedUnits,
  setSelectedUnits,
  selectedProjectTypes,
  setSelectedProjectTypes,
  _getProjects,
  firstParam,
  date,
  setDate,
  onClose,
}) => {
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
  const [projectTypeList, setProjectTypeList] = useState([]);
  const [projectTypesTextinput, setProjectTypesTextinput] = useState('');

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

  const getProjectTypes = async text => {
    try {
      let body = {
        filter: ` AND STATUS=1 AND NAME LIKE '%${text}%'`,
      };
      let res = await apiCallPost('api/project/get', body);

      console.log('getprojecttypes', res);
      if (res.code === 200) {
        setProjectTypeList(res.data);
      }
    } catch (error) {
      console.error('get groups ', error);
    }
  };

  console.log('group list length', groupList.length);
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        {/* Main Container */}
        <View style={styles.mainContainerView}>
          <View style={styles.headerContainerView}>
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: 16,
                paddingHorizontal: 10,
              }}>
              Advance Filter
            </Text>
          </View>

          {/* Middle Part */}
          <ScrollView
            contentContainerStyle={{padding: 14}}
            showsVerticalScrollIndicator={false}>
            {/* Date Part */}
            <View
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
                  <Text style={[styles.textLabelStyle, {marginTop: 0}]}>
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
                  <Text style={[styles.textLabelStyle, {marginTop: 0}]}>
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
            <Text style={styles.textLabelStyle}>Federation</Text>
            <TextInput
              placeholder="Enter Federation"
              placeholderTextColor="#828282"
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
              style={[
                {
                  maxHeight: deviceHeight * 0.15,
                  marginTop: 4,
                  borderRadius: BORDER_RADIUS,
                },
                selectedFed.length >= 1
                  ? {
                      borderWidth: 0.7,
                      borderColor: BOX_BORDER_COLOR,
                      padding: 4,
                      marginBottom: 4,
                    }
                  : null,
              ]}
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
                  }}>
                  <Text>{item}</Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedFed.filter(
                        elem => elem != item,
                      );
                      setSelectedFed(updatedList);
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
                style={{
                  maxHeight: deviceHeight * 0.2,
                  overflow: 'hidden',
                  borderColor: BOX_BORDER_COLOR,
                  borderWidth: 0.7,
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                }}>
                <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 12}}>
                  {federList.length >= 1
                    ? 'Search Results'
                    : 'No Search Result Found'}
                </Text>
                <ScrollView horizontal contentContainerStyle={{width: '100%'}}>
                  <FlatList
                    data={federList}
                    renderItem={({item, index}) => (
                      <TouchableOpacity
                        onPress={() => {
                          let newArr = [...selectedFed, item.NAME];
                          setSelectedFed(newArr);
                        }}
                        key={`key_${index}`}
                        style={{marginBottom: 7}}>
                        <Text
                          style={{fontFamily: 'Poppins-Regular', fontSize: 12}}>
                          {item.NAME}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                </ScrollView>
              </View>
            )}

            {/* Units Part */}
            <Text style={styles.textLabelStyle}>Units</Text>
            <TextInput
              placeholder="Enter Units"
              placeholderTextColor="#828282"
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
              nestedScrollEnabled={true}
              style={[
                {
                  maxHeight: deviceHeight * 0.15,
                  marginTop: 4,
                  borderRadius: BORDER_RADIUS,
                },
                selectedUnits.length >= 1
                  ? {
                      borderWidth: 0.7,
                      borderColor: BOX_BORDER_COLOR,
                      padding: 4,
                      marginBottom: 4,
                    }
                  : null,
              ]}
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
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10}}>
                    {item}
                  </Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedUnits.filter(
                        elem => elem != item,
                      );
                      setSelectedUnits(updatedList);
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
                style={{
                  maxHeight: deviceHeight * 0.2,
                  overflow: 'hidden',
                  borderColor: BOX_BORDER_COLOR,
                  borderWidth: 0.7,
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                }}>
                <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 12}}>
                  {unitList.length >= 1
                    ? 'Search Results'
                    : 'No Search Result Found'}
                </Text>
                <ScrollView horizontal contentContainerStyle={{width: '100%'}}>
                  <FlatList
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
                          style={{fontFamily: 'Poppins-Regular', fontSize: 12}}>
                          {item.NAME}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                </ScrollView>
              </View>
            )}

            {/* Group Section */}
            <Text style={styles.textLabelStyle}>Groups</Text>
            <TextInput
              placeholder="Enter Groups"
              placeholderTextColor="#828282"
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
              nestedScrollEnabled={true}
              style={[
                {
                  maxHeight: deviceHeight * 0.15,
                  marginTop: 4,
                  borderRadius: BORDER_RADIUS,
                },
                selectedGroups.length >= 1
                  ? {
                      borderWidth: 0.7,
                      borderColor: BOX_BORDER_COLOR,
                      padding: 4,
                      marginBottom: 4,
                    }
                  : null,
              ]}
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
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10}}>
                    {item}
                  </Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedGroups.filter(
                        elem => elem != item,
                      );
                      setSelectedGroups(updatedList);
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
                style={styles.styles}>
                <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 12}}>
                  {groupList.length >= 1
                    ? 'Search Results'
                    : 'No Search Result Found'}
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
                          style={{fontFamily: 'Poppins-Regular', fontSize: 12}}>
                          {item.NAME}
                        </Text>
                      </TouchableOpacity>
                    )}
                  />
                </ScrollView>
              </View>
            )}

            {/* Project Types Section      */}
            <Text style={styles.textLabelStyle}>Project Types</Text>
            <TextInput
              placeholder="Enter Project Types"
              placeholderTextColor="#828282"
              value={projectTypesTextinput}
              onSubmitEditing={() => {
                let updatedList = [...selectedProjectTypes, venueTextinput];
                setSelectedProjectTypes(updatedList);
                setProjectTypesTextinput('');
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
                setProjectTypesTextinput(e);
                if (e.length >= 3) {
                  getProjectTypes(e);
                }
              }}
            />

            {/* Selected projectTypeList View */}
            <ScrollView
              nestedScrollEnabled={true}
              style={[
                {
                  maxHeight: deviceHeight * 0.15,
                  marginTop: 4,
                  borderRadius: BORDER_RADIUS,
                },
                selectedProjectTypes.length >= 1
                  ? {
                      borderWidth: 0.7,
                      borderColor: BOX_BORDER_COLOR,
                      padding: 4,
                      marginBottom: 4,
                    }
                  : null,
              ]}
              contentContainerStyle={{
                flexDirection: 'row',
                overflow: 'hidden',
                flexWrap: 'wrap',
              }}>
              {selectedProjectTypes.map((item, index) => (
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
                  <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10}}>
                    {item}
                  </Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = selectedProjectTypes.filter(
                        elem => elem != item,
                      );
                      setSelectedProjectTypes(updatedList);
                    }}
                    name="cross"
                    size={18}
                    style={{paddingLeft: 7}}
                    color="#828282"
                  />
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Search Result of projectTypeList */}
            {projectTypesTextinput.length >= 3 && (
              <View
                style={{
                  maxHeight: deviceHeight * 0.2,
                  overflow: 'hidden',
                  borderColor: BOX_BORDER_COLOR,
                  borderWidth: 0.7,
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                }}>
                <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 12}}>
                  {projectTypeList.length >= 1
                    ? 'Search Results'
                    : 'No Search Result Found'}
                </Text>
                <ScrollView horizontal contentContainerStyle={{width: '100%'}}>
                  <FlatList
                    nestedScrollEnabled={true}
                    data={projectTypeList}
                    renderItem={({item, index}) => (
                      <TouchableOpacity
                        onPress={() => {
                          let newArr = [...selectedProjectTypes, item.NAME];
                          setSelectedProjectTypes(newArr);
                        }}
                        key={`key_${index}`}
                        style={{marginBottom: 7}}>
                        <Text
                          style={{fontFamily: 'Poppins-Regular', fontSize: 12}}>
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
                _getProjects(
                  firstParam,
                  selectedFed,
                  selectedUnits,
                  selectedGroups,
                  selectedProjectTypes,
                  true,
                );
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
                setSelectedProjectTypes([]);
                setDate({fromDate: null, toDate: null});
                _getProjects(firstParam, [], [], [], false);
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

export default ProjectFilter;


