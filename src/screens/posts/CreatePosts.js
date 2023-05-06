import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  TextInput,
  Alert,
  FlatList,
  KeyboardAvoidingView,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../components/Header2';
import {MultiSelect} from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import {CheckBox} from 'react-native-elements';
import {
  apiCallPost,
  apiUploadImage,
  apiUploadImage1,
  apiUploadImagination,
  apiUploadPdf,
} from '../../services/Services';
import {androidCameraPermission} from '../../permissions/permissions';
import ImagePicker from 'react-native-image-crop-picker';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import moment from 'moment';
import {toast} from '../../global/GlobalFunctions';
import DocumentPicker from 'react-native-document-picker';
import {Modal} from 'react-native';
import {Switch} from 'react-native-elements';
import {useRef} from 'react';
import {Image as IMG} from 'react-native-compressor';
import {RichEditor, actions, RichToolbar} from 'react-native-pell-rich-editor';
import Editor2 from '../circulars/Editor2';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { err } from 'react-native-svg/lib/typescript/xml';

const APIKEY = 'uEasCQeYxENglqc9uiHQ5xRvjB73PtSi';
const APPLICATION_KEY = 'JCuYZ9tY949LohRi';

const imagesUrl = [];

// api/group/get
const data = [
  {label: 'Item 1', value: '1'},
  {label: 'Item 2', value: '2'},
  {label: 'Item 3', value: '3'},
  {label: 'Item 4', value: '4'},
  {label: 'Item 5', value: '5'},
  {label: 'Item 6', value: '6'},
  {label: 'Item 7', value: '7'},
  {label: 'Item 8', value: '8'},
];

const CreatePosts = ({navigation, getPosts, onClose, scaleX}) => {
  const hashRef = useRef(null);
  const maxTry = useRef(0);

  const richText = React.useRef();
  const saveInfo = React.useRef(null);

  const [personSuggestList, setPersonSuggestList] = useState([]);
  const [intelliSense, setIntelliSense] = useState(false);

  const [hashtagsData, setHashtagsData] = useState([]);
  const [unitsData, setUnitsData] = useState([]);
  const [groupsData, setGroupsData] = useState([]);
  const [federationsData, setFederationsData] = useState([]);
  const [multiSelected, setMultiSelected] = useState([]);
  const [description, setDescription] = useState('');

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  const [selectedHashtags, setSelectedHashtags] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);

  const [loader, setLoader] = useState(false);

  const [unitStatus, setUnitStatus] = useState(true);
  const [groupStatus, setGroupStatus] = useState(true);
  const [shareWithin, setShareWithin] = useState(false);

  const [groupLoader, setGroupLoader] = useState(false);

  const [hashText, setHashText] = useState('');

  const [hashData, setHashData] = useState([]);

  const [imagesUrl, setImagesUrl] = useState({
    image1: '',
    image1Uri: '',
    image2: '',
    image2Uri: '',
    image3: '',
    image3Uri: '',
  });

  const [enteredHTI, setEnteredHTI] = useState([]);

  const [editorModal, setEditorModal] = useState(false);

  const [radioIndicator, setRadioIndicator] = useState('P');

  useEffect(() => {
    getHashtags();
    getUnits();
    getGroups();
    getFederations();
    setTimeout(() => {
      scaleX.value = 1;
    }, 320);
    // getAllMembers();
    // getGroups();
  }, []);

  const getFederations = async () => {
    let memberGetUser = null;
    const resMemAsy = await AsyncStorage.getItem('GET_USER');
    if (resMemAsy) {
      let parsed = await JSON.parse(resMemAsy);
      memberGetUser = parsed;
    }
    console.log('resMemAsy', memberGetUser);

    let user = null;
    const resAsy = await AsyncStorage.getItem('COOKIE');
    if (resAsy) {
      let parsed = await JSON.parse(resAsy);
      user = parsed;
    }
    console.log('parsed', user);

    var federationFilter = '';

    if (user.FEDERATION_ID != 0) {
      federationFilter = ' AND ID=' + user.FEDERATION_ID;
    }

    var unitFilter = '';

    if (user.UNIT_ID != 0) {
      unitFilter =
        ' AND ID=(SELECT FEDERATION_ID FROM unit_master WHERE ID=' +
        user.UNIT_ID +
        ')';
    }

    var groupFilter = '';

    if (user.GROUP_ID != 0) {
      groupFilter =
        ' AND ID=(SELECT FEDERATION_ID FROM unit_master WHERE ID=(SELECT UNIT_ID FROM group_master WHERE ID=' +
        user.GROUP_ID +
        '))';
    }

    var homeFederationFilter = '';

    if (this.federationID == 0 && this.unitID == 0 && this.groupID == 0) {
      homeFederationFilter = ' AND ID=' + memberGetUser.FEDERATION_ID;
    }

    let res = await apiCallPost('api/federation/get', {
      filter:
        ' AND STATUS=1' +
        federationFilter +
        unitFilter +
        groupFilter +
        homeFederationFilter,
    });
    setFederationsData(res.data);
  };

  const _postHandler = async fromWitch => {
    try {
      if (groupLoader) {
        return;
      }
      setLoader(true);

      if (saveInfo.current == '') {
        toast('Pleasse Write Something');
        return;
      }

      if (unitStatus == false) {
        if (selectedUnits.length == 0) {
          toast('Please Select Units');
          return;
        }
      }

      if (groupStatus == false) {
        if (selectedGroups.length == 0) {
          toast('Please Select Groups');
          return;
        }
      }

      if (
        shareWithin == false &&
        radioIndicator != 'P' &&
        radioIndicator == 'G' &&
        multiSelected.length == 0
      ) {
        toast('Please Select Groups');
        return;
      }
      if (
        shareWithin == false &&
        radioIndicator != 'P' &&
        radioIndicator == 'U' &&
        multiSelected.length == 0
      ) {
        toast('Please Select Units');
        return;
      }
      if (
        shareWithin == false &&
        radioIndicator != 'P' &&
        radioIndicator == 'F' &&
        multiSelected.length == 0
      ) {
        toast('Please Select Federations');
        return;
      }

      let hStr = '';

      for (let i = 0; i < selectedHashtags.length; i++) {
        for (let j = 0; j < hashtagsData.length; j++) {
          if (selectedHashtags[i] === hashtagsData[j].ID) {
            hStr = hStr + hashtagsData[j].NAME + ',';
            break;
          }
        }
      }

      hStr = hStr.slice(0, hStr.length - 1);
      console.log('enteredHTI', enteredHTI);
      for (let i = 0; i < enteredHTI.length; i++) {
        hStr = hStr + ',' + enteredHTI[i];
      }

      let m1 = hashText.trim();
      m1 = m1.replace(/#/g, '');
      let newHA = m1.split(' ');
      newHA.forEach(item => {
        item.trim();
      });
      let newHA2 = newHA.map(item => `#${item}`);

      let temp4 = '';

      for (let i = 0; i < newHA2.length; i++) {
        temp4 = temp4 + newHA2[i];
      }

      temp4 = temp4.trim();

      let result7 = temp4.replace(/#/g, ',');

      if (result7[0] == ',') {
        result7 = result7.slice(1);
      }

      let a = result7.slice(result7.length - 1);
      console.log('\n\na', a);

      let typeID = '';
      selectedGroups.toString();

      selectedGroups.forEach(item => {
        typeID = typeID + item + ',';
      });

      let v1 = typeID.slice(0, typeID.length - 1);
      typeID = v1;

      if (groupStatus && unitStatus) {
        typeID = 0;
      }

      let myArr = hashText.split('#');
      let myStr = '';

      let updatedArr = myArr.map(item => item.trim());

      for (let i = 0; i < updatedArr.length; i++) {
        if (updatedArr[i] == '') {
          continue;
        }

        myStr = myStr + ',' + updatedArr[i];
      }

      if (myStr[0] == ',') {
        myStr = myStr.slice(1);
      }

      let allTypeId = null;
      if (shareWithin && radioIndicator == 'G') {
        allTypeId = groupsData.map((item, index) => item.ID);
        console.log('allTypeId', allTypeId);
      } else if (shareWithin && radioIndicator == 'U') {
        allTypeId = unitsData.map((item, index) => item.ID);
        console.log('unit allTypeId', allTypeId);
      } else if (shareWithin && radioIndicator == 'F') {
        allTypeId = federationsData.map((item, index) => item.ID);
        console.log('federation allTypeId', allTypeId);
      }

      let body = {
        CLIENT_ID: 1,
        COMMENT_COUNT: 0,
        DESCRIPTION: description,
        HASHTAGS: myStr,
        IMAGE_URL1: imagesUrl.image1 ? imagesUrl.image1 : ' ',
        IMAGE_URL2: imagesUrl.image2 ? imagesUrl.image2 : ' ',
        IMAGE_URL3: imagesUrl.image3 ? imagesUrl.image3 : ' ',
        IS_DELETED: false,
        LIKE_COUNT: 0,
        MEMBER_ID: global.userID,
        POST_CREATED_DATETIME: moment(new Date()).format('YYYY-MM-DD HH:mm:SS'),
        POST_CREATED_MEMBER_ID: 0,
        POST_STATUS: fromWitch == 'Draft' ? 'D' : 'P',
        POST_TYPE:
          radioIndicator == 'P'
            ? 'P'
            : radioIndicator == 'G'
            ? 'G'
            : radioIndicator == 'U'
            ? 'U'
            : 'F',
        STATUS: 1,
        TYPE_ID:
          radioIndicator == 'P'
            ? '0'
            : shareWithin
            ? allTypeId.join()
            : multiSelected.join(),
      };

      console.log('boddddy', body);
      // return;

      let res = await apiCallPost('api/post/addpost', body);

      console.log('create post', res);
      if (res.code === 200) {
        toast('Post Uploaded Successfully');
        setLoader(false);
        getPosts();
        onClose();
      } else {
        toast('Something Went Wrong');
        return;
      }
      // console.log('\n\n\n normal post call execution ended');
    } catch (error) {
      console.log('error while posting ', error);
    } finally {
      setLoader(false);
    }
  };

  const getGroups = async () => {
    let memberGetUser = null;
    const resMemAsy = await AsyncStorage.getItem('GET_USER');
    if (resMemAsy) {
      let parsed = await JSON.parse(resMemAsy);
      memberGetUser = parsed;
    }
    console.log('resMemAsy', memberGetUser);

    let user = null;
    const resAsy = await AsyncStorage.getItem('COOKIE');
    if (resAsy) {
      let parsed = await JSON.parse(resAsy);
      user = parsed;
    }
    console.log('parsed', user);

    var federationFilter = '';

    if (user.FEDERATION_ID != 0) {
      federationFilter = ' AND FEDERATION_ID=' + user.FEDERATION_ID;
    }

    var unitFilter = '';

    if (user.UNIT_ID != 0) {
      unitFilter = ' AND UNIT_ID=' + user.UNIT_ID;
    }

    var groupFilter = '';

    if (user.GROUP_ID != 0) {
      groupFilter = ' AND ID=' + user.GROUP_ID;
    }

    var homeGroupFilter = '';

    if (user.FEDERATION_ID == 0 && user.UNIT_ID == 0 && user.GROUP_ID == 0) {
      homeGroupFilter = ' AND ID=' + memberGetUser.GROUP_ID;
    }

    let fil =
      ' AND STATUS=1' +
      federationFilter +
      unitFilter +
      groupFilter +
      homeGroupFilter;
    setGroupLoader(true);
    let res = await apiCallPost('api/group/get', {
      // filter: ' AND ID=' + str,
      filter: fil,
    });
    console.log('get group ', res.code);
    console.log('get group ', res.count);

    setGroupsData(res.data);
    setGroupLoader(false);
  };

  const getUnits = async () => {
    let memberGetUser = null;
    const resMemAsy = await AsyncStorage.getItem('GET_USER');
    if (resMemAsy) {
      let parsed = await JSON.parse(resMemAsy);
      memberGetUser = parsed;
    }
    console.log('resMemAsy', memberGetUser);

    let user = null;
    const resAsy = await AsyncStorage.getItem('COOKIE');
    if (resAsy) {
      let parsed = await JSON.parse(resAsy);
      user = parsed;
    }
    console.log('parsed', user);

    let federationFilter = '';

    if (user.FEDERATION_ID != 0) {
      federationFilter = ' AND FEDERATION_ID=' + user.FEDERATION_ID;
    }

    let unitFilter = '';

    if (user.UNIT_ID != 0) {
      unitFilter = ' AND ID=' + user.UNIT_ID;
    }

    let groupFilter = '';

    if (user.GROUP_ID != 0) {
      groupFilter =
        ' AND ID=(SELECT UNIT_ID FROM group_master WHERE ID=' +
        user.GROUP_ID +
        ')';
    }

    let homeUnitFilter = '';

    if (user.FEDERATION_ID == 0 && user.UNIT_ID == 0 && user.GROUP_ID == 0) {
      homeUnitFilter = ' AND ID=' + memberGetUser.UNIT_ID;
    }

    let res = await apiCallPost('api/unit/get', {
      filter:
        ' AND STATUS=1' +
        federationFilter +
        unitFilter +
        groupFilter +
        homeUnitFilter,
    });
    setUnitsData(res.data);
    // console.log("get unit ",res)
  };

  const getHashtags = async () => {
    let res = await apiCallPost('api/hashtag/get', {});
    // scaleX.value = 1;

    setHashtagsData(res.data);
    // console.log("get hashtag ",res)
  };

  // console.log("selected groups", selectedGroups);

  //   const _photoSelector = async (photoNumber, image) => {
  //     try {
  //       // let res = await DocumentPicker.pickSingle({
  //       //   type: [DocumentPicker.types.images],
  //       // });

  //       // console.log('single pick', res);

  //       setLoader(true);
  //       let photoRes = await apiUploadImagination(
  //         'upload/uploadPostImage',
  //         image,
  //       );
  //       console.log('photoRes', photoRes);
  //       if (photoRes?.code === 200) {
  //         console.log('photoRes', photoRes);
  //         console.log('\n\nphoto uploaded successfully');
  //         if (photoNumber === 1) {
  //           setImagesUrl({
  //             ...imagesUrl,
  //             image1: photoRes.name,
  //             image1Uri: image.path,
  //           });
  //         } else if (photoNumber === 2) {
  //           setImagesUrl({
  //             ...imagesUrl,
  //             image2: photoRes.name,
  //             image2Uri: image.path,
  //           });
  //         } else if (photoNumber === 3) {
  //           setImagesUrl({
  //             ...imagesUrl,
  //             image3: photoRes.name,
  //             image3Uri: image.path,
  //           });
  //         }
  //         return;
  //       }
  //     } catch (err) {
  //       // if (DocumentPicker.isCancel(err)) {
  //       //   console.log('Canceled from single doc picker');
  //       // } else {
  // console.log("error in _photoselector");
  //       // _photoSelector(photoNumber, image);
  //       // alert('Not Successfully Selected Please Select It Again');
  //       // throw err;
  //       // }
  //     } finally {
  //       setLoader(false);
  //     }
  //   };

  const _photoSelector = async (photoNumber, image) => {
    try {
      // let permissionStatus = androidCameraPermission();

      // if (permissionStatus) {

      // let res = await DocumentPicker.pickSingle({
      //   type: [DocumentPicker.types.images],
      // });

      // console.log('single pick', res);

      setLoader(true);
      const result = await IMG.compress(image.path, {
        compressionMethod: 'auto',
      });

      console.log('\n\n\n\nHIIIIIIIIIIII result', result);
      console.log('HIIIIIIIIIIII result', result);
      console.log('HIIIIIIIIIIII result', result);
      console.log('HIIIIIIIIIIII result', result);
      let photoRes = await apiUploadImagination(
        'upload/uploadPostImage',
        image,
      );
      if (photoRes.code === 200) {
        maxTry.current = 0;
        console.log('photoRes', photoRes);
        if (photoNumber === 1) {
          setImagesUrl({
            ...imagesUrl,
            image1: photoRes.name,
            image1Uri: image.path,
          });
        } else if (photoNumber === 2) {
          setImagesUrl({
            ...imagesUrl,
            image2: photoRes.name,
            image2Uri: image.path,
          });
        } else if (photoNumber === 3) {
          setImagesUrl({
            ...imagesUrl,
            image3: photoRes.name,
            image3Uri: image.path,
          });
        }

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
        console.error('error in _photoSelector ', err);
        maxTry.current = maxTry.current + 1;

        if (maxTry.current <= 5) {
          _photoSelector(photoNumber, image);
        }

        if (maxTry.current >= 6) {
          toast('Not Able to Select Image Successfully Try Again');
        }
        // alert('Not Successfully Selected Please Select It Again');
        // alert('Unknown Error: ' + JSON.stringify(err));
        // throw err;
      }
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
            // width: 300,
            // height: 400,
            mediaType: 'photo',
            // compressImageMaxHeight: 1280,
            // compressImageMaxWidth: 960,
            // compressImageQuality: 0.9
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
            // width: 300,
            // height: 400,
            mediaType: 'photo',
            // compressImageMaxHeight: 1280,
            // compressImageMaxWidth: 960,
            // compressImageQuality: 0.9
            // cropping: true,
          }).then(async image => {
            console.log('\n\n\n\nimage from camera', image);
            await _photoSelector(number, image);
          });
        },
      },
    ]);
  };

  const Spacer = () => {
    return <View style={{height: 20}}></View>;
  };

  const getPersons = async text => {
    console.log('\n\n Text', text);
    console.log('text length', text.length);

    if (text.length < 2) {
      return;
    }
    try {
      let res = await apiCallPost('api/member/get', {
        filter: ` AND (NAME like '%${text}%')`,
        sortKey: 'NAME',
        sortValue: 'ASC',
      });

      console.log('get Person count', res.count);
      console.log('get Person code', res.code);
      if (res.code === 200) {
        setPersonSuggestList(res.data);
      }
    } catch (error) {
      console.error('get person ', error);
    }
  };

  async function getRelatedHashTags(text) {
    console.log('search Text', text);
    console.log('search Text length', text.length);
    let newText = text.replace(/#/g, '');
    // alert(text);
    // if(newText.length <= 1){
    //     setHashData([]);
    //     return;
    // }
    let res = await apiCallPost('api/hashtag/get', {
      filter: ` AND ( NAME like '%${newText}%' )`,
    });
    setHashData(res.data);
    // console.log("get hashtag ",res)
  }

  function replaceLast(find, replace, string) {
    var lastIndex = string.lastIndexOf(find);

    if (lastIndex === -1) {
      return string;
    }

    var beginString = string.substring(0, lastIndex);
    var endString = string.substring(lastIndex + find.length);

    return beginString + replace + endString;
  }
  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
        {/* <Header/> */}
        <Header2 onBack={onClose} title={'Add Post'} />
        {/* <SubHeader title="Add Post"    /> */}

        {editorModal && (
          <Editor2
            description={description}
            setDescription={setDescription}
            onClose={() => setEditorModal(false)}
          />
        )}

        {loader ? (
          <View
            style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
            <ActivityIndicator color={'#FF4B4B'} size={'large'} />
          </View>
        ) : (
          <ScrollView style={{flex: 1}}>
            <View style={{padding: 16}}>
              <View style={{paddingHorizontal: 0}}>
                <TouchableOpacity
                  onPress={() => {
                    newPhotoSelector(1);

                    // _photoSelector(1)
                  }}
                  style={styles.chooseImageTouchableBtnStyle}>
                  <MaterialIcons name="add" size={24} color="black" />
                  <Text style={styles.chooseIMGTextStyle}>Choose Image 1</Text>
                </TouchableOpacity>

                {imagesUrl.image1Uri != '' && (
                  <TouchableOpacity
                    onPress={() =>
                      setImagesUrl({...imagesUrl, image1Uri: '', image1: ''})
                    }
                    style={[
                      styles.crossTouchableBtnStyle,
                      {alignSelf: 'flex-end'},
                    ]}>
                    <Entypo name="cross" size={34} color="#FFF" style={{}} />
                  </TouchableOpacity>
                )}
                {imagesUrl.image1Uri != '' && (
                  <Image
                    source={{uri: imagesUrl.image1Uri}}
                    style={styles.selectedIMGStyle}
                    // resizeMode="center"
                  />
                )}

                <TouchableOpacity
                  onPress={() => {
                    newPhotoSelector(2);

                    // _photoSelector(2)
                  }}
                  style={styles.chooseImageTouchableBtnStyle}>
                  <MaterialIcons name="add" size={24} color="black" />
                  <Text style={styles.chooseIMGTextStyle}>Choose Image 2</Text>
                </TouchableOpacity>

                {imagesUrl.image2Uri != '' && (
                  <TouchableOpacity
                    onPress={() =>
                      setImagesUrl({...imagesUrl, image2Uri: '', image2: ''})
                    }
                    style={[
                      styles.crossTouchableBtnStyle,
                      {alignSelf: 'flex-end'},
                    ]}>
                    <Entypo name="cross" size={34} color="#FFF" style={{}} />
                  </TouchableOpacity>
                )}
                {imagesUrl.image2Uri != '' && (
                  <Image
                    source={{uri: imagesUrl.image2Uri}}
                    style={styles.selectedIMGStyle}
                    // resizeMode="center"
                  />
                )}

                <TouchableOpacity
                  onPress={() => {
                    newPhotoSelector(3);

                    // _photoSelector(2)
                  }}
                  style={styles.chooseImageTouchableBtnStyle}>
                  <MaterialIcons name="add" size={24} color="black" />
                  <Text style={styles.chooseIMGTextStyle}>Choose Image 3</Text>
                </TouchableOpacity>

                {imagesUrl.image3Uri != '' && (
                  <TouchableOpacity
                    onPress={() =>
                      setImagesUrl({...imagesUrl, image3Uri: '', image3: ''})
                    }
                    style={[
                      styles.crossTouchableBtnStyle,
                      {alignSelf: 'flex-end'},
                    ]}>
                    <Entypo name="cross" size={34} color="#FFF" style={{}} />
                  </TouchableOpacity>
                )}
                {imagesUrl.image3Uri != '' && (
                  <Image
                    source={{uri: imagesUrl.image3Uri}}
                    style={styles.selectedIMGStyle}
                    // resizeMode="cover"
                    // resizeMode="center"
                  />
                )}
              </View>
              <Spacer />

              {/* <Text style={styles.textLableStyle}>Write Something</Text>
              <View style={styles.container}>
                <TextInput
                  value={discription}
                  placeholderTextColor='#828282'
                  placeholder='Write Something'
                  multiline={true}
                  numberOfLines={3}
                  onChangeText={e => {
                    setDiscription(e);
                    if (e[e.length - 1] == '@' || intelliSense) {
                      console.log('yessssssss');
                      setIntelliSense(true);
                      let splArr = e.split('@');
                      getPersons(splArr[splArr.length - 1]);
                    }
                    console.log('\n\n\n\nlast word', e[e.length - 1]);
                    // if()

                    // console.log('textinptu',splArr);
                    // getPersons(splArr[splArr.length - 1]);
                  }}
                  style={{
                    flex: 1,
                    backgroundColor: '#fff',
                    borderRadius: BORDER_RADIUS,
                    padding: 10,
                    textAlignVertical: 'top',
                    fontFamily: 'Poppins-Regular',
                    color: '#2E2E2E',
                  }}
                />
              </View>

              {intelliSense && personSuggestList.length >= 1  && (
                <View style={{padding: 10,maxHeight: deviceHeight * 0.25,}}>
                <ScrollView
                  horizontal
                  contentContainerStyle={{padding:10}}
                  style={{
                    width: '100%',
                    
                    backgroundColor: 'yellow',
                    borderWidth: 0.7,
                    borderColor: '#A9A9A9',
                    borderRadius: BORDER_RADIUS,
                    maxHeight: deviceHeight * 0.4,
                    overflow: 'hidden',
                    backgroundColor: '#fff',
                  }}>
                  <FlatList
                  nestedScrollEnabled={true}
                  showsVerticalScrollIndicator={false}
                    data={personSuggestList}
                    // style={{backgroundColor: 'green', flex:1}}
                    renderItem={({item, index}) => (
                      <Text
                      style={{paddingBottom: 14,  fontFamily: 'Poppins-Regular', color: '#828282', fontSize: 12}}
                        onPress={() => {
                          setIntelliSense(false);
                          setPersonSuggestList([]);
                          let lastindex = discription.lastIndexOf('@');
                          let firstpart = discription.slice(0, lastindex);
                          let secondpart = '@' + item.NAME;
                          setDiscription(firstpart + secondpart);
                        }}>
                        {item.NAME}
                      </Text>
                    )}
                  />
                </ScrollView>
                </View>
              )} */}

              <Spacer />

              <Text style={styles.textLableStyle}>Write Something</Text>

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
                  <Text style={{color: '#fff', fontFamily: 'Poppins-Regular'}}>
                    Write Something
                  </Text>
                </TouchableOpacity>
              </View>

              <Spacer />

              <Text style={styles.textLableStyle}>HashTags</Text>
              <TextInput
                ref={hashRef}
                // onBlur={() => setHashSuggestion(false)}
                // onFocus={() => setHashSuggestion(true)}
                placeholder="Type HashTags"
                placeholderTextColor="#828282"
                multiline={true}
                numberOfLines={3}
                value={hashText}
                onChangeText={e => {
                  setHashText(e);
                  if(e == undefined || e == null) return
                  let arr = e.split(' ');
                  let lastWord = arr[arr.length - 1];
                  lastWord = lastWord.trim();
                  // console.log('lastWord', lastWord);
                  global.SEARCH_TEXT = lastWord;
                  getRelatedHashTags(lastWord);
                }}
                style={{
                  borderRadius: BORDER_RADIUS,
                  borderWidth: 1,
                  borderColor: '#D9D9D9',
                  paddingHorizontal: 10,
                  textAlignVertical: 'top',
                  backgroundColor: '#fff',
                  color: '#2E2E2E',
                }}
              />

              <View style={{padding: 10}}>
                {hashRef.current?.isFocused() && hashData && hashData.length >= 1 && (
                  <ScrollView
                    nestedScrollEnabled={true}
                    contentContainerStyle={{paddingVertical: 15}}
                    style={{
                      borderWidth: 0.7,
                      borderColor: '#A9A9A9',
                      borderRadius: BORDER_RADIUS,
                      maxHeight: deviceHeight * 0.4,
                      overflow: 'hidden',
                      backgroundColor: '#fff',
                    }}>
                    {hashData.map((item, index) => {
                      return (
                        <Text
                          style={{
                            paddingBottom: 14,
                            paddingHorizontal: 15,
                            fontFamily: 'Poppins-Regular',
                            color: '#828282',
                            fontSize: 12,
                          }}
                          onPress={() => {
                            let temp = item.NAME;
                            let hT = hashText;
                            let splittedArr = hashText.split('#');
                            let m1 = replaceLast(global.SEARCH_TEXT, '', hT);

                            let res = m1 + ' ' + '#' + temp + ' ';
                            setHashText(res);

                            global.SEARCH_TEXT = '';
                          }}
                          key={`index_${index}`}>
                          {item.NAME}
                        </Text>
                      );
                    })}
                  </ScrollView>
                )}
              </View>

              {/* <Spacer /> */}

              <Text style={styles.textLableStyle}>Sharing Type</Text>

              <View
                style={{
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  overflow: 'hidden',
                }}>
                <CheckBox
                  center
                  title="Public"
                  checkedIcon="dot-circle-o"
                  uncheckedIcon="circle-o"
                  textStyle={{fontWeight: ''}}
                  containerStyle={{
                    // backgroundColor: '#d9d9d9',
                    backgroundColor: '#F2F2F2',
                    borderWidth: 0,
                  }}
                  checked={radioIndicator === 'P' ? true : false}
                  onPress={() => {
                    setRadioIndicator('P');
                    setMultiSelected([]);
                  }}
                />
                <CheckBox
                  center
                  title="Federation"
                  checkedIcon="dot-circle-o"
                  uncheckedIcon="circle-o"
                  textStyle={{fontWeight: ''}}
                  containerStyle={{
                    // backgroundColor: '#d9d9d9',
                    backgroundColor: '#F2F2F2',
                    borderWidth: 0,
                  }}
                  style={{backgroundColor: 'red'}}
                  checked={radioIndicator === 'F' ? true : false}
                  onPress={() => {
                    setRadioIndicator('F');
                    setMultiSelected([]);
                  }}
                />
                <CheckBox
                  center
                  title="Unit"
                  checkedIcon="dot-circle-o"
                  uncheckedIcon="circle-o"
                  textStyle={{fontWeight: ''}}
                  containerStyle={{
                    // backgroundColor: '#d9d9d9',
                    backgroundColor: '#F2F2F2',
                    borderWidth: 0,
                  }}
                  checked={radioIndicator === 'U' ? true : false}
                  onPress={() => {
                    setRadioIndicator('U');
                    setMultiSelected([]);
                  }}
                />
                <CheckBox
                  center
                  title="Group"
                  checkedIcon="dot-circle-o"
                  uncheckedIcon="circle-o"
                  textStyle={{fontWeight: ''}}
                  containerStyle={{
                    // backgroundColor: '#d9d9d9',
                    backgroundColor: '#F2F2F2',
                    borderWidth: 0,
                  }}
                  style={{backgroundColor: 'red'}}
                  checked={radioIndicator === 'G' ? true : false}
                  onPress={() => {
                    setRadioIndicator('G');
                    setMultiSelected([]);
                  }}
                />
              </View>

              <Spacer />

              {/* Switch */}
              {radioIndicator != 'P' && (
                <View style={{alignSelf: 'flex-start', flexDirection: 'row'}}>
                  <Text style={styles.textLableStyle}>Share Within</Text>
                  {groupLoader && (
                    <ActivityIndicator size={'small'} color={SECONDARY_COLOR} />
                  )}

                  <Switch
                    value={shareWithin}
                    onValueChange={value => setShareWithin(value)}
                  />
                  <Text style={styles.textLableStyle}>
                    {shareWithin ? 'All' : ''}
                  </Text>
                </View>
              )}
            </View>

            {!shareWithin && radioIndicator != 'P' && (
              <View style={[styles.container, {marginHorizontal: 20}]}>
                <MultiSelect
                  style={styles.dropdown}
                  placeholderStyle={styles.placeholderStyle}
                  selectedTextStyle={styles.selectedTextStyle}
                  inputSearchStyle={styles.inputSearchStyle}
                  itemTextStyle={styles.itemTextStyle}
                  iconStyle={styles.iconStyle}
                  search
                  data={
                    radioIndicator == 'U'
                      ? unitsData
                      : radioIndicator == 'G'
                      ? groupsData
                      : radioIndicator == 'F'
                      ? federationsData
                      : []
                  }
                  // activeColor="#c4efff"
                  activeColor="#FF7A7A"
                  labelField="NAME"
                  valueField="ID"
                  placeholder={
                    radioIndicator == 'U'
                      ? 'Select Units'
                      : radioIndicator == 'G'
                      ? 'Select Groups'
                      : radioIndicator == 'F'
                      ? 'Select Federations'
                      : ''
                  }
                  searchPlaceholder="Search..."
                  value={multiSelected}
                  onChange={item => {
                    // console.log('selected units', item);
                    setMultiSelected(item);
                    // getGroups(item);
                  }}
                  selectedStyle={styles.selectedStyle}
                />
              </View>
            )}
            <Spacer />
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
            <Text
              style={{
                color: '#FF4B4B',
                letterSpacing: 0.5,
                fontFamily: 'Poppins-Regular',
                fontSize: 12,
              }}>
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={showUpdateBtn ? () => _postHandler('Draft') : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text
                style={{
                  color: '#FFF',
                  letterSpacing: 0.5,
                  fontFamily: 'Poppins-Regular',
                  fontSize: 12,
                }}>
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
            onPress={showUpdateBtn ? () => _postHandler() : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text
                style={{
                  color: '#FFF',
                  letterSpacing: 0.5,
                  fontFamily: 'Poppins-Regular',
                  fontSize: 12,
                }}>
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
      </View>
    </Modal>
  );
};

export default CreatePosts;

const styles = StyleSheet.create({
  container: {
    // padding: 16
    // borderWidth: 1,
    // borderColor: '#000'
    borderWidth: 1,
    borderColor: '#D9D9D9',
    borderRadius: BORDER_RADIUS,
  },
  text: {
    paddingBottom: 4,
  },
  textLableStyle: {
    fontFamily: 'Poppins-Medium',
    fontSize: 15,
    color: '#2E2E2E',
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
    backgroundColor: '#fff'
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
    marginHorizontal: 3.5,
  },
  dropdown: {
    height: 48,
    // backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    // borderBottomColor: 'gray',
    // borderBottomWidth: 0.5,
    color: '#2E2E2E',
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
    fontSize: 14,
    color: '#828282',
  },
  selectedTextStyle: {
    fontSize: 14,
    color: '#000',
  },
  itemTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: '#000',
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 14,
    color: '#2E2E2E',
  },
  icon: {
    marginRight: 5,
  },
  selectedStyle: {
    borderRadius: 12,
    // borderWidth: 1,
    // borderColor: '#000'
    color: '#2E2E2E',
  },
  crossTouchableBtnStyle: {
    height: 48,
    width: 48,
    borderRadius: 48,
    backgroundColor: '#33333370',
    justifyContent: 'center',
    alignItems: 'center',
    color: '#2E2E2E',
    // position: 'absolute',
    // top: 55,
    // right: 25,
    // position: 'absolute',
    // marginTop: 80,
    marginRight: 10,
    zIndex: 11,
  },
  chooseImageTouchableBtnStyle: {
    width: '100%',
    height: 48,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 14,
  },
  chooseIMGTextStyle: {
    fontFamily: 'Poppins-Regular',
    textAlignVertical: 'center',
    textAlign: 'center',
    color: '#000',
    fontSize: 14,
  },
  selectedIMGStyle: {
    height: deviceHeight * 0.4,
    width: deviceWidth * 0.5,
    borderRadius: BORDER_RADIUS,
    marginTop: -47,
    alignSelf: 'center',
  },
});
