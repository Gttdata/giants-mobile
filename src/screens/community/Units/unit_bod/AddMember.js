import {
    Pressable,
    StyleSheet,
    Text,
    View,
    Animated,
    ActivityIndicator,
  } from 'react-native';
  import React, {useRef, useEffect, useState} from 'react';
  import {Modal} from 'react-native';
  import Entypo from 'react-native-vector-icons/Entypo';
  import {Dropdown} from 'react-native-element-dropdown';
  import {TouchableOpacity} from 'react-native-gesture-handler';
  import {Easing} from 'react-native';
  import {useDispatch, useSelector} from 'react-redux';
  import {apiCallPost} from '../../../../services/Services';
  import {setDPM} from '../../../../redux/features/userDataSlice';
  import moment from 'moment';
  import {DateTimePickerAndroid} from '@react-native-community/datetimepicker';
  import {toast} from '../../../../global/GlobalFunctions';
  import FullScreenLoader from '../../../../components/FullScreenLoader';
import { BORDER_RADIUS, deviceHeight, deviceWidth, PRIMARY_COLOR, SECONDARY_COLOR } from '../../../../constants/Constants';
import { Spacer } from '../../../../components/Spacer';
  // import DateTimePicker from '@react-native-community/datetimepicker';
  // import DateTimePicker from '@react-native-community/datetimepicker';
  
  const dropdownData2 = [
    {NAME: 'NA', ID: 'N'},
    {NAME: 'Upcoming', ID: 'U'},
    {NAME: 'Active', ID: 'A'},
    {NAME: 'Expired', ID: 'E'},
    {NAME: 'Retired', ID: 'R'},
  ];
  
  const AddMember = ({onClose, FED_ID, getFedBod, BOD_POSITION_ID, UNIT_ID, BOD_TYPE, getUnitBod}) => {
    const a = useRef(new Animated.Value(0)).current;
  
    const [loader, setLoader] = useState(false);
    const [screenLoader, setScreenLoader] = useState(false);
  
    const [selectedMember, setSelectedMember] = useState(null);
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(new Date());

    const [dropdwonData, setDropdownData] = useState([]);
  
    const [dateVisible, setDateVisible] = useState({
      fromTime: false,
      toTime: false,
    });
    const dispatch = useDispatch();
    const state = useSelector(state => state.user.dpMembers);
    console.log('\n\n\n\n\n\nmy stateeeeeeeeeeeeeeeeeeeeeeeeee', state.length);
    console.log('selected member', selectedMember);
    // const state = useSelector(state => state.fedCouncil);
  
    const getDropdownMember = async () => {
      try {
        setLoader(true);
        let body = {
          filter: ` AND ACTIVE_STATUS='A' AND UNIT_ID=${UNIT_ID}`,
          pageIndex: 0,
          pageSize: 0,
          sortKey: 'NAME',
          sortValue: 'asc',
        };
        let res = await apiCallPost('api/member/get', body);
        console.log('\n\nhello redux apicall res',res);
        if (res.code === 200) {
          // state.dropdownMemberData = res.data;
          // dispatch(setDPM(res.data));
            setDropdownData(res.data);
        }
  
        //  dispatch(setDropdownMemberData([7]));
      } catch (error) {
        console.error('get drop ', error);
      } finally {
        setLoader(false);
      }
    };
  
    const animateMe = toValue =>
      Animated.timing(a, {
        toValue,
        duration: 400,
        easing: Easing.ease,
        useNativeDriver: true,
      });
  
    const onBack = () => {
      animateMe(0).start();
      setTimeout(() => {
        onClose();
      }, 400);
    };
  
    useEffect(() => {
      getDropdownMember(); 
      animateMe(1).start();
  
      let startD = new Date().getFullYear();
      console.log('SSSSSSSSSSSSSSSSStartD', startD);
  
      setStartDate(new Date(startD + '-04-01'));
      let nextYear = startD + 1;
      console.log('nextYear', nextYear);
      setEndDate(new Date(nextYear + '-03-30'));
    }, []);
  
    const createHandler = async () => {
      try {
        setScreenLoader(true);
  
        if (selectedMember == null) {
          toast('Kindly Select Member');
          return;
        }
  
        setScreenLoader(true);

        createUnitBODMember()
  
        // BOD_TYPE == "UNIT_DIRECTOR" ? createUnitBODMember() : createFedBODMember();
  
      } catch (error) {
        console.error('add member error', error);
      } finally {
        setScreenLoader(false);
      }
    };
  
  
    const createUnitBODMember = async () => {

      console.log('type checking', typeof getUnitBod);
      console.log('type checking', typeof getUnitBod);



      let body = {
        APPLIED_BY_ID: global.userID, //done
        BOD_POSITION_ID: BOD_POSITION_ID, //done
        CLIENT_ID: 1,
        END_DATE: moment(endDate).format('YYYY-MM-DD'), //done
        // FEDERATION_ID: FED_ID, //done
        KEY: 'FEDERATION', //done it is hard coded
        MEMBER_ID: selectedMember, //done
        START_DATE: moment(startDate).format('YYYY-MM-DD'), //done
        UNIT_ID: UNIT_ID, //done
      };
      console.log(' add member handler unit', body);
      console.log(' add member handler unit', body);
  
      let res = await apiCallPost('api/unitBOD/assignBOD', body);
      console.log('res of add memebr unit', res);
      if (res.code === 200) {
        setScreenLoader(false);
        toast('Member Added Successfully');
        // getFedBod();
        console.log('before getUnitBOD function ');
        getUnitBod();
        console.log('after getUnitBOD function ');
        onBack();
      } else {
        toast('Something Went Wrong');
      }
    }
  
  
    const createFedBODMember = async () => {
      let body = {
        APPLIED_BY_ID: global.userID, //done
        BOD_POSITION_ID: BOD_POSITION_ID, //done
        CLIENT_ID: 1,
        END_DATE: moment(endDate).format('YYYY-MM-DD'), //done
        FEDERATION_ID: FED_ID, //done
        KEY: 'FEDERATION', //done
        MEMBER_ID: selectedMember, //done
        START_DATE: moment(startDate).format('YYYY-MM-DD'), //done
      };
      console.log(' add member handler', body);
  
      let res = await apiCallPost('api/federationBOD/assignBOD', body);
      console.log('res of add memebr', res);
      if (res.code === 200) {
        setScreenLoader(false);
        toast('Member Added Successfully');
        getFedBod();
        onBack();
      } else {
        toast('Something Went Wrong');
      }
    }
  
    console.log('start date', startDate);
    console.log('start date', endDate);
  
    console.log('fffff', moment(startDate).format('DD-MM-YYYY'));
    console.log('fffff', moment(endDate).format('DD-MM-YYYY'));
  
    // let SD = startDate.toISOString();
    // let ED = startDate.toDateString();
  
    // const onChange =
  
    const showMode = (currentMode, witchDate) => {
      DateTimePickerAndroid.open({
        // value: date,
        value: new Date(startDate),
        onChange: (event, selectedDate) => {
          const currentDate = selectedDate;
  
          if (event.type === 'dismissed') {
            setDateData({...dateData, fromTime: false});
            return;
          }
  
          witchDate == 'fromDate'
            ? setStartDate(currentDate)
            : setEndDate(currentDate);
        },
        mode: currentMode,
        is24Hour: true,
      });
    };
  
    const showDatepicker = witchDate => {
      showMode('date', witchDate);
    };
  
    return (
      <Modal visible={true} onRequestClose={onBack} transparent>
        <Animated.View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#33333320',
            opacity: a,
            transform: [
              {
                translateX: a.interpolate({
                  inputRange: [0, 1],
                  outputRange: [170, 0],
                }),
              },
              {
                scale: a,
              },
            ],
          }}>
          <View
            style={{
              minHeight: deviceHeight * 0.6,
              width: deviceWidth * 0.9,
              backgroundColor: '#fff',
              elevation: 10,
              shadowColor: '#000',
              borderRadius: BORDER_RADIUS,
            }}>
            {/* {screenLoader && <FullScreenLoader/>} */}
            <View style={{borderBottomWidth: 0.7, borderBottomColor: '#D9D9D9'}}>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  height: 60,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingHorizontal: 10,
                }}>
                <Text>Select Member</Text>
                <Entypo name="cross" size={25} onPress={onBack} />
              </View>
            </View>
  
            {/* Middle Part */}
            <View style={{flex: 1, paddingHorizontal: 10, paddingVertical: 30}}>

              <Text>Member</Text>
              {loader  ? (
                <ActivityIndicator color={SECONDARY_COLOR} size="small" />
              ) : (
                <Dropdown
                  style={[styles.dropdown]}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={dropdwonData}
                  autoScroll={false}
                  // containerStyle={{padding: 20}}
                  renderItem={item => {
                    return (
                      <View style={{paddingHorizontal: 10, paddingBottom: 10}}>
                        <View
                          style={{
                            width: '100%',
                            backgroundColor: '#fff',
                            elevation: 7,
                            shadowColor: '#000',
                            borderRadius: BORDER_RADIUS,
                            padding: 10,
                          }}>
                          <View
                            style={{
                              flexDirection: 'row',
                              justifyContent: 'space-between',
                            }}>
                            <Text
                              style={{
                                fontFamily: 'Poppins-SemiBold',
                                fontSize: 12,
                              }}>
                              {item.NAME}
                            </Text>
                            <Text
                              style={{
                                fontFamily: 'Poppins-Regular',
                                fontSize: 9,
                              }}>
                              {item.MOBILE_NUMBER}
                            </Text>
                          </View>
                          <Text
                            style={{fontFamily: 'Poppins-Regular', fontSize: 9}}>
                            {item.FEDERATION_NAME}
                          </Text>
                          <Text
                            style={{fontFamily: 'Poppins-Regular', fontSize: 9}}>
                            {item.UNIT_NAME}
                          </Text>
                          <Text
                            style={{fontFamily: 'Poppins-Regular', fontSize: 9}}>
                            {item.GROUP_NAME}
                          </Text>
                        </View>
                      </View>
                    );
                  }}
                  search
                  maxHeight={300}
                  labelField="NAME"
                  valueField="ID"
                  placeholder="Select Member"
                  searchPlaceholder="Search..."
                  //   value={item.ACTIVE_STATUS}
                  onChange={async dropdownItem => {
                    console.log('hello', dropdownItem.ID);
                    setSelectedMember(dropdownItem.ID);
                    // _getHashtags(item.ID);
                  }}
                />
              )}
  
              <Spacer />
  
              <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <View style={{flex: 1, marginRight: 5}}>
                  <Text>Start Date</Text>
                  <Pressable
                    onPress={() => {
                      console.log('hellllllllllllo');
                      showDatepicker('fromDate');
                      // setDateVisible({startDate : true, endDate: false});
                      // console.log("date visible", dateVisible);
                    }}
                    style={{
                      borderWidth: 0.7,
                      borderColor: '#D9D9D9',
                      borderRadius: BORDER_RADIUS,
                      height: 48,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    {/* <Text>{startDate.toString()}</Text> */}
                    <Text>{moment(startDate).format('DD-MM-YYYY')}</Text>
                  </Pressable>
                </View>
  
                <View style={{flex: 1, marginLeft: 5}}>
                  <Text>End Date</Text>
                  <Pressable
                    onPress={() => {
                      // console.log("Date true")
                      showDatepicker('toDate');
                      // setDateVisible({fromTime: false, endDate: true})
                    }}
                    style={{
                      borderWidth: 0.7,
                      borderColor: '#D9D9D9',
                      borderRadius: BORDER_RADIUS,
                      height: 48,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                    {/* <Text>{endDate.toString()}</Text> */}
                    <Text>{moment(endDate).format('DD-MM-YYYY')}</Text>
                  </Pressable>
                </View>
              </View>
            </View>
  
            {/* Bottom Part */}
            <View
              style={{
                height: 60,
                borderTopColor: '#D9D9D9',
                borderTopWidth: 0.7,
              }}>
              <View style={styles.btnContainer}>
                <Pressable onPress={onBack} style={styles.cancelBtnStyle}>
                  <Text style={{color: PRIMARY_COLOR}}>Cancel</Text>
                </Pressable>
  
                {screenLoader ? (
                  <View style={styles.saveBtnStyle}>
                    <ActivityIndicator size="small" color="#fff" />
                  </View>
                ) : (
                  <Pressable onPress={createHandler} style={styles.saveBtnStyle}>
                    <Text style={{color: '#fff'}}>Save</Text>
                  </Pressable>
                )}
              </View>
            </View>
  
            {dateVisible.fromTime && (
              <DateTimePicker
                testID="dateTimePickerd2d3"
                value={startDate}
                mode={'time'}
                // is24Hour={true}
                onChange={(event, selectedDate) => {
                  if (event.type === 'dismissed') {
                    setDateData({...dateData, fromTime: false});
                    return;
                  }
                  console.log(
                    '\n\n\n\nroot cause',
                    selectedDate.toLocaleString(),
                  );
                  // console.log(moment(selectedDate).format('h:mm A'))
                  // console.log(moment(selectedDate).format('hh:mm:ss'))
                  // setDateData({...dateData, fromTime: false});
                  setDateVisible({fromTime: false, toTime: false});
                  // setMeetData({...meetData, fromTime: selectedDate});
                  setEndDate(selectedDate);
                }}
              />
            )}
  
            {dateVisible.toTime && (
              <DateTimePicker
                testID="dateTimePickerd2d3"
                value={endDate}
                mode={'time'}
                // is24Hour={true}
                onChange={(event, selectedDate) => {
                  if (event.type === 'dismissed') {
                    setDateData({...dateData, toTime: false});
                    return;
                  }
                  // setDateData({...dateData, toTime: false});
                  setDateVisible({fromTime: false, toTime: false});
                  setStartDate(selectedDate);
                }}
              />
            )}
          </View>
        </Animated.View>
      </Modal>
    );
  };
  
  export default AddMember;
  
  const styles = StyleSheet.create({
    saveBtnStyle: {
      flex: 1,
      backgroundColor: PRIMARY_COLOR,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 24,
      marginLeft: 5,
    },
    cancelBtnStyle: {
      flex: 1,
      borderWidth: 0.7,
      borderColor: PRIMARY_COLOR,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 24,
      marginRight: 5,
    },
    btnContainer: {
      height: 60,
      borderTopColor: '#707070',
      borderTopWidth: 1,
      paddingVertical: 7,
      flexDirection: 'row',
      paddingHorizontal: 22,
      flex: 1,
    },
    dropdown: {
      height: 48,
      borderRadius: BORDER_RADIUS,
      borderWidth: 0.7,
      borderColor: '#D9D9D9',
      paddingHorizontal: 10,
      backgroundColor: '#FFF',
    },
    placeholderStyle: {
      fontSize: 14,
    },
    selectedTextStyle: {
      fontSize: 14,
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
    },
  });
  