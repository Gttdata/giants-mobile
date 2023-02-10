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
} from 'react-native';
import React, {useEffect, useState} from 'react';
import Header2 from '../../components/Header2';
import {MultiSelect} from 'react-native-element-dropdown';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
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

const CreatePosts = ({navigation, getPosts, onClose}) => {
  const hashRef = useRef(null);

  const [allMember, setAllMember] = useState([]);
  const [personSuggestList, setPersonSuggestList] = useState([]);
  const [intelliSense, setIntelliSense] = useState(false);

  const [hashSuggestion, setHashSuggestion] = useState(false);

  const [hashtagsData, setHashtagsData] = useState([]);
  const [unitsData, setUnitsData] = useState([]);
  const [groupsData, setGroupsData] = useState([]);
  const [imagesHolder, setImagesHolder] = useState([]);
  const [imageesMaster, setImagesMaster] = useState([]);
  const [discription, setDiscription] = useState('');

  const [showUpdateBtn, setShowUpdateBtn] = useState(true);

  const [selectedHashtags, setSelectedHashtags] = useState([]);
  const [selectedUnits, setSelectedUnits] = useState([]);
  const [selectedGroups, setSelectedGroups] = useState([]);

  const [loader, setLoader] = useState(false);

  const [unitStatus, setUnitStatus] = useState(true);
  const [groupStatus, setGroupStatus] = useState(true);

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

  const [show, setShow] = useState(false);
  const [hashtagsTextInput, setHashtagsTextInput] = useState('');
  const [enteredHTI, setEnteredHTI] = useState([]);

  const [m1, setm1] = useState('');
  const [m2, setm2] = useState('');
  const [m3, setm3] = useState('');

  const [newH, setNewH] = useState('');
  useEffect(() => {
    getHashtags();
    getUnits();
    // getAllMembers();
    // getGroups();
  }, []);

  const _postHandler = async () => {
    try {
      setLoader(true);

      if (discription == '') {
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

      // let result = newH.replace(/#/g, ',');
      // let m1 = newH.trim();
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

      let body = {
        MEMBER_ID: global.userID,
        POST_TYPE: selectedGroups.length > 1 ? 'G' : 'U',
        DESCRIPTION: discription,
        IMAGE_URL1: imagesUrl.image1 ? imagesUrl.image1 : ' ',
        IMAGE_URL2: imagesUrl.image2 ? imagesUrl.image2 : ' ',
        IMAGE_URL3: imagesUrl.image3 ? imagesUrl.image3 : ' ',
        STATUS: 1,
        // HASHTAGS: result7 == ',' ? "" : result7 ,
        HASHTAGS: myStr,
        CLIENT_ID: 1,
        TYPE_ID: typeID,

        GROUPS: groupStatus ? [0] : selectedGroups,
        UNITS: unitStatus ? [0] : selectedUnits,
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

  const getGroups = async items => {
    let str = '';
    items.forEach(id => {
      str = str + id + ',';
    });
    str = str.slice(0, str.length - 1);
    // console.log('my str', str);
    // console.log('type of ', typeof str);  " AND STATUS=1  AND UNIT_ID in (13)"
    // return;

    if (items.length > 1) {
      str = str;
    }

    let filterString =
      items.length > 1
        ? ` AND STATUS=1 AND UNIT_ID IN (${str})`
        : ` AND ID=${str}`;

    let fil = ` AND STATUS=1 AND UNIT_ID IN (${str})`;

    let res = await apiCallPost('api/group/get', {
      // filter: ' AND ID=' + str,
      filter: fil,
    });
    // console.log('get group ', res);

    setGroupsData(res.data);
  };

  const getUnits = async () => {
    let res = await apiCallPost('api/unit/get', {});
    setUnitsData(res.data);
    // console.log("get unit ",res)
  };

  const getHashtags = async () => {
    let res = await apiCallPost('api/hashtag/get', {});
    setHashtagsData(res.data);
    // console.log("get hashtag ",res)
  };

  // console.log("selected groups", selectedGroups);

  const _photoSelector = async (photoNumber, image) => {
    try {
      // let res = await DocumentPicker.pickSingle({
      //   type: [DocumentPicker.types.images],
      // });

      // console.log('single pick', res);

      setLoader(true);
      let photoRes = await apiUploadImagination(
        'upload/uploadPostImage',
        image,
      );
      console.log('photoRes', photoRes);
      if (photoRes?.code === 200) {
        console.log('photoRes', photoRes);
        console.log('\n\nphoto uploaded successfully');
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
    } catch (err) {
      // if (DocumentPicker.isCancel(err)) {
      //   console.log('Canceled from single doc picker');
      // } else {

      _photoSelector(photoNumber, image);
      // alert('Not Successfully Selected Please Select It Again');
      // throw err;
      // }
    } finally {
      setLoader(false);
    }
  };

  const _addImages = async () => {
    let permissionStatus = await androidCameraPermission();

    if (permissionStatus) {
      ImagePicker.openPicker({
        width: 300,
        height: 400,
        maxFiles: 3,
        multiple: true,
        mediaType: 'photo',
        compressImageQuality: 0.7,
        // cropping: true,
      })
        .then(image => {
          // console.log(image);
          setImagesMaster(image);
          let refinedImages = [];

          for (let i = 0; i < image.length; i++) {
            if (i < 3) {
              refinedImages.push({uri: image[i].path});
            } else {
              break;
            }
          }
          setImagesHolder(refinedImages);

          return image;
        })
        .then(image => {
          console.log('helllllllllllllllllllllllllllllllllllllllllo');
          console.log(image);
          // alert("hi");
          // return(

          Alert.alert(
            'Upload Images',
            'Do you want to upload selected images',
            [
              {
                text: 'Cancel',
                onPress: () => console.log('Cancel Pressed'),
                style: 'cancel',
              },
              {
                text: 'OK',
                onPress: async () => {
                  // console.log('Cancel Pressed');

                  let res = await apiUploadImage1(image[0]);
                  setm1(res.name);
                  console.log(res);
                  if (res.code == 200 && image[1]) {
                    let res2 = await apiUploadImage1(image[1]);
                    setm2(res2.name);

                    if (res2.code == 200 && image[2]) {
                      let res3 = await apiUploadImage1(image[2]);
                      setm3(res3.name);
                    }
                  }
                },
              },
            ],
          );
        });
    }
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
                    Alert.alert(
                      'Image',
                      'Do you want take photo or pick from gallery',
                      [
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
                              await _photoSelector(1, image);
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
                              await _photoSelector(1, image);
                            });
                          },
                        },
                      ],
                    );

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
                    Alert.alert(
                      'Image',
                      'Do you want take photo or pick from gallery',
                      [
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
                              await _photoSelector(2, image);
                            });
                          },
                          style: 'cancel',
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
                              await _photoSelector(2, image);
                            });
                          },
                        },
                      ],
                    );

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
                    Alert.alert(
                      'Image',
                      'Do you want take photo or pick from gallery',
                      [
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
                              await _photoSelector(3, image);
                            });
                          },
                          style: 'cancel',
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
                              await _photoSelector(3, image);
                            });
                          },
                        },
                      ],
                    );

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

              <Text style={styles.textLableStyle}>Write Something</Text>
              <View style={styles.container}>
                <TextInput
                  value={discription}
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
              )}

              <Spacer />

              <Text>HashTags</Text>
              <TextInput
                ref={hashRef}
                // onBlur={() => setHashSuggestion(false)}
                // onFocus={() => setHashSuggestion(true)}
                placeholder="Type HashTags"
                multiline={true}
                numberOfLines={3}
                value={hashText}
                onChangeText={e => {
                  setHashText(e);
                  let arr = e.split(' ');
                  let lastWord = arr[arr.length - 1];
                  lastWord = lastWord.trim();
                  console.log('lastWord', lastWord);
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
                }}
              />

              <View style={{padding: 10}}>
                {hashRef.current?.isFocused() && hashData.length >= 1 && (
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
                          style={{paddingBottom: 14, paddingHorizontal: 15, fontFamily: 'Poppins-Regular', color: '#828282', fontSize: 12}}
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

              <Spacer />
              {/* <Spacer />
              <Spacer />

              <Text style={styles.textLableStyle}>Hashtags</Text>

              <TextInput
                value={newH}
                placeholder='Enter Hashtags'
                numberOfLines={1}
                multiline={true}
                onChangeText={e => setNewH(e)}
                style={{
                  minHeight: 48,
                  width: '100%',
                  backgroundColor: '#fff',
                  // borderColor: '#a9a9a9',
                  borderColor: '#D9D9D9',
                  borderRadius: BORDER_RADIUS,
                  borderWidth: 0.7,
                  paddingHorizontal:10,
                }}
              /> */}
              {/* <Text style={{fontFamily: 'Poppins-Regular', fontSize: 9}}>
                Enter names preceding # followed by space like (#Sangli)
              </Text> */}

              {/* <MultiSelect
              style={[
                styles.dropdown,
                {borderWidth: 1, borderColor: '#D9D9D9'},
              ]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              search
              data={hashtagsData}
              activeColor="#FF7A7A"
              labelField="NAME"
              valueField="ID"
              placeholder="Select Hashtags"
              searchPlaceholder="Search..."
              value={selectedHashtags}
              onChange={item => {
                setSelectedHashtags(item);
              }}
              renderLeftIcon={
                () => null
                // <AntDesign
                //   style={styles.icon}
                //   color="black"
                //   name="Safety"
                //   size={20}
                // />
              }
              selectedStyle={styles.selectedStyle}
            /> */}

              {/* <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                overflow: 'hidden',
                marginTop: 8,
              }}>
              {enteredHTI.map((item, index) => (
                <TouchableOpacity
                  onPress={() => {
                    let filteredList = enteredHTI.filter(elem => {
                      // return elem != item ? elem
                      if (elem != item) {
                        return true;
                      } else return false;
                    });

                    setEnteredHTI(filteredList);
                  }}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 0.5,
                    borderRadius: BORDER_RADIUS + 2,
                    marginRight: 6,
                    marginBottom: 12,
                    paddingHorizontal: 7,
                  }}>
                  <Text
                    key={`_key=${index}`}
                    style={{
                      fontFamily: 'Poppins-Regular',
                      paddingVertical: 4,
                      paddingHorizontal: 7,
                    }}>
                    {item}
                  </Text>
                  <TouchableOpacity
                    style={{
                      borderWidth: 1,
                      // padding: 2,
                      borderRadius: 9,
                      borderColor: '#000',
                    }}>
                    <Entypo name="cross" size={10} />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View> */}

              {/* <TouchableOpacity
              onPress={() => setShow(!show)}
              style={{
                flexDirection: 'row',
                alignSelf: 'flex-end',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text>Add Hashtags</Text>
              <AntDesign
                name={show ? 'up' : 'down'}
                size={14}
                style={{marginLeft: 7}}
              />
            </TouchableOpacity> */}
              {/* {show ? (
              <View style={{}}>
                <TextInput
                  style={{
                    borderWidth: 1,
                    borderColor: '#D9D9D9',
                    borderRadius: BORDER_RADIUS,
                    height: 48,
                  }}
                  placeholder="Enter Hashtags"
                  value={hashtagsTextInput}
                  onChangeText={e => setHashtagsTextInput(e)}
                />
                <Text
                  onPress={() => {
                    // let temp = enteredHTI.map();
                    let temp = [...enteredHTI];
                    temp.push(hashtagsTextInput);

                    setEnteredHTI(temp);
                    setHashtagsTextInput('');
                  }}
                  style={styles.addBtnStyle}>
                  Add
                </Text>
              </View>
            ) : null} */}

              <Spacer />

              <Text style={styles.textLableStyle}>Units</Text>

              {/* Switch */}
              <View style={{alignSelf: 'flex-start'}}>
                <Text>{unitStatus ? 'All' : 'None'}</Text>
                <Switch
                  value={unitStatus}
                  onValueChange={value => setUnitStatus(value)}
                />
              </View>

              {unitStatus == false && (
                <View style={styles.container}>
                  <MultiSelect
                    style={styles.dropdown}
                    placeholderStyle={styles.placeholderStyle}
                    selectedTextStyle={styles.selectedTextStyle}
                    inputSearchStyle={styles.inputSearchStyle}
                    iconStyle={styles.iconStyle}
                    search
                    data={unitsData}
                    // activeColor="#c4efff"
                    activeColor="#FF7A7A"
                    labelField="NAME"
                    valueField="ID"
                    placeholder="Select Units"
                    searchPlaceholder="Search..."
                    value={selectedUnits}
                    onChange={item => {
                      // console.log('selected units', item);
                      setSelectedUnits(item);
                      getGroups(item);
                    }}
                    renderLeftIcon={
                      () => null
                      // <AntDesign
                      //   style={styles.icon}
                      //   color="black"
                      //   name="Safety"
                      //   size={20}
                      // />
                    }
                    selectedStyle={styles.selectedStyle}
                  />
                </View>
              )}

              <Spacer />

              <>
                <Text style={styles.textLableStyle}>Groups</Text>

                {/* Switch */}
                <View style={{alignSelf: 'flex-start'}}>
                  <Text>{groupStatus ? 'All' : 'None'}</Text>
                  <Switch
                    value={groupStatus}
                    onValueChange={value => setGroupStatus(value)}
                  />
                </View>
                {groupStatus == false && (
                  <View style={styles.container}>
                    <MultiSelect
                      style={styles.dropdown}
                      placeholderStyle={styles.placeholderStyle}
                      selectedTextStyle={styles.selectedTextStyle}
                      inputSearchStyle={styles.inputSearchStyle}
                      iconStyle={styles.iconStyle}
                      search
                      data={groupsData}
                      activeColor="#FF7A7A"
                      labelField="NAME"
                      valueField="ID"
                      placeholder="Select Groups"
                      searchPlaceholder="Search..."
                      value={selectedGroups}
                      onChange={item => {
                        setSelectedGroups(item);
                      }}
                      renderLeftIcon={
                        () => null
                        // <AntDesign
                        //   style={styles.icon}
                        //   color="black"
                        //   name="Safety"
                        //   size={20}
                        // />
                      }
                      selectedStyle={styles.selectedStyle}
                    />
                  </View>
                )}
              </>
            </View>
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
            onPress={showUpdateBtn ? () => _postHandler() : null}
            style={styles.updateButtonStyle}>
            {showUpdateBtn ? (
              <Text style={{color: '#FFF', letterSpacing: 0.5}}>
                Post & Close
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
  textLableStyle: {fontFamily: 'Poppins-Medium', fontSize: 15},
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
  dropdown: {
    height: 48,
    // backgroundColor: 'transparent',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    // borderBottomColor: 'gray',
    // borderBottomWidth: 0.5,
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
    fontSize: 16,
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
    // borderWidth: 1,
    // borderColor: '#000'
  },
  crossTouchableBtnStyle: {
    height: 48,
    width: 48,
    borderRadius: 48,
    backgroundColor: '#33333370',
    justifyContent: 'center',
    alignItems: 'center',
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
