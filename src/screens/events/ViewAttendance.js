import {
    ActivityIndicator,
    Dimensions,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    Animated
  } from 'react-native';
  import React, {useCallback, useEffect, useState, useRef} from 'react';
  import {apiCallPost} from '../../services/Services';
  import Feather from 'react-native-vector-icons/Feather';
  import CheckBox from '@react-native-community/checkbox';
  import {
    BORDER_RADIUS,
    deviceHeight,
    PRIMARY_COLOR,
    SECONDARY_COLOR,
    SHIMMERING_HIGHLITER,
  } from '../../constants/Constants';
  import DeviceInfo from 'react-native-device-info';
  import {toast} from '../../global/GlobalFunctions';
  import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
  import AntDesign from 'react-native-vector-icons/AntDesign';
  
  const width = Dimensions.get('screen').width;
  let dummyData = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  
  const VIEWATTENDANCEHEIGHT = 62;
  
  const ITEM_HEIGHT = 82;
  
  const ViewAttendance = ({EVENT_ID,  onClose}) => {
  
    const scrollY = useRef(new Animated.Value(0)).current;
  
  
    const [data, setData] = useState([]);
    const [loader, setLoader] = useState(false);
  
    console.log('VIEWATTENDANCEHEIGHT',VIEWATTENDANCEHEIGHT);
  
    useEffect(() => {
      getAttendance();
    }, []);
  
    const getAttendance = async () => {
      try {
        console.log('\n\n method called  EVENT_ID', EVENT_ID);
  
        let body = {
          // filter: ` AND MEETING_ID=${meetID}`,
          EVENT_ID: EVENT_ID,
          // GROUP_ID: GROUP_ID,
        };
        setLoader(true);
        let res = await apiCallPost(
          'api/eventAttendance/getEventAttendanceDetails',
          body,
        );
        console.log('body of view attendance',body);
        console.log('res of view attendance', res);
        if (res.code === 200) {
          console.log(res.data[0]);
          // console.log("res",res);
          setData(res.data);
        }
      } catch (error) {
        console.warn('view attendance', error);
      } finally {
        setLoader(false);
      }
    };
  
  
    const seperatorComponrnt = useCallback(
      () => <View style={{height: 20}} />,
      [],
    );
  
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
  
    
  
    console.log('first index', data[0]);
    return (
      <Modal visible={true} onRequestClose={onClose}>
        <View style={{flex: 1, backgroundColor: '#fff'}}>
          <View style={styles.header}>
          <Text style={styles.headerStyle}>Sr.No.</Text>
                <Text style={styles.headerStyle}>Member Name</Text>
                <Text style={styles.headerStyle}>Attendace</Text>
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
            <Animated.FlatList
              data={data}
              // ItemSeparatorComponent={seperatorComponrnt}
              onScroll={ Animated.event([{nativeEvent: {contentOffset: {y: scrollY}}}], {useNativeDriver: true})}
              contentContainerStyle={{
                paddingTop: 20,
                // paddingHorizontal: 20,
                // paddingVertical: 20,
                // width: '100%',
              }}
              renderItem={({item, index}) => {
                const inputRange = [-1, 0, ITEM_HEIGHT * index, ITEM_HEIGHT * (index + 2)]
  
                const opacityInputRange = [-1, 0, ITEM_HEIGHT * index, ITEM_HEIGHT * (index + 0.7)]
  
                const scale = scrollY.interpolate({inputRange, outputRange: [1, 1, 1, 0]})
  
                const opacity = scrollY.interpolate({ inputRange: opacityInputRange, outputRange: [1, 1, 1, 0]})
  
                return(
                <Animated.View style={[styles.checkBoxContainer, {transform: [{scale}], opacity}]}>
                  <Text
                    style={styles.indexNoStyle}>
                    {index + 1}
                  </Text>
                  <Text
                    style={styles.textStyle}>
                    {item.NAME}
                  </Text>
  
                  {item.P_A == 1 ? (
                    <AntDesign name="checkcircleo" size={20} color="#008000" />
                  ) : (
                    <AntDesign name="closecircleo" size={20} color="#FF0000" />
                  )}
                </Animated.View>
              )}}
            />
          )}
        </View>
  
        {/* Count View */}
        <View style={{flexDirection: 'row', justifyContent: 'space-around', padding: 8}}>
          <View style={{flexDirection: 'row', borderColor: '#91d5ff', borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: '#e6f7ff', borderRadius: 4}}><Text style={{fontFamily: 'Poppins-Regular', color: '#1890ff',}}>Total : {data.length}</Text></View>
          <View style={{flexDirection: 'row', borderColor: '#b7eb8f', borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: '#f6ffed', borderRadius: 4}}><Text style={{fontFamily: 'Poppins-Regular', color: '#52c41a',}}>Present : {getPresetCount()}</Text></View>
          <View style={{flexDirection: 'row', borderColor: '#ffa39e', borderWidth: 1, paddingHorizontal: 8, paddingVertical: 3, backgroundColor: '#fff1f0', borderRadius: 4}}><Text style={{fontFamily: 'Poppins-Regular', color: '#f5222d',}}>Absent : {getAbsentCount()}</Text></View>
        </View>
  
        <View style={styles.bottomViewStyle}>
          {/* <ActivityIndicator size="small" color="#0000ff" /> */}
          <TouchableOpacity
            onPress={() => {
              onClose();
            }}
            style={styles.cancelButtonStyle}>
            <Text style={styles.backBtnStyle}>Back</Text>
          </TouchableOpacity>
  
        </View>
      </Modal>
    );
  };
  
  export default ViewAttendance;
  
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
      justifyContent: 'space-around'
    },
    checkBoxContainer: {
      elevation: 6,
      // shadowColor: '#52006A',
      shadowColor: '#000',
      alignItems: 'center',
      backgroundColor: 'white',
      borderRadius: BORDER_RADIUS,
      paddingVertical: 14,
      paddingHorizontal: 10,
      width: '90%',
      flexDirection: 'row',
      alignSelf: 'center',
      marginBottom: 20,
      height: VIEWATTENDANCEHEIGHT,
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
    indexNoStyle: {
      fontFamily: 'Poppins-Regular',
      color: '#666564',
      borderRightWidth: 0.7,
      borderRightColor: '#666564',
      textAlignVertical: 'center',
      fontFamily: 'Poppins-Regular',
      paddingRight: 10
    },
    headerStyle: {
      fontFamily: 'Poppins-Regular',
      color: '#666564',
      textAlignVertical: 'center',
      fontFamily: 'Poppins-Regular',
      paddingRight: 10
    },
    backBtnStyle: {
      color: '#FF4B4B', letterSpacing: 0.5, fontFamily: 'Poppins-SemiBold'
    }
  });
  