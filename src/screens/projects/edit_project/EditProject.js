import {
  Text,
  View,
  Modal,
  Alert,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../../components/Header2';
import {styles} from './Styles';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {
  BASE_URL,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PRIMARY_COLOR,
} from '../../../constants/Constants';
import {Dropdown} from 'react-native-element-dropdown';
import ImagePicker from 'react-native-image-crop-picker';
import {
  apiCallPost,
  apiCallPut,
  apiUploadImagination,
} from '../../../services/Services';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import {toast} from '../../../global/GlobalFunctions';
import AddProjectType from '../AddProjectType';
import {MathJaxSvg} from 'react-native-mathjax-html-to-svg';
import BeneficieryEditor from '../create_project/BeneficieryEditor';
import Editor2 from '../../circulars/Editor2';

const Spacer = () => <View style={{height: 14}} />;

const CURRENT_STATUS = [
  {NAME: 'Upcoming', ID: 'P'},
  {NAME: 'In Progress', ID: 'S'},
  {NAME: 'On hold', ID: 'H'},
  {NAME: 'Completed', ID: 'C'},
];

const EditProject = ({item, _getProjects, onClose}) => {
  console.log('\n\n\n\nprops item', item);

  const [addProjectTypeModal, setAddProjectTypeModal] = useState(false);

  const [date, setDate] = useState({
    visible: false,
    value: null,
  });

  const [loader, setLoader] = useState(false);

  const [projectName, setProjectName] = useState('');
  const [totalExpenses, setTotalExpenses] = useState('');
  const [projectType, setProjectType] = useState('');

  const [projectList, setProjectList] = useState([]);

  const [selectedProjectTypeName, setSelectedProjectTypeName] = useState('');
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedCurrentStatus, setSelectedCurrentStatus] = useState('');

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);
  const [awardTextinput, setAwardTextinput] = useState('');
  const [enteredAward, setEnteredAward] = useState([]);
  const [projectDescription, setProjectDescription] = useState('');
  const [beneficieryDetails, setBeneficieryDetails] = useState('');

  const [editorModal, setEditorModal] = useState(false);
  const [editorBenModal, setEditorBenModal] = useState(false);
  const [description, setDescription] = useState('');

  console.log('totalExpensestotalExpenses', totalExpenses);
  console.log('totalExpensestotalExpenses', totalExpenses);

  const [projectData, setProjectData] = useState({
    date: new Date(),
    venue: '',
    fromTime: '',
    toTime: '',
    subjet: '',
    agenda: '',
    minutes: '',
    pdf1: '',
    pdf2: '',
    photo1: ' ',
    photo1Uri: '',
    photo2: ' ',
    photo2Uri: '',
    photo3: ' ',
    photo3Uri: '',
  });

  useEffect(() => {
    item.AWARDS_RECEIVED
      ? setEnteredAward(item.AWARDS_RECEIVED.split(','))
      : null;
    setDate({...date, value: item.DATE_OF_PROJECT});
    setProjectName(item.PROJECT_NAME);
    setSelectedProject(item.PROJECT_TYPE_ID);
    item.TOTAL_EXPENSES ? setTotalExpenses('' + item.TOTAL_EXPENSES) : null;
    setProjectDescription(item.DESCRIPTION);
    setBeneficieryDetails(item.BENIFICIERY_DETAILS);
    setSelectedCurrentStatus(item.CURRENT_STATUS);
    setSelectedProjectTypeName(item.PROJECT_TYPE_NAME);
    setProjectData({
      ...projectData,
      photo1: item.PHOTO1,
      photo2: item.PHOTO2,
      photo3: item.PHOTO3,
      photo1Uri: `${BASE_URL}static/groupProjectPhotos/${item.PHOTO1}`,
      photo2Uri: `${BASE_URL}static/groupProjectPhotos/${item.PHOTO2}`,
      photo3Uri: `${BASE_URL}static/groupProjectPhotos/${item.PHOTO3}`,
    });
    getProjects();
  }, []);

  const editProjectHandler = async (callType) => {
    let body = {
      // ARCHIVE_FLAG: item.ARCHIVE_FLAG,
      AWARDS_RECEIVED: enteredAward.join(),
      BENIFICIERY_DETAILS: beneficieryDetails,
      CLIENT_ID: 1,
      CREATOR_ID: global.userID,
      CURRENT_STATUS: selectedCurrentStatus,

      // CREATED_MODIFIED_DATE: item.CREATED_MODIFIED_DATE,
      DATE_OF_PROJECT: moment(date.value).format('YYYY-MM-DD'),
      DESCRIPTION: projectDescription,
      FEDERATION_ID: item.FEDERATION_ID,
      FEDERATION_NAME: item.FEDERATION_NAME,
      GROUP_ID: item.GROUP_ID,
      GROUP_NAME: item.GROUP_NAME,
      ID: item.ID,
      IS_DELETED: item.IS_DELETED,
      NAME: item.NAME,
      PROJECT_TYPE_NAME: selectedProjectTypeName,
      READ_ONLY: item.READ_ONLY,

      PHOTO1: projectData.photo1,
      PHOTO2: projectData.photo2,
      PHOTO3: projectData.photo3,
      PROJECT_NAME: projectName,
      PROJECT_TYPE_ID: selectedProject,
      PROJECT_TYPE_NAME: '',
      STATUS: callType == 'P' ? 'P' : 'D' ,
      TOTAL_EXPENSES: parseInt(totalExpenses),
      UNIT_ID: item.UNIT_ID,
      UNIT_NAME: item.UNIT_NAME,
      WEB_STATUS: item.WEB_STATUS,
      GROUP_ID_TO_SHOW: item.GROUP_ID,
      FEDERATION_ID_TO_SHOW: item.FEDERATION_ID,
      UNIT_ID_TO_SHOW: item.UNIT_ID,
    };

    console.log('\n\nedit body', body);

    let res = await apiCallPut('api/groupProjects/update', body);

    console.log('edit res', res);
    if (res.code == 200) {
      toast('Project Updated Successfully');
      _getProjects();
      onClose();
    } else {
      toast('Something Went Wrong');
      return;
    }
  };

  const getProjects = async () => {
    try {
      let res = await apiCallPost('api/project/get', {
        filter: ' AND STATUS=1',
        sortKey: 'NAME',
        sortValue: 'asc',
      });

      console.log('getProject', res);
      if (res.code == 200) {
        setProjectList(res.data);
      }
    } catch (error) {
      console.warn('getProject error', error);
    }
  };

  const _photoSelector = async (photoNumber, image) => {
    try {
      setLoader(true);
      let photoRes = await apiUploadImagination(
        'upload/groupProjectPhotos',
        image,
        "GA"
      );
      if (photoRes.code === 200) {
        console.log('photoRes', photoRes);
        if (photoNumber === 1) {
          setProjectData({
            ...projectData,
            photo1: photoRes.name,
            photo1Uri: image.path,
          });
        } else if (photoNumber === 2) {
          setProjectData({
            ...projectData,
            photo2: photoRes.name,
            photo2Uri: image.path,
          });
        } else if (photoNumber === 3) {
          setProjectData({
            ...projectData,
            photo3: photoRes.name,
            photo3Uri: image.path,
          });
        }

        return;
      }
      // }
    } catch (err) {
      console.warn('error while selecting pdf', err);
      // if (DocumentPicker.isCancel(err)) {
      //If user canceled the document selection
      // console.log('Canceled from single doc picker');
      // alert('Canceled from single doc picker');
      // } else {
      // For Unknown Error

      _photoSelector(photoNumber, image);

      // alert('Not Successfully Selected Please Select It Again');//////++++++++
      // alert('Unknown Error: ' + JSON.stringify(err));
      // throw err;
      // }
    } finally {
      setLoader(false);
    }
  };

  const newPhotoSelector = async number => {
    Alert.alert('Image', 'Do you want take photo or pick from gallery', [
      {
        text: 'Cancel',
        onPress: () => {},
        style: 'cancel',
      },
      {
        text: 'Gallery',
        onPress: () => {
          ImagePicker.openPicker({
            width: 300,
            height: 400,
            mediaType: 'photo',
            // cropping: true
          }).then(async image => {
            console.log('gallery', image);
            await _photoSelector(number, image);
          });
        },
      },
      {
        text: 'Camera',
        onPress: () => {
          ImagePicker.openCamera({
            width: 300,
            height: 400,
            mediaType: 'photo',
            // cropping: true,
          }).then(async image => {
            console.log('\n\n\n\nimage from camera', image);
            await _photoSelector(number, image);
          });
        },
      },
    ]);
  };
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
        <Header2 onBack={onClose} title={'Edit Project'} />

        {editorModal && (
          <Editor2
            description={projectDescription}
            setDescription={setProjectDescription}
            onClose={() => setEditorModal(false)}
          />
        )}

        {editorBenModal && (
          <BeneficieryEditor
            description={beneficieryDetails}
            setDescription={setBeneficieryDetails}
            onClose={() => setEditorBenModal(false)}
          />
        )}

        {loader ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator size={'large'} color={PRIMARY_COLOR} />
          </View>
        ) : (
          <ScrollView style={{flex: 1, padding: 10}}>
            <Text style={styles.textLableStyle}>Date</Text>
            <TouchableOpacity
              onPress={() => {
                setDate({...date, visible: true});
              }}
              style={styles.dateContainer}>
              <Text
                style={{
                  fontFamily: 'Poppins-Regular',
                  fontSize: 12,
                  color: '#828282',
                  marginBottom: -2,
                }}>
                {date.value == null
                  ? 'Select Date'
                  : moment(date.value).format('DD/MMM/YYYY')}
              </Text>
              <Feather name="calendar" size={24} color="#FF7A7A" />
            </TouchableOpacity>

            <Spacer />

            <Text style={styles.textLableStyle}>Project Name</Text>
            <TextInput
              placeholder="Enter Project Name"
              value={projectName}
              onChangeText={e => setProjectName(e)}
              placeholderTextColor={'#828282'}
              style={styles.textInputStyle}
            />

            <Spacer />

            <View style={{flexDirection: 'row'}}>
              <Text style={styles.textLableStyle}>Project Type </Text>
              <AntDesign
                onPress={() => setAddProjectTypeModal(true)}
                name="pluscircleo"
                size={18}
                style={{marginLeft: 10, marginBottom: 7}}
              />
            </View>
            <View
              style={{
                borderWidth: 0.7,
                borderColor: BOX_BORDER_COLOR,
                borderRadius: BORDER_RADIUS,
                paddingHorizontal: 10,
              }}>
              <Dropdown
                style={{flex: 1, height: 40, borderRadius: BORDER_RADIUS}}
                autoScroll={false}
                //   disable={circularListLoader}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                itemTextStyle={styles.itemTextStyle}
                data={projectList}
                search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Project Type"
                searchPlaceholder="Search..."
                value={selectedProject}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hellooooooo', item);
                  setSelectedProject(item.ID);
                  setSelectedProjectTypeName(item.NAME);
                }}
              />
            </View>

            <Spacer />

            <Text style={styles.textLableStyle}>
              Total Expenses (In Rupees)
            </Text>

            <TextInput
              placeholder="Enter Total Expenses"
              placeholderTextColor={'#828282'}
              value={totalExpenses}
              onChangeText={e => setTotalExpenses(e)}
              style={styles.textInputStyle}
              keyboardType="number-pad"
            />

            <Spacer />

            <Text style={styles.textLableStyle}>Awards Received</Text>
            <TextInput
              placeholder="Enter Awards Received"
              placeholderTextColor={'#828282'}
              style={styles.textInputStyle}
              value={awardTextinput}
              onBlur={() => {
                let updatedList = [...enteredAward, awardTextinput];
                setEnteredAward(updatedList);
                setAwardTextinput('');
              }}
              // onSubmitEditing={}
              onChangeText={e => {
                setAwardTextinput(e);
              }}
            />

            <View
              style={{
                flexDirection: 'row',
                overflow: 'hidden',
                flexWrap: 'wrap',
              }}>
              {enteredAward.map((item, index) => (
                <View
                  key={`key_${index}`}
                  style={{
                    borderColor: BOX_BORDER_COLOR,
                    borderWidth: 0.7,
                    flexDirection: 'row',
                    borderRadius: BORDER_RADIUS - 4,
                    paddingVertical: 4,
                    paddingHorizontal: 7,
                    marginRight: 4,
                    marginTop: 4,
                  }}>
                  <Text
                    style={{
                      fontFamily: 'Poppins-Regular',
                      fontSize: 12,
                      color: '#000',
                    }}>
                    {item}
                  </Text>
                  <Entypo
                    onPress={() => {
                      let updatedList = enteredAward.filter(
                        elem => elem != item,
                      );
                      setEnteredAward(updatedList);
                    }}
                    name="cross"
                    size={18}
                    style={{paddingLeft: 7}}
                    color="#828282"
                  />
                </View>
              ))}
            </View>

            <Spacer />

            {/* <Text style={styles.textLableStyle}>Project Description</Text>
    <TextInput
      placeholder="Enter Project Description"
      placeholderTextColor={'#828282'}
      multiline={true}
      numberOfLines={3}
      style={[
        styles.textInputStyle,
        {height: 90, textAlignVertical: 'top'},
      ]}
      value={projectDescription}
      onChangeText={e => {
        setProjectDescription(e);
      }}
    /> */}

            <Text style={styles.textLableStyle}>Project Description</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  setEditorModal(true);
                }}
                style={{
                  backgroundColor: '#1890ff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 10,
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text
                  style={{
                    color: '#fff',
                    fontFamily: 'Poppins-Regular',
                    fontSize: 12,
                  }}>
                  Project Description
                </Text>
              </TouchableOpacity>
            </View>

            <Spacer />

            {/* <Text style={styles.textLableStyle}>Beneficiery details</Text>
    <TextInput
      placeholder="Enter Beneficiery details"
      placeholderTextColor={'#828282'}
      multiline={true}
      numberOfLines={3}
      style={[
        styles.textInputStyle,
        {height: 90, textAlignVertical: 'top'},
      ]}
      value={beneficieryDetails}
      onChangeText={e => {
        setBeneficieryDetails(e);
      }}
    /> */}

            <Text style={styles.textLableStyle}>Beneficiery details</Text>

            <View style={{flexDirection: 'row'}}>
              <TouchableOpacity
                onPress={() => {
                  setEditorBenModal(true);
                }}
                style={{
                  backgroundColor: '#1890ff',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 10,
                  borderRadius: BORDER_RADIUS,
                }}>
                <Text
                  style={{
                    color: '#fff',
                    fontFamily: 'Poppins-Regular',
                    fontSize: 12,
                  }}>
                  Beneficiery details
                </Text>
              </TouchableOpacity>
            </View>

            <Spacer />

            <Text style={styles.textLableStyle}>Current Status</Text>
            <View
              style={{
                borderWidth: 0.7,
                borderColor: BOX_BORDER_COLOR,
                borderRadius: BORDER_RADIUS,
                paddingHorizontal: 10,
              }}>
              <Dropdown
                style={{flex: 1, height: 40, borderRadius: BORDER_RADIUS}}
                autoScroll={false}
                //   disable={circularListLoader}
                placeholderStyle={styles.placeholderStyle}
                selectedTextStyle={styles.selectedTextStyle}
                inputSearchStyle={styles.inputSearchStyle}
                iconStyle={styles.iconStyle}
                itemTextStyle={styles.itemTextStyle}
                data={CURRENT_STATUS}
                // search
                maxHeight={300}
                labelField="NAME"
                valueField="ID"
                placeholder="Select Current Status"
                searchPlaceholder="Search..."
                value={selectedCurrentStatus}
                onChange={item => {
                  // setValue(item.value);
                  console.log('hellooooooo Current Status', item.ID);
                  setSelectedCurrentStatus(item.ID);
                }}
              />
            </View>

            <TouchableOpacity
              onPress={() => {
                newPhotoSelector(1);
                // _photoSelector(1)f
              }}
              style={styles.chooseImageTouchableBtnStyle}>
              <MaterialIcons name="add" size={24} color="black" />
              <Text style={styles.chooseIMGTextStyle}>Choose Image 1</Text>
            </TouchableOpacity>

            {projectData.photo1 != ' ' && (
              <TouchableOpacity
                onPress={() =>
                  setProjectData({...projectData, photo1Uri: '', photo1: ''})
                }
                style={[
                  styles.crossTouchableBtnStyle,
                  {alignSelf: 'flex-end'},
                ]}>
                <Entypo name="cross" size={34} color="#FFF" style={{}} />
              </TouchableOpacity>
            )}
            {projectData.photo1 != ' ' && (
              <Image
                source={{uri: projectData.photo1Uri}}
                style={styles.selectedIMGStyle}
                // resizeMode="contain"
              />
            )}

            {/* Image 2 */}

            <TouchableOpacity
              onPress={() => {
                newPhotoSelector(2);
                // _photoSelector(1)f
              }}
              style={styles.chooseImageTouchableBtnStyle}>
              <MaterialIcons name="add" size={24} color="black" />
              <Text style={styles.chooseIMGTextStyle}>Choose Image 2</Text>
            </TouchableOpacity>

            {projectData.photo2 != ' ' && (
              <TouchableOpacity
                onPress={() =>
                  setProjectData({...projectData, photo2Uri: '', photo2: ''})
                }
                style={[
                  styles.crossTouchableBtnStyle,
                  {alignSelf: 'flex-end'},
                ]}>
                <Entypo name="cross" size={34} color="#FFF" style={{}} />
              </TouchableOpacity>
            )}
            {projectData.photo2 != ' ' && (
              <Image
                source={{uri: projectData.photo2Uri}}
                style={styles.selectedIMGStyle}
                // resizeMode="contain"
              />
            )}

            {/* Image 3 */}

            <TouchableOpacity
              onPress={() => {
                newPhotoSelector(3);
                // _photoSelector(1)f
              }}
              style={styles.chooseImageTouchableBtnStyle}>
              <MaterialIcons name="add" size={24} color="black" />
              <Text style={styles.chooseIMGTextStyle}>Choose Image 3</Text>
            </TouchableOpacity>

            {projectData.photo3 != ' ' && (
              <TouchableOpacity
                onPress={() =>
                  setProjectData({...projectData, photo3Uri: '', photo3: ''})
                }
                style={[
                  styles.crossTouchableBtnStyle,
                  {alignSelf: 'flex-end'},
                ]}>
                <Entypo name="cross" size={34} color="#FFF" style={{}} />
              </TouchableOpacity>
            )}
            {projectData.photo3 != ' ' && (
              <Image
                source={{uri: projectData.photo3Uri}}
                style={styles.selectedIMGStyle}
                // resizeMode="contain"
              />
            )}
          </ScrollView>
        )}

        <View style={styles.bottomViewStyle}>
          {/* <ActivityIndicator size="small" color="#0000ff" /> */}
          <TouchableOpacity
            onPress={() => {
              // navigation.goBack();
              onClose();
            }}
            style={styles.cancelButtonStyle}>
            <Text style={{color: '#FF4B4B', letterSpacing: 0.5}}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? () => editProjectHandler() : null}
            style={[styles.updateButtonStyle, {marginRight: 3.5}]}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>
                Save as Draft
              </Text>
            ) : (
              <View>
                {/* <Text>Hi dkfdk</Text> */}
                <ActivityIndicator size="small" color="#FFF" />
              </View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? () => editProjectHandler('P') : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>
                Publish
              </Text>
            ) : (
              <View>
                {/* <Text>Hi dkfdk</Text> */}
                <ActivityIndicator size="small" color="#FFF" />
              </View>
            )}
          </TouchableOpacity>
        </View>

        {addProjectTypeModal && (
          <AddProjectType
            getProjects={getProjects}
            onClose={() => setAddProjectTypeModal(false)}
          />
        )}

        {date.visible && (
          <DateTimePicker
            testID="dateTimePickerd2d3"
            value={date.date == null ? new Date() : date.visible}
            mode={'date'}
            // is24Hour={true}
            onChange={(event, selectedDate) => {
              if (event.type === 'dismissed') {
                setDate({...date, visible: false});
                return;
              }
              setDate({visible: false, value: selectedDate});
              // setMeetData({...meetData, date: selectedDate});
            }}
          />
        )}
      </View>
    </Modal>
  );
};

export default EditProject;
