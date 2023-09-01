import {ActivityIndicator, Dimensions, FlatList, Modal, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import {apiCallPost} from '../../services/Services';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import CheckBox from '@react-native-community/checkbox';
import { BORDER_RADIUS, BOX_BORDER_COLOR, PRIMARY_COLOR, SECONDARY_COLOR, SHIMMERING_HIGHLITER } from '../../constants/Constants';
import DeviceInfo from 'react-native-device-info';
import { toast } from '../../global/GlobalFunctions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { TextInput } from 'react-native';

const width = Dimensions.get('screen').width;
let dummyData = [0,0,0,0,0,0,0,0,0,0,0];
const MarkAttendance = ({ groupID,eventID, _getEvents, onClose}) => {
  const [data, setData] = useState([]);
  const [allCheck, setAllCheck] = useState(true);
  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [loader, setLoader] = useState(false);
  const [searchText, setSearchText] = useState('');

  const [searchedList, setSearchedList] = useState([]);

  useEffect(() => {
    getAttendance();
  }, []);


  const getAttendance = async () => {
    try {
      console.log('\n\n method called');

      let body = {
        // filter: ` AND MEETING_ID=${meetID}`,
        // MEETING_ID: meetID,
        EVENT_ID: eventID,
        GROUP_ID: groupID,
      };
      setLoader(true);
      let res = await apiCallPost(
        'api/eventAttendance/getDetails',
        body,
      );
      console.log('res of attendance', res);
      console.log('body', body);
      if (res.code === 200) {
        console.log(res.data[0]);
        // console.log("res",res);
        setData(res.data);
      }
    } catch (error) {
      console.warn('attendance', error);
    } finally{
      setLoader(false);
    }
  };

  // console.log("device id:::::",global.deviceId);

  const _markAttendance = async () => {

    // var uniqueId = DeviceInfo.getUniqueId();
    // uniqueId.then((result) => {
    //   console.log("id result:::::",result);
    //   setDeviceId(result);
    // })
    // setDeviceId(uniqueId);
    // return;
    try {

      setShowUpdateBtn(false);
      let body = {
        CLIENT_ID: 1,
        EVENT_ID: eventID,
        GROUP_ID: groupID,
        IS_ATTENDANCE_MARKED: true,
        IS_INVITION_SEND: true,
        // MEETING_ID: meetID,
        data,
      };
      let result = await apiCallPost('api/eventAttendance/addBulk',body);
      console.log("result of mark Attendance",result);
      if(result.code === 200){
        toast("Attendance Saved Successfully");
        _getEvents();
      }else toast("Something Went Wrong");
    } catch (error) {
      console.log("error while mark attendance",error);
    } finally{
      setShowUpdateBtn(true);
      onClose();
    }
  }

  const seperatorComponrnt = useCallback(
    () => <View style={{height: 20}} />,
    [],
  );

  const handleSearch = (e) => {
    setSearchText(e);
    console.log('dataaaaa',data);  
    let newList = data.filter((elem, index) => {
      if(elem.MEMBER_NAME.toLowerCase().includes(e.toLowerCase())){
        return (true)
      }
    })

    console.log('search List',newList);
    setSearchedList(newList);
  }

  const getPresetCount = () => {
    let count = 0;
    data.forEach(element => {
      if(element.P_A == 1){
        ++count;
      } 
    });

    return count;
  }
  const getAbsentCount = () => {
    let count = 0;
    data.forEach(element => {
      if(element.P_A != 1){
        ++count;
      } 
    });

    return count;
  }

  console.log('first index', searchText);
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#fff'}}>
        {/* <Text>Attendance</Text> */}

        <View style={{padding: 20,}}>
          <View style={{flexDirection: 'row', borderWidth: 1, borderColor: BOX_BORDER_COLOR, borderRadius: BORDER_RADIUS, alignItems: 'center' }}>
          <TextInput
          style={{padding: 8, flex: 1}}
          placeholder='Search Member'
          value={searchText}
          onChangeText={handleSearch}
          />
          <EvilIcons name='search' size={22} color={BOX_BORDER_COLOR} style={{paddingRight: 8,}} />
          </View>
        </View>

        <View style={{paddingHorizontal: 20}}>
          <View style={styles.header}>
            <View style={{flex: 1.4, flexDirection: 'row', borderRightWidth: 1,
                borderRightColor: '#000', alignItems: 'center', paddingRight: 24}}>
            <Text
              style={{
                
                fontFamily: 'Poppins-Regular',
                fontWeight: '700',
                color: '#666564',
                textAlign: 'center',

                fontSize: 16,
              }}>
              Present/Absent
            </Text>
            <CheckBox 
            value={allCheck} 
            tintColors={{true: 'blue', false: '#000'}} 
            onValueChange={(e) => {
              if(allCheck == false){
                setData(prevState => {
                  let updatedList = prevState.map(elem => {
                    return ({...elem, P_A : 1});
                  })
                  return updatedList;
                });
                setAllCheck(true);
              }else {
                setData(prevState => {
                  let updatedList = prevState.map(elem => {
                    return ({...elem, P_A : false});
                  })
                  return updatedList;
                });
                setAllCheck(false);
              }
              console.log('sssss',e)
            }} 
            />
            </View>
            <Text
              style={{
                flex: 4,
                textAlignVertical: 'center',
                fontFamily: 'Poppins-Regular',
                fontWeight: '700',
                color: '#666564',
                textAlign: 'center',
                fontSize: 16,
              }}>
              Member Name
            </Text>
          </View>
        </View>

        {loader ? (
          <FlatList
            data={dummyData}
            renderItem={() => {
              return (
                <SkeletonPlaceholder
                  highlightColor={SHIMMERING_HIGHLITER}
                  backgroundColor="#fff">
                  <View
                    style={{
                      marginLeft: 20,
                      marginTop: 20,
                    }}>
                    <View
                      style={{
                        height: 40,
                        width: width * 0.9,
                        marginBottom: 18,
                      }}
                    />
                  </View>
                </SkeletonPlaceholder>
              );
            }}
          />
        ) : (
          <FlatList
            data={searchedList.length >=1 ? searchedList : data}
            ItemSeparatorComponent={seperatorComponrnt}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingVertical: 20,
              width: '100%',
            }}
            renderItem={({item, index}) => (
              <View style={styles.checkBoxContainer}>
                <CheckBox
                  value={item.P_A === 1 ? true : false}
                  onValueChange={() => {


                    console.log('search list');

                    if(searchedList.length >= 1){
                      let arr = [];
                      for (let i = 0; i < searchedList.length; i++) {
                        if (searchedList[i].MEMBER_ID == item.MEMBER_ID) {
                          console.log('\n\n\n\nYou fint it hoore at index', i);
                          arr.push({
                            ...searchedList[i],
                            P_A: searchedList[i].P_A == 1 ? false : 1,
                          });
                          // break;
                        } else {
                          arr.push({...searchedList[i]});
                        }
                      }

                      console.log('search list', arr);
  
                      setSearchedList(arr);
                      // setData(arr);
                    }


                    let arr = [];
                    for (let i = 0; i < data.length; i++) {
                      if (data[i].MEMBER_ID == item.MEMBER_ID) {
                        console.log('\n\n\n\nYou fint it hoore at index', i);
                        arr.push({
                          ...data[i],
                          P_A: data[i].P_A == 1 ? false : 1,
                        });
                        // break;
                      } else {
                        arr.push({...data[i]});
                      }
                    }

                    setData(arr);
                  }}
                  tintColors={{true: 'blue', false: '#000'}}
                  size={22}
                />
                <Text
                  onPress={() => {


                    if(searchedList.length >= 1){
                      let arr = [];
                      for (let i = 0; i < searchedList.length; i++) {
                        if (searchedList[i].MEMBER_ID == item.MEMBER_ID) {
                          console.log('\n\n\n\nYou fint it hoore at index', i);
                          arr.push({
                            ...searchedList[i],
                            P_A: searchedList[i].P_A == 1 ? false : 1,
                          });
                          // break;
                        } else {
                          arr.push({...searchedList[i]});
                        }
                      }

                      console.log('search list', arr);
  
                      setSearchedList(arr);
                      // setData(arr);
                    }


                    let arr = [];
                    for (let i = 0; i < data.length; i++) {
                      if (data[i].MEMBER_ID == item.MEMBER_ID) {
                        console.log('\n\n\n\nYou fint it hoore at index', i);
                        arr.push({
                          ...data[i],
                          P_A: data[i].P_A == 1 ? false : 1,
                        });
                        // break;
                      } else {
                        arr.push({...data[i]});
                      }
                    }

                    setData(arr);
                  }}
                  style={styles.textStyle}>
                  {item.MEMBER_NAME}
                </Text>
              </View>
            )}
          />
        )}
      </View>

      {/* Count View */}
      <View style={{flexDirection: 'row', justifyContent: 'space-around', padding: 8}}>
        <View style={{flexDirection: 'row', borderColor: '#91d5ff', borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: '#e6f7ff', borderRadius: 4}}><Text style={{fontFamily: 'Poppins-Regular', color: '#1890ff',}}>Total : {data.length}</Text></View>
        <View style={{flexDirection: 'row', borderColor: '#b7eb8f', borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: '#f6ffed', borderRadius: 4}}><Text style={{fontFamily: 'Poppins-Regular', color: '#52c41a',}}>Present : {getPresetCount()}</Text></View>
        <View style={{flexDirection: 'row', borderColor: '#ffa39e', borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: '#fff1f0', borderRadius: 4}}><Text style={{fontFamily: 'Poppins-Regular', color: '#f5222d',}}>Absent : {getAbsentCount()}</Text></View>
      </View>


      {/* Bottom Buttons */}
      <View style={styles.bottomViewStyle}>
        {/* <ActivityIndicator size="small" color="#0000ff" /> */}
        <TouchableOpacity
          onPress={() => {
            onClose();
          }}
          style={styles.cancelButtonStyle}>
          <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={showUpdateBtn ? () => _markAttendance() : null}
          style={styles.updateButtonStyle}>
          {showUpdateBtn ? (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>
              Mark Attendance
            </Text>
          ) : (
            <View>
              {/* <Text>Hi dkfdk</Text> */}
              <ActivityIndicator size="small" color="#FFF" />
            </View>
          )}
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

export default MarkAttendance;

const styles = StyleSheet.create({
  header: {
    elevation: 7,
    // shadowColor: '#52006A',
    // shadowColor: SECONDARY_COLOR,
    shadowColor: '#000',
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 18,
    paddingHorizontal: 10,
    width: '100%',
    // marginVertical: 10,
    flexDirection: 'row',
  },
  checkBoxContainer: {
    elevation: 7,
    // shadowColor: '#52006A',
    shadowColor: '#000',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 8,
    paddingVertical: 14,
    paddingLeft: 10,
    width: '100%',
    flexDirection: 'row',
  },
  textStyle: {
    flex: 4,
    textAlignVertical: 'center',
    fontFamily: 'Poppins-Regular',
    fontWeight: '700',
    marginLeft: 10,
    color: '#666564',
  },
  bottomViewStyle: {
    height: 60,
    width: '100%',
    // borderTopColor: '#707070',
    borderTopColor: '#a9a9a9',
    borderTopWidth: 1,
    paddingVertical: 7,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
  },
  cancelButtonStyle: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: '#FF4B4B',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 3.5,
  },
  updateButtonStyle: {
    flex: 1,
    height: 48,
    backgroundColor: '#FF4B4B',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 3.5,
  },
});
