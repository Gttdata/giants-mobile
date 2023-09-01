import {Image, StyleSheet, Text, TextInput, View, Modal, ScrollView, TouchableOpacity} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import Header2 from '../../../components/Header2';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  deviceHeight,
  deviceWidth,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../../constants/Constants';
import {Dropdown, MultiSelect} from 'react-native-element-dropdown';
import moment from 'moment';
import {apiCallPost, apiUploadPdf} from '../../../services/Services';
import DateTimePicker from '@react-native-community/datetimepicker';
import FullScreenLoader from '../../../components/FullScreenLoader';
import DocumentPicker from 'react-native-document-picker';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {toast} from '../../../global/GlobalFunctions';
import { Switch } from 'react-native-elements';
import CreateIncharge from './CreateIncharge';

const MaritalData = [
  {NAME: 'Single', ID: 'S'},
  {NAME: 'Married', ID: 'M'},
  {NAME: 'Widowed', ID: 'W'},
  {NAME: 'Divorced', ID: 'D'},
  {NAME: 'Separated', ID: 'E'},
];

const GenderData = [
  {NAME: 'Male', ID: 'M'},
  {NAME: 'Female', ID: 'F'},
  // {NAME: 'Other', ID: 'O'},
];
const SalutationData = [
  {NAME: 'Mr.', ID: 'Mr.'},
  {NAME: 'Mrs.', ID: 'Mrs.'},
  {NAME: 'Miss.', ID: 'Miss.'},
  {NAME: 'Ms.', ID: 'Ms.'},
  {NAME: 'Smt.', ID: 'Smt.'},
  {NAME: 'Dr.', ID: 'Dr.'},
  {NAME: 'Prof.', ID: 'Prof.'},
  {NAME: 'Adv.', ID: 'Adv.'},
];
const Spacer = () => <View style={{height: 20, backgroundColor: '#FAFAFA'}} />;
const SpacerWhite = () => <View style={{height: 10}} />;


const CreateMember = ({ onClose }) => {
  const passRef = useRef(null);

  const [loader, setLoader] = useState(false);

  const [createInchargeModal, setCreateInchargeModal] = useState(false);

  const [part1, setPart1] = useState({
    photo: '',
    photoUri: '', 
    sign: '',
    signUri: '',

    bio: '',
    bioUri: '',
  });

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  const [part2, setPart2] = useState({
    name: '',
    mobile: '',
    communicationmobileCurrent: '',
    password: '',
    dob: new Date(),
    dobShowYear: true,
    anniDate: null,
    mdf: new Date(),
    gender: '',
    salutation: '',
    marStatus: '',
    commMail: '',
    busMail: '',
    isNCF: false,
    isHonorable: false,
  });

  const [commMobileHolder, setCommMobileHolder] = useState([]);
  const [communicationEmailHolder, setCommunicationEmailHolder] = useState([]);
  const [businessEmailHolder, setBusinessEmailHolder] = useState([]);

  const [part3, setPart3] = useState({
    addline1: '',
    addline2: '',
    city: '',
    pincode: '',
  });

  const [part4, setPart4] = useState({
    selectedFedValue: '',
    selectedUnitValue: '',
    selectedGroupValue: '',
  });

  const [date, setDate] = useState(false);
  const [anniDate, setAnniDate] = useState(false);
  const [mdf, setMfd] = useState(false);

  const [fed, setFed] = useState([]);

  const [group, setGroup] = useState([]);

  const [unit, setUnit] = useState([]);

  const [selectedIncharge, setSelectedIncharge] = useState([]);

  const [inchargeData, setInchargeData] = useState([]);

  useEffect(() => {
    getFed();
    getIncharge();
    return () => {};
  }, []);

  const [selectedDrpValues, setSelectedDrpValues] = useState({
    fed: '',
    unit: '',
    group: '',
  });

  const getIncharge = async () => {
    try {
      let body = {
        filter: " AND STATUS=1",
        sortKey: "NAME",
        sortValue: "asc",
      };

      let res = await apiCallPost('api/inchargeArea/get',body);

      if(res.code == 200){
        setInchargeData(res.data);
      }
      
    } catch (error) {
      console.warn("getIncharge method",error);
    }
  }

  const getFed = async () => {
    let res = await apiCallPost('api/federation/get', {
      filter: ` AND STATUS=1`
    });

    console.log('fed res', res);
    setFed(res.data);
  };

  const getUnit = async ID => {
    let res = await apiCallPost('api/unit/get', {
      filter: ` AND FEDERATION_ID IN (${ID}) AND STATUS=1`,
    });

    console.log('UNIT res', res);

    setUnit(res.data);
  };

  const getGroup = async ID => {
    let res = await apiCallPost('api/group/get', {
      filter: ` AND UNIT_ID IN (${ID})`,
    });

    console.log('GROUP res', res);
    setGroup(res.data);
  };

  const uploadImage = async photoNumber => {
    try {
      let res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.images],
      });
      console.log('single pick', res);

      setLoader(true);
      let photoRes = await apiUploadPdf('upload/profileImage', res);
      if (photoRes.code === 200) {
        console.log('photoRes', photoRes);
        if (photoNumber === 1) {
          setPart1({
            ...part1,
            photo: photoRes.name,
            photoUri: res.uri,
          });
        }
        return;
      }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('Canceled from single doc picker');
      } else {
        alert('Not Successfully Selected Please Select It Again');
        throw err;
      }
    } finally {
      setLoader(false);
    }
  };

  const _pdfSelector = async pdfNumber => {
    try {

      let res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });

      console.log('single pick', res);
      setLoader(true);
      let pdfRes = await apiUploadPdf('upload/biodataUrl', res);
      if (pdfRes.code === 200) {
        toast('pdf uploaded');
          console.log('pdfRes', pdfRes);
          setPart1({...part1, bioData: pdfRes.name})
        return;
      }
      // }
    } catch (err) {
      // console.error("error while selecting pdf",error);
      if (DocumentPicker.isCancel(err)) {
        //If user canceled the document selection
        console.log('Canceled from single doc picker');
        // alert('Canceled from single doc picker');
      } else {
        //For Unknown Error
        _pdfSelector(pdfNumber)
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        throw err;
      }
    } finally {
      setLoader(false);
    }
  };

  const uploadSign = async () => {
    try {
      let res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.images],
      });
      console.log('single pick', res);

      setLoader(true);
      let photoRes = await apiUploadPdf('upload/memberSignature', res);
      if (photoRes.code === 200) {
        console.log('photoRes', photoRes);
        setPart1({
          ...part1,
          sign: photoRes.name,
          signUri: res.uri,
        });
        return;
      }
      // }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('Canceled from single doc picker');
      } else {
        alert('Not Successfully Selected Please Select It Again');
        throw err;
      }
    } finally {
      setLoader(false);
    }
  };

  const createMemberHandler = async () => {
    if (part2.name == '') {
      toast('Please Enter Name');
      return;
    } else if (part2.mobile == '') {
      toast('Please Enter Mobile Number');
      return;
    } else if (part2.gender == '') {
      toast('Please Enter Gender');
      return;
    } else if (selectedDrpValues.fed == '') {
      toast('Please Select Federation');
      return;
    } else if (selectedDrpValues.unit == '') {
      toast('Please Select Unit');
      return;
    } else if (selectedDrpValues.group == '') {
      toast('Please Select Group');
      return;
    }

    let body = {
      ACTIVE_STATUS: 'A',
      ADDRESS1: part3.addline1,
      ADDRESS2: part3.addline2,
      // ANNIVERSARY_DATE: '1900-01-01',   bio
      // ANNIVERSARY_DATE: moment(part2.anniDate).format('YYYY-MM-DD'), commMobileHolder
      BIODATA_URL: part1.bio ? part1.bio : ' ',
      BUSINESS_EMAIL: part2.busMail,

      CITY: part3.city,
      CLIENT_ID: 1,
      DOB: moment(part2.dob).format('YYYY-MM-DD'),
      // EMAIL_ID: part2.commMail,
      EMAIL_ID: communicationEmailHolder.toString(),
      EXPIRY_DATE: '2050-12-20',
      FEDERATION_ID: selectedDrpValues.fed,
      GENDER: part2.gender,
      GROUP_ID: selectedDrpValues.group,
      INCHARGE_OF: selectedIncharge.length >= 0 ? selectedIncharge.toString() : ' ',
      IS_FEDERATION_OFFICER: false,
      IS_HONORABLE: part2.isHonorable,
      IS_NCF: part2.isNCF,
      IS_SHOW_YEAR: part2.dobShowYear,
      MARITAL_STATUS: part2.marStatus,
      MEMBERSHIP_DATE: moment(part2.mdf).format('YYYY-MM-DD'), //
      MOBILE_NUMBER: part2.mobile,
      NAME: part2.name,
      PASSWORD: part2.password,
      PINCODE: part3.pincode,
      PROFILE_IMAGE: part1.photo, //
      SIGNATURE: part1.sign, //
      SALUTATION: part2.salutation, //
      STATUS: true,
      UNIT_ID: selectedDrpValues.unit,
    };

    part2.marStatus == 'M'
      ? (body['ANNIVERSARY_DATE'] = moment(part2.anniDate).format('YYYY-MM-DD'))
      : (body['ANNIVERSARY_DATE'] = '1900-01-01');
    console.log('create member body', body);
    // return;
    let res = await apiCallPost('api/member/create', body);

    if(res.code == 200){
      toast(res.message);
      onClose();
    }else {
      toast(res.message)
    }

    console.log('create', res);
    console.log('create', res);
  };

  const bioDataHandler = async () => {
    console.log('bioDataHandler');

    try {
      let res = await DocumentPicker.pickSingle({
        type: [DocumentPicker.types.pdf],
      });
      console.log('single pick', res);

      setLoader(true);
      let photoRes = await apiUploadPdf('upload/biodataUrl', res);
      if (photoRes.code === 200) {
        console.log('photoRes', photoRes);
        setPart1({
          ...part1,
          bio: photoRes.name,
          bioUri: res.uri,
        });
        return;
      }
      // }
    } catch (err) {
      if (DocumentPicker.isCancel(err)) {
        console.log('Canceled from single doc picker');
      } else {
        alert('Not Successfully Selected Please Select It Again');
        throw err;
      }
    } finally {
      setLoader(false);
    }
  }

  console.log('part1 ', part1);
  console.log('part1 ', part2.anniDate);

  return (
    <Modal visible={true} onRequestClose={onClose} >
    <View style={{flex: 1, backgroundColor: '#FFF'}}>
      <Header2
        title={'Create Member'}
        onBack={onClose}
      />
      {loader && <FullScreenLoader />}
      <ScrollView
          style={{
            // backgroundColor: '#FFF',
            flex: 1,
          }}
          contentContainerStyle={{padding: 10}}>
          {/* Part 1 */}
          <View style={styles.partViewStyle}>
            <View style={{backgroundColor: '#FAFAFA'}}>
              <Text style={styles.nameStyle}>Photo</Text>

              <View style={{flexDirection: 'row', marginBottom: 10 }}>
                  <TouchableOpacity onPress={() => {
                  uploadImage(1);
                }}
                 style={{borderWidth: 1, borderColor: SECONDARY_COLOR, padding: 10, borderRadius: 4}}>
                    <Text style={{fontFamily: "Poppins-Regular", color: SECONDARY_COLOR}}>Choose File</Text>
                  </TouchableOpacity>
                </View>

              {/* <TouchableOpacity
                onPress={() => {
                  uploadImage(1);
                }}
                style={styles.chooseFileView}>
                <Text style={{fontFamily: 'Poppins-Regular'}}>Choose File</Text>
              </TouchableOpacity> */}

              {part1.photoUri != '' && (
                <TouchableOpacity
                  onPress={() => setPart1({...part1, photoUri: '', photo: ''})}
                  style={[
                    styles.crossTouchableBtnStyle,
                    {alignSelf: 'flex-end'},
                  ]}>
                  <Entypo name="cross" size={34} color="#FFF" style={{}} />
                </TouchableOpacity>
              )}

              {part1.photoUri == '' ? null : (
                <View style={styles.selectedIMGStyle}>
                <Image
                  source={{uri: part1.photoUri}}
                  style={{width: '100%', height: '100%'}}
                  resizeMode="contain"
                />
                </View>
              )}
            </View>
            {/* <Spacer /> */}

            <View style={{backgroundColor: '#FAFAFA'}}>
              <Text style={styles.nameStyle}>Signature</Text>

              <View style={{flexDirection: 'row', marginBottom: 10}}>
                  <TouchableOpacity onPress={uploadSign} style={{borderWidth: 1, borderColor: SECONDARY_COLOR, padding: 10, borderRadius: 4}}>
                    <Text style={{fontFamily: "Poppins-Regular", color: SECONDARY_COLOR}}>Choose File</Text>
                  </TouchableOpacity>
                </View>

              {/* <TouchableOpacity
                onPress={() => {
                  uploadSign();
                }}
                style={styles.chooseFileView}>
                <Text style={{fontFamily: 'Poppins-Regular'}}>Choose File</Text>
              </TouchableOpacity> */}

              {part1.signUri != '' && (
                <TouchableOpacity
                  onPress={() => setPart1({...part1, signUri: '', sign: ''})}
                  style={[
                    styles.crossTouchableBtnStyle,
                    {alignSelf: 'flex-end'},
                  ]}>
                  <Entypo name="cross" size={34} color="#FFF" style={{}} />
                </TouchableOpacity>
              )}

              {part1.signUri == '' ? null : (
                <View style={styles.selectedIMGStyle}>
                <Image
                  source={{uri: part1.signUri}}
                  // style={styles.selectedIMGStyle}
                  style={{width: '100%', height: '100%'}}
                  resizeMode="contain"
                />
                </View>
              )}
            </View>

            <View style={{backgroundColor: '#FAFAFA'}}>
                <Text>Bio Data (pdf)</Text>

                <View style={{flexDirection: 'row'}}>
                  <TouchableOpacity onPress={bioDataHandler} style={{borderWidth: 1, borderColor: SECONDARY_COLOR, padding: 10, borderRadius: 4}}>
                    <Text style={{fontFamily: "Poppins-Regular", color: SECONDARY_COLOR}}>Choose File</Text>
                  </TouchableOpacity>
                </View>

                {part1.bio != "" && <Text style={{fontFamily: "Poppins-Regular", color: SECONDARY_COLOR, }}>PDF Successfully Selected</Text>}
            </View>
          </View>

          <SpacerWhite />

          <View style={styles.partViewStyle}>

          <Text style={styles.nameStyle}>Salutation</Text>
            <Dropdown
              style={[styles.dropdown, {flex: 1}]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={SalutationData}
              // search
              maxHeight={300}
              labelField="NAME"
              valueField="ID"
              placeholder="Select Event Type"
              searchPlaceholder="Search..."
              // value={GenderData}
              value={part2.salutation}
              onChange={item => {
                console.log('item', item);
                console.log('hello', item.ID);
                // setEventData({...eventData, selectedEventsValue: item.ID});
                setPart2({...part2, salutation: item.ID});
              }}
            />

            <Spacer />

            <Text style={styles.nameStyle}>Name</Text>
            <TextInput
              placeholder="Enter Name"
              value={part2.name}
              style={styles.textInputStyle}
              onChangeText={e => {
                setPart2({...part2, name: e});
              }}
            />

            <Spacer />

            <Text style={styles.nameStyle}>Mobile Number</Text>
            <TextInput
              placeholder="Enter Mobile Number"
              value={part2.mobile}
              keyboardType="number-pad"
              style={styles.textInputStyle}
              onSubmitEditing={e => {
                passRef.current.focus();
                console.log(e);
              }}
              onChangeText={e => {
                var numbers = /^[0-9]+$/;
                if (numbers.test(e)) {
                  console.log('you entered right ');
                  setPart2({...part2, mobile: e});
                } else {
                  console.log('you entered wrong');
                }
              }}
            />

            <Spacer />

            <Text style={styles.nameStyle}>Communication Mobile Numbers</Text>
            <TextInput
              placeholder="Enter Mobile Number"
              value={part2.communicationmobileCurrent}
              keyboardType="number-pad"
              style={styles.textInputStyle}
              onBlur={() => {
                let updatedList = [
                  ...commMobileHolder,
                  part2.communicationmobileCurrent,
                ];

                setCommMobileHolder(updatedList);
                setPart2({...part2, communicationmobileCurrent: ''});
              }}
              // onSubmitEditing={e => {
              //   let updatedList = [
              //     ...commMobileHolder,
              //     part2.communicationmobileCurrent,
              //   ];

              //   setCommMobileHolder(updatedList);
              //   setPart2({...part2, communicationmobileCurrent: ''});
              //   // passRef.current.focus();
              //   // console.log(e);
              // }}
              onChangeText={e => {
                // var numbers = /^[0-9]+$/;
                // if (numbers.test(e)) {
                // console.log('you entered right ');
                setPart2({...part2, communicationmobileCurrent: e});
                // } else {
                // console.log('you entered wrong');
                // }
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                width: '100%',
                overflow: 'hidden',
                flexWrap: 'wrap',
                marginTop: 4,
              }}>
              {commMobileHolder.map((item, index) => (
                <View
                  key={`index${index}`}
                  style={{
                    flexDirection: 'row',
                    borderColor: BOX_BORDER_COLOR,
                    borderWidth: 1,
                    padding: 4,
                    borderRadius: 4,
                    marginRight: 4,
                  }}>
                  <Text>{item} </Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = commMobileHolder.filter(
                        elem => elem != item,
                      );
                      setCommMobileHolder(updatedList);
                      // setSearchState({...searchState, searchInput: ''});
                    }}
                    name="cross"
                    size={18}
                    // style={{paddingLeft: 4}}
                    color="#828282"
                  />
                </View>
              ))}
            </View>

            <Spacer />

            <Text style={styles.nameStyle}>Gender</Text>
            <Dropdown
              style={[styles.dropdown, {flex: 1}]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={GenderData}
              // search
              maxHeight={300}
              labelField="NAME"
              valueField="ID"
              placeholder="Select Event Type"
              // searchPlaceholder="Search..."
              value={GenderData}
              onChange={item => {
                console.log('item', item);
                console.log('hello', item.ID);
                // setEventData({...eventData, selectedEventsValue: item.ID});
                setPart2({...part2, gender: item.ID});
              }}
            />

            <Spacer />

            <View style={{ flexDirection: 'row' }}>
              <Text style={styles.nameStyle}>Date Of Birth</Text>
              <Switch
                value={part2.dobShowYear}
                onValueChange={value => setPart2({ ...part2, dobShowYear: value })}
                style={{ alignSelf: 'baseline', marginLeft: 6 }}
              />
              <Text>Show Birth Year</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                setDate(true);
              }}
              style={{
                height: 48,
                backgroundColor: '#fff',
                borderColor: '#D9D9D9',
                borderRadius: BORDER_RADIUS,
                borderWidth: 1,
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingHorizontal: 10,
              }}>
              <Text style={{color: '#BFBFBF'}}>
                {moment(part2.dob).format('YYYY/MMM/DD')}
              </Text>
            </TouchableOpacity>

            <Spacer />

            <View style={{flexDirection: 'row'}}>
              <View style={{flex: 1, marginRight: 5}}>
                <Text style={styles.nameStyle}>Marital Status</Text>
                <Dropdown
                  style={[styles.dropdown, {flex: 1}]}
                  placeholderStyle={[styles.placeholderStyle, {fontSize: 12}]}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  iconStyle={styles.iconStyle}
                  data={MaritalData}
                  // search
                  maxHeight={300}
                  labelField="NAME"
                  valueField="ID"
                  placeholder="Select Event Type"
                  searchPlaceholder="Search..."
                  value={MaritalData}
                  onChange={item => {
                    // setValue(item.value);
                    console.log('hello', item.ID);
                    // setEventData({...eventData, selectedEventsValue: item.ID});
                    setPart2({...part2, marStatus: item.ID});
                  }}
                />
              </View>

              {part2.marStatus == 'M' && (
                <View style={{flex: 1, marginLeft: 5}}>
                  <Text style={styles.nameStyle}>Anniversary Date</Text>
                  <TouchableOpacity
                    onPress={() => {
                      // setDate(true);
                      setAnniDate(true);
                    }}
                    style={{
                      height: 48,
                      backgroundColor: '#fff',
                      borderColor: '#D9D9D9',
                      borderRadius: BORDER_RADIUS,
                      borderWidth: 1,
                      justifyContent: 'center',
                      alignItems: 'flex-start',
                      paddingHorizontal: 10,
                    }}>
                    <Text style={{color: '#BFBFBF', fontSize: 12}}>
                      {part2.anniDate == null
                        ? 'Select Anniversary Date'
                        : moment(part2.anniDate).format('YYYY/MMM/DD')}
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            <Spacer />

            <Text style={styles.nameStyle}>Communication Email</Text>
            <TextInput
              placeholder="Enter Communication Email"
              value={part2.commMail}
              style={styles.textInputStyle}
              onBlur={() => {
                let updatedList = [...communicationEmailHolder, part2.commMail];
                setCommunicationEmailHolder(updatedList);
                console.log("commMail jjjjjjj",updatedList);
                setPart2({...part2, commMail: ""});
              }}
              // onSubmitEditing={(e) => {
              //   let updatedList = [...communicationEmailHolder, part2.commMail];
              //   setCommunicationEmailHolder(updatedList);
              //   console.log("commMail jjjjjjj",updatedList);
              //   setPart2({...part2, commMail: ""});
              //   console.log('submit end',e.focusable);
              // }}
              onChangeText={e => {
                setPart2({...part2, commMail: e});
              }}
            />

<View
              style={{
                flexDirection: 'row',
                width: '100%',
                overflow: 'hidden',
                flexWrap: 'wrap',
                marginTop: 4,
              }}>
              {communicationEmailHolder.map((item, index) => (
                <View
                  key={`index${index}`}
                  style={{
                    flexDirection: 'row',
                    borderColor: BOX_BORDER_COLOR,
                    borderWidth: 1,
                    padding: 4,
                    borderRadius: 4,
                    marginRight: 4,
                  }}>
                  <Text>{item} </Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = communicationEmailHolder.filter(
                        elem => elem != item,
                      );
                      setCommunicationEmailHolder(updatedList);
                      // setSearchState({...searchState, searchInput: ''});
                    }}
                    name="cross"
                    size={18}
                    // style={{paddingLeft: 4}}
                    color="#828282"
                  />
                </View>
              ))}
            </View>

            <Spacer />

            <Text style={styles.nameStyle}>Business Email</Text>
            <TextInput
              placeholder="Enter Business Email"
              value={part2.busMail}
              style={styles.textInputStyle}
              onBlur={() => {
                let updatedList = [...businessEmailHolder, part2.busMail];
                setBusinessEmailHolder(updatedList);
                console.log("commMail jjjjjjj",updatedList);
                setPart2({...part2, busMail: ""});
              }}
              onChangeText={e => {
                setPart2({...part2, busMail: e});
              }}
            />

<View
              style={{
                flexDirection: 'row',
                width: '100%',
                overflow: 'hidden',
                flexWrap: 'wrap',
                marginTop: 4,
              }}>
              {businessEmailHolder.map((item, index) => (
                <View
                  key={`index${index}`}
                  style={{
                    flexDirection: 'row',
                    borderColor: BOX_BORDER_COLOR,
                    borderWidth: 1,
                    padding: 4,
                    borderRadius: 4,
                    marginRight: 4,
                  }}>
                  <Text>{item} </Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = commMobileHolder.filter(
                        elem => elem != item,
                      );
                      setCommMobileHolder(updatedList);
                      // setSearchState({...searchState, searchInput: ''});
                    }}
                    name="cross"
                    size={18}
                    // style={{paddingLeft: 4}}
                    color="#828282"
                  />
                </View>
              ))}
            </View>

            <Spacer />

            <Text style={styles.nameStyle}>Joining Date</Text>
            <TouchableOpacity
              onPress={() => {
                setMfd(true);
              }}
              style={{
                height: 48,
                backgroundColor: '#fff',
                borderColor: '#D9D9D9',
                borderRadius: BORDER_RADIUS,
                borderWidth: 1,
                justifyContent: 'center',
                alignItems: 'flex-start',
                paddingHorizontal: 10,
              }}>
              <Text style={{color: '#BFBFBF'}}>
                {moment(part2.mdf).format('YYYY/MMM/DD')}
              </Text>
            </TouchableOpacity>

            <Spacer />

            <Text style={styles.nameStyle}>Password</Text>
            <TextInput
              ref={passRef}
              placeholder="Enter Password"
              value={part2.password}
              style={styles.textInputStyle}
              onChangeText={e => {
                setPart2({...part2, password: e});
              }}
            />

            <Spacer />

            <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 8}}>
            <Text style={styles.nameStyle}>Incharge of</Text>
            <TouchableOpacity onPress={() => setCreateInchargeModal(true)} style={{padding: 4, borderWidth: 1, borderColor: PRIMARY_COLOR,  borderRadius: 20, marginLeft: 14, }}>
            <Ionicons name='add' size={18} style={{ }} />
            </TouchableOpacity>
            </View>

                  <View style={styles.container}>
        <MultiSelect
          style={styles.dropdown}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          // search
          data={inchargeData}
          labelField="NAME"
          valueField="ID"
          placeholder="Select Incharge Area"
          // searchPlaceholder="Search..."
          value={selectedIncharge}
          onChange={item => {
            setSelectedIncharge(item);
          }}
          selectedStyle={styles.selectedStyle}
        />
      </View>

            <Spacer />

            {/* Switch */}
            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
              <View style={{alignSelf: 'flex-start', flex: 1}}>
                <Text style={styles.textLableStyle}>Is NCF</Text>
                <Switch
                  value={part2.isNCF}
                  onValueChange={value => setPart2({...part2, isNCF: value})}
                  style={{alignSelf: 'baseline', marginLeft: -6}}
                />
              </View>
              <View style={{
                alignSelf: 'flex-start',
                flex: 1
                }}>
                <Text style={styles.textLableStyle}>Is Honorable</Text>
                <Switch
                  value={part2.isHonorable}
                  onValueChange={value => setPart2({...part2, isHonorable: value})}
                  style={{alignSelf: 'baseline', marginLeft: -6}}
                />
              </View>
            </View>
          </View>

          <SpacerWhite />

          <View style={styles.partViewStyle}>
            <Text style={styles.nameStyle}>Address Line 1</Text>
            <TextInput
              placeholder="Enter Address Line 1"
              value={part3.addline1}
              style={styles.textInputStyle}
              onChangeText={e => {
                setPart3({...part3, addline1: e});
              }}
            />

            <Spacer />

            <Text style={styles.nameStyle}>Address Line 2</Text>
            <TextInput
              placeholder="Enter Address Line 2"
              value={part3.addline2}
              style={styles.textInputStyle}
              onChangeText={e => {
                setPart3({...part3, addline2: e});
              }}
            />

            <Spacer />

            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              <View style={{flex: 1, marginRight: 5}}>
                <Text style={styles.nameStyle}>City</Text>
                <TextInput
                  placeholder="Enter City"
                  value={part3.city}
                  style={styles.textInputStyle}
                  onChangeText={e => {
                    setPart3({...part3, city: e});
                  }}
                />
              </View>

              <View style={{flex: 1, marginLeft: 5}}>
                <Text style={styles.nameStyle}>Pincode</Text>
                <TextInput
                  placeholder="Enter Pincode"
                  value={part3.pincode}
                  style={[styles.textInputStyle]}
                  onChangeText={e => {
                    setPart3({...part3, pincode: e});
                  }}
                />
              </View>
            </View>
          </View>

          <SpacerWhite />

          <View style={styles.partViewStyle}>
          <Text style={styles.nameStyle}>Federation</Text>
          <Dropdown
            style={[styles.dropdown, {flex: 1}]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={fed}
            search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Federation"
            searchPlaceholder="Search..."
            value={selectedDrpValues.fed}
            onChange={item => {
              // setValue(item.value);
              console.log('hello', item);
              setSelectedDrpValues({...selectedDrpValues, fed: item.ID});
              getUnit(item.ID);
              // setEventData({...eventData, selectedEventsValue: item.ID});
              // _getHashtags(item.ID);
            }}
          />

          <Spacer />

          <Text style={styles.nameStyle}>Unit</Text>
          <Dropdown
            style={[styles.dropdown, {flex: 1}]}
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
              getGroup(item.ID);
            }}
          />
          <Spacer />
          <Text style={styles.nameStyle}>Group</Text>
          <Dropdown
            style={[styles.dropdown, {flex: 1}]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={group}
            search
            maxHeight={300}
            labelField="NAME"
            valueField="ID"
            placeholder="Select Group"
            searchPlaceholder="Search..."
            value={selectedDrpValues.group}
            onChange={item => {
              console.log('hello group', item.ID);
              setSelectedDrpValues({...selectedDrpValues, group: item.ID});
            }}
          />
        </View>
        </ScrollView>

      <View style={styles.bottomViewStyle}>
        {/* <ActivityIndicator size="small" color="#0000ff" /> */}
        <TouchableOpacity
          onPress={onClose}
          style={styles.cancelButtonStyle}>
          <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={showUpdateBtn ? () => createMemberHandler() : null}
          style={styles.updateButtonStyle}>
          {showUpdateBtn ? (
            <Text style={{color: '#FFF', letterSpacing: 0.5}}>
              Create & Close
            </Text>
          ) : (
            <View>
              {/* <Text>Hi dkfdk</Text> */}
              <ActivityIndicator size="small" color="#FFF" />
            </View>
          )}
        </TouchableOpacity>
      </View>

      {date && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={part2.dob == '' ? new Date() : part2.dob}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setDate(false);
              return;
            }
            setDate(false);
            setPart2({...part2, dob: selectedDate});
          }}
        />
      )}

      {anniDate && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={part2.anniDate == null ? new Date() : part2.anniDate}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setAnniDate(false);
              return;
            }
            setAnniDate(false);
            setPart2({...part2, anniDate: selectedDate});
          }}
        />
      )}

      {mdf && (
        <DateTimePicker
          testID="dateTimePickerd2d3"
          value={part2.dob == '' ? new Date() : part2.dob}
          mode={'date'}
          // is24Hour={true}
          onChange={(event, selectedDate) => {
            if (event.type === 'dismissed') {
              setMfd(false);
              return;
            }
            setMfd(false);
            setPart2({...part2, mdf: selectedDate});
          }}
        />
      )}

      {createInchargeModal && <CreateIncharge getIncharge={getIncharge} onClose={() => setCreateInchargeModal(false)} />}
    </View>
    </Modal>
  );
};

export default CreateMember;

const styles = StyleSheet.create({
  nameStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 14,
  },
  chooseFileView: {
    height: 48,
    width: '100%',
    borderStyle: 'dashed',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedIMGStyle: {
    height: deviceHeight * 0.25,
    width: deviceWidth * 0.9,
    borderRadius: BORDER_RADIUS,
    marginTop: -47,
  },
  crossTouchableBtnStyle: {
    height: 48,
    width: 48,
    borderRadius: 48,
    backgroundColor: '#33333370',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    zIndex: 11,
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
    padding: 20,
    borderWidth: 1,
    borderColor: '#E9E9E9',
    borderRadius: BORDER_RADIUS,
  },
  textInputStyle: {
    flex: 1,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
  },
  dropdown: {
    height: 48,
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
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
