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
import {BORDER_RADIUS, BOX_BORDER_COLOR, storagemmkv} from '../../../constants/Constants';
import {Dropdown} from 'react-native-element-dropdown';
import ImagePicker from 'react-native-image-crop-picker';
import {apiCallPost, apiUploadImagination} from '../../../services/Services';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import {toast} from '../../../global/GlobalFunctions';
import AddProjectType from '../AddProjectType';
import Editor2 from '../../circulars/Editor2';
import BeneficieryEditor from './BeneficieryEditor';

const Spacer = () => <View style={{height: 14}} />;

const CURRENT_STATUS = [
  {NAME: 'Upcoming', ID: 'P'},
  {NAME: 'In Progress', ID: 'S'},
  {NAME: 'On hold', ID: 'H'},
  {NAME: 'Completed', ID: 'C'},
];

const CreateProject = ({_getProjects, onClose}) => {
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
    getProjects();
  }, []);

  const createProjectHandler = async callType => {
    if (date.value == null) {
      toast('Please Select Date');
      return;
    } else if (projectName == '') {
      toast('Please Enter Project Name');
      return;
    } else if (selectedProject == '') {
      toast('Please Select Project Type');
      return;
    } else if (selectedCurrentStatus == '') {
      toast('Please Select Current Status');
      return;
    }

    // setShowUpdateBtn(false);
    let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
    let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
    let GROUP_ID = storagemmkv.getNumber('GROUP_ID');

    let body = {
      FEDERATION_ID_TO_SHOW: FEDERATION_ID,
      UNIT_ID_TO_SHOW: UNIT_ID,
      GROUP_ID_TO_SHOW: GROUP_ID,
      AWARDS_RECEIVED: enteredAward.join(),
      BENIFICIERY_DETAILS: beneficieryDetails,
      CLIENT_ID: 1,
      CREATOR_ID: global.userID,
      CURRENT_STATUS: selectedCurrentStatus,
      DATE_OF_PROJECT: moment(date.value).format('YYYY-MM-DD'),
      IS_DELETED: false,
      // DESCRIPTION:  projectDescription,
      DESCRIPTION: description,
      PHOTO1: projectData.photo1,
      PHOTO2: projectData.photo2,
      PHOTO3: projectData.photo3,
      PROJECT_NAME: projectName,
      PROJECT_TYPE_ID: selectedProject,
      STATUS: callType == 'P' ? 'P' : 'D',
      TOTAL_EXPENSES: parseInt(totalExpenses),
    };

    console.log('create body', body);
    // return;

    let res = await apiCallPost('api/groupProjects/create', body);

    console.log('create res', res);
    if (res.code == 200) {
      setShowUpdateBtn(true);
      toast('Project Created Successfully');
      _getProjects();
      onClose();
    } else {
      setShowUpdateBtn(true);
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
        let filteredList = res.data.filter((item) => {
          if(item.ID == 43){
            return true;
          }else return false;
        })
        console.log("\n\n\n\n")
        console.log("\n\n\n\nfilteredList",filteredList);
        // setProjectList(res.data);
        setProjectList(filteredList);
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
            compressImageMaxHeight: 1280,
            compressImageMaxWidth: 960,
            compressImageQuality: 0.9,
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
            compressImageMaxHeight: 1280,
            compressImageMaxWidth: 960,
            compressImageQuality: 0.9,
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
        <Header2 onBack={onClose} title={'Add Project'} />

        {editorModal && (
          <Editor2
            description={description}
            setDescription={setDescription}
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
            <ActivityIndicator color={'#FF4B4B'} size={'large'} />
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
                itemTextStyle={styles.itemTextStyle}
                iconStyle={styles.iconStyle}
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
                  console.log('hellooooooo', item.ID);
                  setSelectedProject(item.ID);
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
              // onSubmitEditing={() => {
              //   let updatedList = [...enteredAward, awardTextinput];
              //   setEnteredAward(updatedList);
              //   setAwardTextinput('');
              // }}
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
            style={[styles.textInputStyle, {height: 90, textAlignVertical: 'top'}]}
            value={projectDescription}
            onChangeText={e => {
                setProjectDescription(e);
            }}
          />

<Spacer/> */}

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

            {/* <Spacer/>


          <Text style={styles.textLableStyle}>Beneficiery details</Text>
          <TextInput
            placeholder="Enter Beneficiery details"
            placeholderTextColor={'#828282'}
            multiline={true}
            numberOfLines={3}
            style={[styles.textInputStyle, {height: 90, textAlignVertical: 'top'}]}
            value={beneficieryDetails}
            onChangeText={e => {
              setBeneficieryDetails(e);
            }}
          /> */}

            <Spacer />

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

            {projectData.photo1Uri != '' && (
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
            {projectData.photo1Uri != '' && (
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

            {projectData.photo2Uri != '' && (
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
            {projectData.photo2Uri != '' && (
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

            {projectData.photo3Uri != '' && (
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
            {projectData.photo3Uri != '' && (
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
            onPress={showUpdateBtn ? () => createProjectHandler() : null}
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
            onPress={showUpdateBtn ? () => createProjectHandler('P') : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>Publish</Text>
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

export default CreateProject;
