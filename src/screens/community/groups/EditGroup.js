import {ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../../components/Header2';
import {Dropdown} from 'react-native-element-dropdown';
import {BORDER_RADIUS} from '../../../constants/Constants';
import {Spacer} from '../../../components/Spacer';
import {Switch} from 'react-native-elements';
import moment from 'moment';
import {TouchableOpacity} from 'react-native';
import Editor from '../../circulars/Editor';
import {apiCallPost, apiCallPut} from '../../../services/Services';
import DateTimePicker from '@react-native-community/datetimepicker';
import { toast } from '../../../global/GlobalFunctions';
import { useDispatch } from 'react-redux';
import { goReload, keepQuit } from '../../../redux/features/shouldRefreshSlice';
import { ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SpacerWhite = () => <View style={{height: 10}} />;
const GROUP_TYPE_DATA = [
  {NAME: 'Young', ID: 'Y'},
  {NAME: 'Saheli', ID: 'S'},
  {NAME: 'Normal', ID: 'N'},
];
const GROUP_AREA_TYPE_DATA = [
  {NAME: 'Rual', ID: 'R'},
  {NAME: 'Urban', ID: 'U'},
];

const EditGroup = ({navigation, route}) => {
  const [sponseredGroup, setSponseredGroup] = useState([]);
  const dispatch = useDispatch();

  console.log('\n\nroute',route.params.item);
  console.log('\n\nroute',route.params.item);
  console.log('\n\nroute',route.params.item);

  //   const [group, setGroup] = useState([]);

  const [unit, setUnit] = useState([]);

  const [status, setStatus] = useState(true);
  const [description, setDescription] = useState(
    'This is to certify that orientation meeting was conducted at fsdfasd, on 22 Dec 2022 under my chairmanship. During this meeting President, DA and Treasurer of asdfs group were also present. In all 25 members from asdfs group were present in this meeting to discuss on formation of new group. We were instrumentation to explain aims and objectives of Giants and BOD was finalized, and minute`s book was maintained. The aims and objectives of Giants Wlfare Foundation, Constitution to be formed for smooth function of the group, annual and entrance fees to be paid th Giants International every year were clearly explained to them. Guidance on projects and programs was also done during the orientations meeting.',
  );
  const [editorModal, setEditorModal] = useState(false);

  const [userInfo, setUserInfo] = useState({});

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [date, setDate] = useState(false);
  const [orientationDate, setOrientationDate] = useState(false);
  const [sponseredListLoader, setSponseredListLoader] = useState(false);
  const [oriLetterUrl, setOriLetterUrl] = useState('');

  const [part1, setPart1] = useState({
    groupName: '',
    shortName: '',
    date: new Date(),
    orientationLetter: ''
  });

  console.log('part1',part1);
  console.log('part1',part1);
  console.log('part1',part1);
  console.log('part1',part1);
  const [part2, setPart2] = useState({
    venue: '',
    orienDate: new Date(),
  });
  const [selectedDrpValues, setSelectedDrpValues] = useState({
    spg: '',
    spgName: '',
    unit: '',
    unitName: '',
    unitShortName: '',
    // group: '',
    groupType: '',
    groupAreaType: '',
  });

  // const getGroup = async () => {
  //   let res = await apiCallPost('api/group/get', {
  //     filter: ' AND STATUS=1',
  //     pageIndex: 0,
  //     pageSize: 0,
  //     sortKey: 'NAME',
  //     sortValue: 'asc',
  //   });

  //   if (res.code === 200) {
  //     setSponseredGroup(res.data);
  //   }
  // };

  const fillFields = async () => {
    setPart1({groupName: route.params.item.NAME, shortName: route.params.item.SHORT_NAME, date: new Date(route.params.item.BO_DATE)})
    setPart2({venue: route.params.item.VENUE, orienDate: new Date(route.params.item.ORIENTATION_DATE)})
    setDescription(route.params.item.ORIENTATION_DRAFT);

    setSelectedDrpValues({
      spg: route.params.item.SPONSERED_GROUP,
      unit: route.params.item.UNIT_ID,
      // group: '',
      groupType: route.params.item.GROUP_TYPE,
      groupAreaType: route.params.item.TYPE,
    })

    setOriLetterUrl(route.params.item.ORIENTATION_LETTER_URL);
    

    let res = await apiCallPost('api/member/get', {
      filter: ' AND ID=' + global.userID,
    });
    console.log('get member res', res);
    if (res.code === 200) {
      setUserInfo(res.data[0]);
      // resolve(res.data[0].FEDERATION_ID);
    }
  }

  console.log('reroror',route.params.item.ORIENTATION_LETTER_URL);
  console.log('ori',oriLetterUrl);

  const setDefault = async () => {
    setPart1({groupName: route.params.item.NAME, shortName: route.params.item.SHORT_NAME, date: new Date(route.params.item.BO_DATE)})
    setPart2({venue: route.params.item.VENUE, orienDate: new Date(route.params.item.ORIENTATION_DATE)})
    setDescription(route.params.item.ORIENTATION_DRAFT);

    setStatus(route.params.item.STATUS == 1 ? true : false);                  
    getGroup();
    let member = new Promise(async function (resolve, reject) {
      let res = await apiCallPost('api/member/get', {
        filter: ' AND ID=' + global.userID,
      });
      console.log('get member res', res);
      if (res.code === 200) {
        setUserInfo(res.data[0]);
        resolve(res.data[0].FEDERATION_ID);
      }

      resolve('Promise resolved');
    });

    member.then(async function (result) {
      console.log('in then ', result);
      let res = await apiCallPost('api/unit/get', {
        filter: ' AND STATUS=1 AND FEDERATION_ID=' + result,
        pageIndex: 0,
        pageSize: 0,
        sortKey: 'NAME',
        sortValue: 'asc',
      });

      if (res.code === 200) {
        setUnit(res.data);
      }
    })
    .then(async function (){

      //set here all the default states
      setSelectedDrpValues({
        spg: route.params.item.SPONSERED_GROUP,
        spgName: route.params.item.SPONSERED_GROUP_NAME,
        unit: route.params.item.UNIT_ID,
        unitName: route.params.item.UNIT_NAME,
        unitShortName: route.params.item.UNIT_SHORT_NAME,
        // group: '',
        groupType: route.params.item.GROUP_TYPE,
        groupAreaType: route.params.item.TYPE,
      })


    })
  }

  const getUnits = async () => {
    let resCookie = await AsyncStorage.getItem('COOKIE');
    let cookie = await JSON.parse(resCookie);
    console.warn('\n\n\n\ncookie',cookie);
    console.log('cookie',cookie);
    console.log('cookie FEDERATION_ID',cookie.FEDERATION_ID);
    console.log('cookie UNIT_ID',cookie.UNIT_ID);
    console.log('cookie GROUP_ID',cookie.GROUP_ID);

    let federationFilter = "";
    if (cookie.FEDERATION_ID != 0) {
      federationFilter = " AND FEDERATION_ID=" + cookie.FEDERATION_ID;
    }

    var unitFilter = "";
    if (cookie.UNIT_ID != 0) {
      unitFilter = " AND ID=" + cookie.UNIT_ID;
    }

    var groupFilter = "";
    if (cookie.GROUP_ID != 0) {
      groupFilter = " AND ID=(SELECT UNIT_ID FROM group_master WHERE ID=" + cookie.GROUP_ID + ")";
    }


    let body = {
      filter: " AND STATUS=1" + federationFilter + unitFilter + groupFilter,
      sortKey: "NAME",
      sortValue: "asc",
    };

    // console.log('\n\n\n\nunit body',body);
    // console.log('unit body',body);
    // console.log('unit body',body);
    // console.log('unit body',body);
    let res = await apiCallPost('api/unit/get',body);

    // console.log('getUnit res',res);
    // console.log('getUnit res',res);
    // console.log('getUnit res',res);
    // console.log('getUnit res',res);

    if(res.code == 200){
      setUnit(res.data);
    }
    
  }

  const getGroup = async () => {

    try {

      let resCookie = await AsyncStorage.getItem('COOKIE');
      let cookie = await JSON.parse(resCookie);
      console.warn('\n\n\n\ncookie',cookie);
      console.log('cookie',cookie);
      console.log('cookie FEDERATION_ID',cookie.FEDERATION_ID);
      console.log('cookie UNIT_ID',cookie.UNIT_ID);
      console.log('cookie GROUP_ID',cookie.GROUP_ID);
  
      let federationFilter = "";
      if (cookie.FEDERATION_ID != 0) {
        federationFilter = " AND FEDERATION_ID=" + cookie.FEDERATION_ID;
      }
  
      var unitFilter = "";
      if (cookie.UNIT_ID != 0) {
        unitFilter = " AND ID=" + cookie.UNIT_ID;
      }
  
      var groupFilter = "";
      if (cookie.GROUP_ID != 0) {
        groupFilter = " AND ID=(SELECT UNIT_ID FROM group_master WHERE ID=" + cookie.GROUP_ID + ")";
      }

      let body = {
        filter: " AND STATUS=1" + federationFilter + unitFilter + groupFilter,
        pageIndex: 0,
        pageSize: 0,
        sortKey: 'NAME',
        sortValue: 'asc',
      }

      console.log("getSPonn body",body);
      console.log("getSPonn body",body);
      console.log("getSPonn body",body);
      console.log("getSPonn body",body);
      setSponseredListLoader(true);
      let res = await apiCallPost('api/group/get', body);

      console.log('getSPonsered res',res);
      console.log('getSPonsered res',res);
      console.log('getSPonsered res',res);
      console.log('getSPonsered res',res);
  
      if (res.code === 200) {
        setSponseredGroup([{NAME: 'None', ID: "0" }, ...res.data])
      }
    } catch (error) {
      console.error('getSponseredGroup error',error);
    } finally{
      setSponseredListLoader(false);
    }

  };
  useEffect(() => {
    setOriLetterUrl(route.params.item.ORIENTATION_LETTER_URL);
    fillFields();
    getUnits();
    getGroup();
    // setDefault();

    console.log("routee",route.params);
  }, []);

  const editGroup = async () => {

    if(selectedDrpValues.unit == '') {
        toast("Please Select Unit");
        return
    }else if(selectedDrpValues.spg == ''){
        toast("Please Select Sponsered Group");
        return
    }else if(part1.groupName == ''){
        toast("Please Select Group Name");
        return
    }else if(part1.shortName == ''){
        toast("Please Select Short Name");
        return
    }else if(selectedDrpValues.groupType == ''){
        toast("Please Select Group Type");
        return
    }else if(selectedDrpValues.groupAreaType == ''){
        toast("Please Select Group Area Type");
        return
    }else if (part2.venue == ''){
        toast("Please Select Venue");
        return
    }

    setShowUpdateBtn(true);

    let body = {
      BOD_REMARK: route.params.BOD_REMARK,
      BO_DATE: moment(part1.date).format('YYYY-MM-DD'),
      CIRCULAR_COUNT: route.params.CIRCULAR_COUNT,
      CLIENT_ID: 1,
      DIRECTOR1: route.params.DIRECTOR1, 
      DIRECTOR2: route.params.DIRECTOR2,
      DIRECTOR3: route.params.DIRECTOR3,
      DIRECTOR4: route.params.DIRECTOR4,
      DIRECTOR5:  route.params.DIRECTOR5,
      EVENT_COUNT: route.params.EVENT_COUNT,
      FEDERATION_ID: route.params.FEDERATION_ID,
      FEDERATION_NAME: route.params.FEDERATION_NAME,
      FEDERATION_SHORT_NAME: route.params.FEDERATION_SHORT_NAME,
      GROUP_STATUS: 'C',
      GROUP_TYPE: selectedDrpValues.groupType,

      ID: route.params.item.ID,
      MEETING_COUNT: route.params.MEETING_COUNT,
      MEMBER_COUNT: route.params.MEMBER_COUNT,
      MEMBER_REMARK: route.params.MEMBER_REMARK,

      NAME: part1.groupName,
      ORIENTATION_DATE: moment(part2.orienDate).format('YYYY-MM-DD'),
      ORIENTATION_DRAFT: description,
      ORIENTATION_LETTER_URL: route.params.ORIENTATION_LETTER_URL,
      PAYMENT_REMARK: route.params.PAYMENT_REMARK,


      POST_COUNT: route.params.item.POST_COUNT,
      PRESIDENT: route.params.item.PRESIDENT,
      PROJECTS_COUNT: route.params.item.PROJECTS_COUNT,
      REMARKS: route.params.item.REMARKS,
      SECRETORY: route.params.item.SECRETORY,



      SHORT_NAME: part1.shortName,
      SPONSERED_GROUP: selectedDrpValues.spg,
      SPONSERED_GROUP_NAME: selectedDrpValues.spgName,
      STATUS: status,
      TREASURER: route.params.item.TREASURER,

      TYPE: selectedDrpValues.groupAreaType,
      UNIT_ID: selectedDrpValues.unit,
      UNIT_NAME: selectedDrpValues.unitName,
      UNIT_SHORT_NAME: selectedDrpValues.unitShortName,
      VENUE: part2.venue,
      VPE: route.params.item.VPE,
      VPI: route.params.item.VPI,

      _20_21_MEMBER_COUNT: route.params.item._20_21_MEMBER_COUNT,
      _21_22_MEMBER_COUNT: route.params.item._21_22_MEMBER_COUNT,
    };

    console.log('edit group body', body);
    console.log('edit group body', body);
    console.log('edit group body', body);
    console.log('edit group body', body);
    console.log('edit group body', body);
    try {
        let res = await apiCallPut('api/group/update', body);
        console.log("aksd;lf;kladlsdk",res);
        console.log("aksd;lf;kladlsdk",res);
        console.log("aksd;lf;kladlsdk",res);
        if(res.code === 200){
            toast("Group Edited Successfully");
            navigation.goBack();
        }
    } catch (error) {
        console.error('while creating group',error);
    } finally{
        setShowUpdateBtn(false);
    }
    // return;
   
  };

  return (
    <View style={{flex: 1}}>
      <Header2
        title="Edit Group"
        onBack={() => {
          navigation.goBack();
        }}
      />
      <ScrollView style={{flex: 1}} contentContainerStyle={{padding: 10}}>
        <View style={styles.partViewStyle}>
          <Text style={styles.nameStyle}>Unit</Text>
          <Dropdown
            style={[styles.dropdown]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={unit}
            search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Unittttttttttttttttt"
            searchPlaceholder="Search..."
            value={selectedDrpValues.unit}
            onChange={item => {
              // setValue(item.value);
              // console.log("dkdkkdkd",item);
              console.log('hello unit', item.ID);
              console.log('hello unit', item.NAME);
              console.log('hello unit', item.SHORT_NAME);

              setSelectedDrpValues({...selectedDrpValues, unit: item.ID, unitName: item.NAME, unitShortName: item.SHORT_NAME});
              //   getGroup(item.ID);
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Sponsered Group</Text>
          <Dropdown
            style={[styles.dropdown]}
            editable={false}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={sponseredGroup}
            search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Unit"
            searchPlaceholder="Search..."
            value={selectedDrpValues.unit}
            onChange={item => {
              // setValue(item.value);
              console.log('hello spg', item.ID);
              console.log('hello NAME', item.NAME);

              setSelectedDrpValues({...selectedDrpValues, spg: item.ID, spgName: item.NAME});
              //   getGroup(item.ID);
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Group Name</Text>
          <TextInput
            placeholder="Enter Group Name"
            value={part1.groupName}
            style={{
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: '#D9D9D9',
              borderRadius: BORDER_RADIUS,
              paddingHorizontal: 10,
            }}
            onChangeText={e => {
              setPart1({...part1, groupName: e});
            }}
          />

          <Spacer />

          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <View style={{flex: 1, marginRight: 5}}>
              <Text style={styles.nameStyle}>Short Name</Text>
              <TextInput
                placeholder="Enter Short Name"
                value={part1.shortName}
                style={styles.textInputStyle}
                onChangeText={e => {
                  setPart1({...part1, shortName: e});
                }}
              />
            </View>

            <View style={{flex: 1, marginLeft: 5}}>
              <Text style={styles.nameStyle}>Active Status</Text>
              <Switch
                style={{alignSelf: 'flex-start'}}
                value={status}
                onValueChange={value => setStatus(value)}
              />
            </View>
          </View>

          <Spacer />

          <View style={{flexDirection: 'row'}}>
            <View style={{flex: 1, marginRight: 5}}>
              <Text style={styles.nameStyle}>Group Type</Text>
              <Dropdown
                style={[styles.dropdown]}
                placeholderStyle={[styles.placeholderStyle, {fontSize: 11}]}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={GROUP_TYPE_DATA}
                //  search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Group Type"
                // searchPlaceholder="Search..."
                value={selectedDrpValues.groupType}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hello Group Type', item.ID);
                  setSelectedDrpValues({
                    ...selectedDrpValues,
                    groupType: item.ID,
                  });
                  //   getGroup(item.ID);
                }}
              />
            </View>

            <View style={{flex: 1, marginLeft: 5}}>
              <Text style={styles.nameStyle}>Group Area Type</Text>
              <Dropdown
                style={[styles.dropdown]}
                placeholderStyle={[styles.placeholderStyle, {fontSize: 11}]}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={GROUP_AREA_TYPE_DATA}
                //  search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Group Area Type"
                // searchPlaceholder="Search..."
                value={selectedDrpValues.groupAreaType}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hello unit', item.ID);
                  setSelectedDrpValues({
                    ...selectedDrpValues,
                    groupAreaType: item.ID,
                  });
                  //   getGroup(item.ID);
                }}
              />
            </View>
          </View>

          <Spacer />

          <View style={{flexDirection: 'row'}}>
            <View style={{flex: 1, marginRight: 5}}>
              <Text style={styles.nameStyle}>Date</Text>
              <TouchableOpacity
              onPress={() => setDate(true)}
                style={{
                  backgroundColor: '#fff',
                  flex: 1,
                  justifyContent: 'center',
                  paddingHorizontal: 5,
                  borderWidth: 1,
                  borderColor: '#E9E9E9',
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text>{moment(part1.date).format('DD/MMM/YYYY')}</Text>
              </TouchableOpacity>
            </View>

            <View style={{flex: 1, marginLeft: 5}}>
              <Text style={styles.nameStyle}>Status</Text>
              <Dropdown
                style={[styles.dropdown]}
                placeholderStyle={[styles.placeholderStyle, {}]}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                data={[]}
                //  search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Created"
                searchPlaceholder="Search..."
                value={selectedDrpValues.unit}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hello unit', item.ID);
                  setSelectedDrpValues({...selectedDrpValues, unit: item.ID});
                  //   getGroup(item.ID);
                }}
              />
            </View>
          </View>

          <Spacer />

          <View>
            <Text>Orientation Letter</Text>
            <Text style={{fontFamily: "Poppins-Regular", color: 'blue', marginTop: 5}}>{oriLetterUrl}</Text>
          </View>
        </View>

        <SpacerWhite />

        <View style={styles.partViewStyle}>
          <Text style={styles.nameStyle}>Orientation Date</Text>
          <TouchableOpacity
            onPress={() => setOrientationDate(true)}
            style={{
              backgroundColor: '#fff',
              justifyContent: 'center',
              paddingHorizontal: 5,
              borderWidth: 1,
              borderColor: '#E9E9E9',
              borderRadius: BORDER_RADIUS,
              height: 48,
            }}>
            <Text>{moment(part2.orienDate).format('DD/MMM/YYYY')}</Text>
          </TouchableOpacity>

          <Spacer />

          <Text style={styles.nameStyle}>Venue</Text>
          <TextInput
            placeholder="Enter Venue"
            value={part2.venue}
            style={{
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: '#D9D9D9',
              borderRadius: BORDER_RADIUS,
              paddingHorizontal: 10,
            }}
            onChangeText={e => {
              setPart2({...part2, venue: e});
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Draft</Text>
          <TouchableOpacity
            onPress={() => setEditorModal(true)}
            style={{
              height: 48,
              width: '100%',
              borderStyle: 'dashed',
              borderWidth: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{fontFamily: 'Poppins-Regular'}}>Edit</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.bottomViewStyle}>
        <TouchableOpacity
          onPress={() => {
            dispatch(keepQuit());
             navigation.navigate('Community_Groups',{isCreated: false})
            // navigation.navigate('',{isCreated: true})
            // console.log("navigation stuffff",)
            // console.log("navigation stuffff",navigation.getState())
          }}
          style={styles.cancelButtonStyle}>
          <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={showUpdateBtn ? () => editGroup() : null}
        // onPress={() => {
        //         dispatch(goReload());
        //     navigation.navigate('Community_Groups',{isCreated: true})}}
          style={styles.updateButtonStyle}>
          {showUpdateBtn ? (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>
              Edit & Close
            </Text>
          ) : (
            <View>
              <ActivityIndicator size="small" color="#FFF" />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {editorModal && (
        <Editor
          description={description}
          setDescription={setDescription}
          onClose={() => setEditorModal(false)}
        />
      )}

      {date && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={part1.date}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDate(false);
              return;
            }
            setDate(false);
            setPart1({...part1, date: selectedDate});
          }}
        />
      )}

      {orientationDate && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={part2.orienDate}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDate(false);
              return;
            }
            setOrientationDate(false);
            setPart2({...part2, orienDate: selectedDate});
          }}
        />
      )}
    </View>
  );
};

export default EditGroup;

const styles = StyleSheet.create({
  nameStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
  },
  bottomViewStyle: {
    height: 60,
    width: '100%',
    borderTopColor: '#707070',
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
  partViewStyle: {
    backgroundColor: '#FAFAFA',
    padding: 10,
    borderWidth: 1,
    borderColor: '#E9E9E9',
    borderRadius: BORDER_RADIUS,
  },
  textInputStyle: {
    // flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    // height: 48,
    // width: '100%',
  },
  dropdown: {
    height: 48,
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    // backgroundColor: 'red',
    borderWidth: 1,
    borderColor: '#E9E9E9',
    borderRadius: BORDER_RADIUS,
  },
  placeholderStyle: {
    fontSize: 16,
    color: '#BFBFBF',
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
