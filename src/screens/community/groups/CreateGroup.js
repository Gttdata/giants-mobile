import {ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../../components/Header2';
import {Dropdown} from 'react-native-element-dropdown';
import {BORDER_RADIUS, SECONDARY_COLOR} from '../../../constants/Constants';
import {Spacer} from '../../../components/Spacer';
import {Switch} from 'react-native-elements';
import moment from 'moment';
import {TouchableOpacity} from 'react-native';
import Editor from '../../circulars/Editor';
import {apiCallPost} from '../../../services/Services';
import DateTimePicker from '@react-native-community/datetimepicker';
import { toast } from '../../../global/GlobalFunctions';
import { useDispatch } from 'react-redux';
import { goReload, keepQuit } from '../../../redux/features/shouldRefreshSlice';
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

const CreateGroup = ({navigation, route}) => {
  const [sponseredGroup, setSponseredGroup] = useState([]);
  const [sponseredListLoader, setSponseredListLoader] = useState(false);
  const dispatch = useDispatch();



  //   const [group, setGroup] = useState([]);

  const [part2, setPart2] = useState({
    venue: '',
    orienDate: new Date(),
  });

  const [venue, setVenue] = useState("")

  const [unit, setUnit] = useState([]);
  const [unitListLoader, setUnitListLoader] = useState(false);

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [date, setDate] = useState(false);
  const [orientationDate, setOrientationDate] = useState(false);

  const [editorModal, setEditorModal] = useState(false);


  const [status, setStatus] = useState(true);
  const [description, setDescription] = useState(`This is to certify that orientation meeting was conducted at ${venue}, on 22 Dec 2022 under my chairmanship. During this meeting President, DA and Treasurer of asdfs group were also present. In all 25 members from asdfs group were present in this meeting to discuss on formation of new group. We were instrumentation to explain aims and objectives of Giants and BOD was finalized, and minute's book was maintained. The aims and objectives of Giants Wlfare Foundation, Constitution to be formed for smooth function of the group, annual and entrance fees to be paid th Giants International every year were clearly explained to them. Guidance on projects and programs was also done during the orientations meeting.`);

  const [userInfo, setUserInfo] = useState({});




  // console.log("venue",venue);
  // console.log("description",description);
  const [part1, setPart1] = useState({
    groupName: '',
    shortName: '',
    date: new Date(),
  });


  const [selectedDrpValues, setSelectedDrpValues] = useState({
    spg: '',
    unit: '',
    // group: '',
    groupType: '',
    groupAreaType: '',
    status: '',
  });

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

  const getMember = async () => {

    try {
      console.log('\n\nget member fired');
      let res = await apiCallPost('api/member/get', {
        filter: ' AND ID=' + global.userID,
      });
      if (res.code === 200) {
        setUserInfo(res.data[0]);
        // resolve(res.data[0].FEDERATION_ID);
      }

      // let member = new Promise(async function (resolve, reject) {
      //   let res = await apiCallPost('api/member/get', {
      //     filter: ' AND ID=' + global.userID,
      //   });
      //   if (res.code === 200) {
      //     setUserInfo(res.data[0]);
      //     resolve(res.data[0].FEDERATION_ID);
      //   }
  
      //   resolve('Promise resolved');
      // });
  
      // member.then(async function (result) {
      //   setUnitListLoader(true);
  

        // let res = await apiCallPost('api/unit/get', {
        //   filter: ' AND STATUS=1 AND FEDERATION_ID=' + result,
        //   pageIndex: 0,
        //   pageSize: 0,
        //   sortKey: 'NAME',
        //   sortValue: 'asc',
        // });
  
        // if (res.code === 200) {
        //   setUnit(res.data);
        // }
      // }).catch(() => {
      //   console.log("unit get error");
      // }).finally(() => {
      //   setUnitListLoader(false);
      // })
    } catch (error) {
      console.error('get member error', error);
    } finally{
      setUnitListLoader(false);
    }

  };

  // console.log("lsit laodfer",unitListLoader);
  useEffect(() => {
    
    setDescription(`This is to certify that orientation meeting was conducted at ${part2?.venue} ${global.venue},, on 22 Dec 2022 under my chairmanship. During this meeting President, DA and Treasurer of asdfs group were also present. In all 25 members from asdfs group were present in this meeting to discuss on formation of new group. We were instrumentation to explain aims and objectives of Giants and BOD was finalized, and minute's book was maintained. The aims and objectives of Giants Wlfare Foundation, Constitution to be formed for smooth function of the group, annual and entrance fees to be paid th Giants International every year were clearly explained to them. Guidance on projects and programs was also done during the orientations meeting.`)
    getGroup();
    // getMember();

    getUnits();

    // console.log("routee",route.params);
  }, []);

  useEffect(() => {
setDescription(`This is to certify that orientation meeting was conducted at ${global.venue}, on 22 Dec 2022 under my chairmanship. During this meeting President, DA and Treasurer of asdfs group were also present. In all 25 members from asdfs group were present in this meeting to discuss on formation of new group. We were instrumentation to explain aims and objectives of Giants and BOD was finalized, and minute's book was maintained. The aims and objectives of Giants Wlfare Foundation, Constitution to be formed for smooth function of the group, annual and entrance fees to be paid th Giants International every year were clearly explained to them. Guidance on projects and programs was also done during the orientations meeting.`)
  }),[venue];

  const createGroupHandler = async () => {


    let GROUP = " " + part1.groupName;

    if(!GROUP.replace(/\s/g,'').length){
      console.log(
        'string only contains whitespace (ie. spaces, tabs or line breaks)',
      );
      toast('Please Enter Valid Text As A Group Name');
      return;
    }

    let SHORT = " " + part1.shortName;
    if(!SHORT.replace(/\s/g,'').length){
      console.log(
        'string only contains whitespace (ie. spaces, tabs or line breaks)',
      );
      toast('Please Enter Valid Text As A Short Name');
      return;
    }

    let VENUE = " " + venue;

    if(!VENUE.replace(/\s/g,'').length){
      console.log(
        'string only contains whitespace (ie. spaces, tabs or line breaks)',
      );
      toast('Please Enter Valid Text As A Venue Name');
      return;
    }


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
    }else if (venue == ''){
        toast("Please Select Venue");
        return
    }



    setShowUpdateBtn(true);

    let body = {
      BO_DATE: moment(part1.date).format('YYYY-MM-DD'),
      CLIENT_ID: 1,
      GROUP_STATUS: 'C',
      GROUP_TYPE: selectedDrpValues.groupType,
      NAME: GROUP.trim(),
      ORIENTATION_DATE: moment(part2.orienDate).format('YYYY-MM-DD'),
      ORIENTATION_DRAFT: description,
      SHORT_NAME: SHORT.trim(),
      SPONSERED_GROUP: selectedDrpValues.spg,
      STATUS: status,
      TYPE: selectedDrpValues.groupAreaType,
      UNIT_ID: selectedDrpValues.unit,
      VENUE: VENUE.trim(),
      _20_21_MEMBER_COUNT: 0,
      _21_22_MEMBER_COUNT: 0,
    };

    console.log('create group body', body);

    

    try {
        let res = await apiCallPost('api/group/create', body);
        console.log("aksd;lf;kladlsdk",res);
        if(res.code === 200){
            toast("Group Created Successfully");
            // navigation.goBack();
            // dispatch(goReload());
            navigation.goBack();
        }
    } catch (error) {
        console.error('while creating group',error);
    } finally{
      global.venue = '';
        setShowUpdateBtn(false);
    }
    // return;
   
  };

  return (
    <View style={{flex: 1}}>
      <Header2
        title="Create Group"
        onBack={() => {
          navigation.goBack();
        }}
      />
      <ScrollView style={{flex: 1}} contentContainerStyle={{padding: 10}}>
        <View style={styles.partViewStyle}>
          <Text style={styles.nameStyle}>Unit</Text>
          <View style={[
              styles.dropdown,
              {flex: 1, borderWidth: 1, borderColor: '#D9D9D9', flexDirection: 'row'},
            ]}>
          <Dropdown
            // style={[styles.dropdown]} 
            style={{flex: 1, }}
            autoScroll={false}
            disable={unitListLoader}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={unit}
            search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Unit"
            searchPlaceholder="Search..."
            value={selectedDrpValues.unit}
            onChange={item => {
              // setValue(item.value);
              console.log('hello unit', item.ID);
              setSelectedDrpValues({...selectedDrpValues, unit: item.ID});
              //   getGroup(item.ID);
            }}
          />

          {unitListLoader && <ActivityIndicator color={SECONDARY_COLOR} size='small' />}
          </View>
        
          <Spacer />

          <Text style={styles.nameStyle}>Sponsored Group</Text>
          <View style={[
              styles.dropdown,
              {flex: 1, borderWidth: 1, borderColor: '#D9D9D9', flexDirection: 'row'},
            ]}>
          <Dropdown
            style={{flex: 1, }}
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
            placeholder="Select Sponsored Group"
            searchPlaceholder="Search..."
            value={selectedDrpValues.spg}
            onChange={item => {
              // setValue(item.value);
              console.log('hello spg', item.ID);
              setSelectedDrpValues({...selectedDrpValues, spg: item.ID});
              //   getGroup(item.ID);
            }}
          />
           {sponseredListLoader && <ActivityIndicator color={SECONDARY_COLOR} size='small' />}
          </View>

          <Spacer />

          <Text style={styles.nameStyle}>Group Name</Text>
          <TextInput
            placeholder="Enter Group Name"
            maxLength={250}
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
                maxLength={10}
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
                style={[styles.dropdown,{opacity: 0.4}]}
                disable={true}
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
                // value={selectedDrpValues.unit}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hello unit', item.ID);
                  // setSelectedDrpValues({...selectedDrpValues, unit: item.ID});
                  //   getGroup(item.ID);
                }}
              />
            </View>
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
            maxLength={250}
            // value={part2.venue}
            value={venue}
            style={{
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: '#D9D9D9',
              borderRadius: BORDER_RADIUS,
              paddingHorizontal: 10,
            }}
            onChangeText={e => {
              // setPart2({...part2, venue: e});
              global.venue = e;
              setVenue(e);
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Orientation Letter Draft</Text>
          <TouchableOpacity
            onPress={() => {
  
              setEditorModal(true)}}
            style={{
              height: 48,
              width: '100%',
              borderStyle: 'dashed',
              borderWidth: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text  style={{fontFamily: 'Poppins-Regular'}}>Edit</Text>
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
        //   onPress={showUpdateBtn ? () => createGroup() : null}
        onPress={() => {
          createGroupHandler()

                // navigation.navigate('Community_Groups',{isCreated: true})
          }}
          style={styles.updateButtonStyle}>
          {showUpdateBtn ? (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>
              Create & Close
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

export default CreateGroup;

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
    fontSize: 14,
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
