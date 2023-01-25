import {
  StyleSheet,
  Text,
  View,
  FlatList,
  RefreshControl,
  PermissionsAndroid,
  ActivityIndicator,
  Animated
} from 'react-native';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import Header from '../../components/Header';
import SubHeader from '../../components/SubHeader';
import {
  BASE_URL,
  BORDER_RADIUS,
  deviceHeight,
  deviceWidth,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import {styles} from './styles';
import {Image} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import {apiCallPost} from '../../services/Services';
import PostShimmering from '../../components/PostShimmering';
import FullScreenLoader from '../../components/FullScreenLoader';
import {useFocusEffect} from '@react-navigation/native';
import CreateCircular from './CreateCircular';
import ViewCircular from './ViewCircular';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import RNFS from 'react-native-fs';
import FileViewer from "react-native-file-viewer";

const PAGE_SIZE = 6;

const Circulars = ({navigation}) => {
  const flatRef = useRef();
  const pageIndexRef = useRef(1);
  const lastPageIndexRef = useRef(4);
  const isLoadingRef = useRef(false);

  const [circularViewModal, setCircularViewModal] = useState({
    visible: false,
    data: '',
  });
  const [circularData, setCircularData] = useState([]);

  const [createCircularModal, setCreateCircularModal] = useState(false);

  const [lastIndex, setLastIndex] = useState(null);
  const [pageIndex, setPageIndex] = useState(1);
  const [loader, setLoader] = useState(false);
  const [footerLoader, setFooterLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [loaderAct, setLoaderAct] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      setPageIndex(1);
      setCircularData([]);
    });

    return unsubscribe;
  }, []);

  // useEffect(() => {
  //   // console.log('in effect pageIndex');
  //   _getCirculars();
  // }, [pageIndex]);

  useFocusEffect(
    useCallback(() => {
      _getCirculars();
    }, []),
  );

  const onRefresh = () => {
    // console.log("refreshing called");
    setRefreshing(true);
    _getCirculars();
    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  };

  const _createCircularHandler = useCallback(() => {
    navigation.navigate('CreateCircular_Stack');
  }, []);

  // console.log('flatlist count', circularData.length);
  const _getCirculars = async () => {
    try {
      if (pageIndex === 1) {
        setLoader(true);
      } else {
        setFooterLoader(true);
      }

      isLoadingRef.current = true;
      pageIndexRef.current = 1;

      let body = {
        filter: '',
        pageIndex: 1,
        pageSize: PAGE_SIZE,
        sortKey: 'CREATED_MODIFIED_DATE',
        sortValue: 'desc',
      };

      let res = await apiCallPost('api/circular/get', body);

      console.log('res getCirculars', res);
      if (res.code === 200) {
        if (pageIndex === 1) {
          setCircularData(res.data);
          isLoadingRef.current = false;
          let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
          lastPageIndexRef.current = lastPageNumber;
          return;
        }

        // setCircularData([...circularData, ...res.data]);
        // moreLoadRef.current = false;
        // let lastIDX = Math.ceil(res.count / 10);
        // setLastIndex(lastIDX);
      }
    } catch (error) {
      console.error('get Circulars :', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
    }
  };

  const ItemSeparatorComponent = () => (
    <View style={{height: 10, backgroundColor: '#FAFAFA', width: '100%'}} />
  );

  const ListFooterComponent = useCallback(
    () =>
      footerLoader ? (
        <View style={styles.footerStyle}>
          <ActivityIndicator color={SECONDARY_COLOR} size="large" />
        </View>
      ) : (
        <View style={{width: '100%', alignItems: 'flex-end', padding: 20}}>
          <FontAwesome5
            name="arrow-up"
            size={26}
            color={PRIMARY_COLOR}
            style={styles.goToUpBtnStyle}
            onPress={() =>
              flatRef.current.scrollToOffset({
                x: 0,
                y: 0,
                animated: true,
              })
            }
          />
        </View>
      ),
    [footerLoader],
  );

  const loadMoreCirculars = async pageIndex => {
    setFooterLoader(true);
    isLoadingRef.current = true;

    let res = await apiCallPost('api/circular/get', {
      filter: '',
      pageIndex: pageIndex,
      pageSize: PAGE_SIZE,
      sortKey: 'CREATED_MODIFIED_DATE',
      sortValue: 'desc',
    });

    setCircularData([...circularData, ...res.data]);
    isLoadingRef.current = false;
    setFooterLoader(false);
  };

  const onEndReached = () => {
    if (pageIndexRef.current >= lastPageIndexRef.current) return;
    if (isLoadingRef.current == false) {
      pageIndexRef.current = pageIndexRef.current + 1;
      loadMoreCirculars(pageIndexRef.current);
    }
  };

  const isPermitted = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
          {
            title: 'External Storage Write Permission',
            message: 'App needs access to Storage data',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        alert('Write permission err', err);
        return false;
      }
    } else {
      return true;
    }
  };

  const downloadCircular = async () => {
    if (await isPermitted()) {
      // const localFile = `${RNFS.DocumentDirectoryPath}/temporaryfile.${extension}`;
      const localFile = `${RNFS.DownloadDirectoryPath}/giantsDoc.pdf`;
      let options = {
        //Content to print
        // html:
        //   '<h1 style="text-align: center;"><strong>Hello Guys</strong></h1><p style="text-align: center;">Here is an example of pdf Print in React Native</p><p style="text-align: center;"><strong>Team About React</strong></p>',
        html: myHTML,
        //File Name
        fileName: 'test',
        //File directory
        directory: 'docs',
        // directory: localFile,
        // directory: RNFS.DownloadDirectoryPath,
      };

      try {
        let file = await RNHTMLtoPDF.convert(options);
        console.log("filePath",file.filePath);
        console.log("localFile", localFile);


         FileViewer.open(file.filePath) // absolute-path-to-my-local-file.
          .then(() => {
          // success
          })
          .catch((error) => {
          // error
          });
  
          // setFilePath(file.filePath);
          } catch (error) {
          console.error("file error", error);
          }

    }
  };

  const renderItem = ({item, index}) => {
    
    
    return (
    <View
      style={{
        padding: 10,
        backgroundColor: '#FFF',
        borderRadius: BORDER_RADIUS,
      }}>
      {/* Top View (image section) */}
      <View style={{flexDirection: 'row'}}>
        {/* Image View */}
        {item.CREATOR_PROFILE_IMAGE == null ||
        item.CREATOR_PROFILE_IMAGE.trim() == '' ? (
          <Image
            source={require('../../assets/user_avatar.jpg')}
            style={{height: 70, width: 70, borderRadius: 35}}
          />
        ) : (
          <Image
            // source={require('../../assets/Avataar.png')}
            source={{
              uri: `${BASE_URL}static/profileImage/${item.CREATOR_PROFILE_IMAGE}`,
            }}
            style={{height: 70, width: 70, borderRadius: 35}}
          />
        )}

        {/* Right side of image view */}
        <View style={{flex: 1, marginLeft: 7}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}>
            <Text style={styles.nameStyle}>{item.CREATOR_NAME}</Text>
            {item.SIGNING_AUTHORITY1 == global.userID ||
            item.SIGNING_AUTHORITY2 == global.userID ||
            item.SIGNING_AUTHORITY3 == global.userID ? (
              <Feather
                onPress={() => {
                  navigation.navigate('EditCircular_Stack', {
                    item,
                    from: 'editCircular',
                  });
                }}
                // style={{alignSelf: 'center'}}
                name="edit"
                size={24}
                color="#707070"
              />
            ) : null}
          </View>

          <Text style={styles.roleStyle}>{item.MEMBER_ROLE}</Text>

          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Feather
              name="calendar"
              size={13}
              color="#FF7A7A"
              style={{marginRight: 5}}
            />
            <Text style={styles.dateStyle}> {item.DATE} </Text>
          </View>
        </View>
      </View>

      {/* Unique Number */}
      <Text style={styles.uniqueStyle}>{item.CIRCULAR_NO}</Text>

      {/* Announcement */}
      <Text style={styles.annoucementStyle}>{item.CIRCULAR_TYPE_NAME}</Text>

      {/* Subject */}
      <Text style={styles.subject}>{item.SUBJECT}</Text>

      <View style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
        <Entypo
          onPress={() => setCircularViewModal({visible: true, data: item})}
          name="attachment"
          size={17}
          color="#000000A6"
          style={{paddingRight: 4}}
        />
        <Text onPress={() => {setCircularViewModal({visible: true, data: item})}} style={styles.detailTextStyle}>View Circular</Text>
      </View>
    </View>
  )};
  return (
    <View style={{flex: 1, backgroundColor: '#FAFAFA'}}>
      <View>
      <Header
        getOut={() => {
          // navigation.navigate('Login');
        }}
      />
      </View>
      {global.roleName == 'Federation President' ||
      global.roleName == 'Group President' ||
      global.roleName == 'Unit Director' ? (
        <SubHeader
          title="Circulars"
          onPress={() => {
            setCreateCircularModal(true);
          }}
        />
      ) : null}

      <View style={{padding: 10, height: deviceHeight, width: deviceWidth}}>
        {/* {loader && <FullScreenLoader />} */}
        {loaderAct && <FullScreenLoader />}
        {/* {loader && <PostShimmering />} */}

        {loader ? (
          <PostShimmering />
        ) : (
          <FlatList
            data={circularData}
            // estimatedItemSize={180}
            showsVerticalScrollIndicator={false}
            ItemSeparatorComponent={ItemSeparatorComponent}
            ref={flatRef}
            keyExtractor={(_, index) => `keys_${index}`}
            ListFooterComponent={ListFooterComponent}
            contentContainerStyle={{paddingBottom: 246}}
            onEndReached={onEndReached}
            onEndReachedThreshold={0.05}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
            }
            renderItem={renderItem}
          />
        )}
      </View>

      {createCircularModal && (
        <CreateCircular
          _getCirculars={_getCirculars}
          onClose={() => setCreateCircularModal(false)}
        />
      )}

      {circularViewModal.visible && (
        <ViewCircular
          data={circularViewModal.data}
          onClose={() => setCircularViewModal({visible: false, data: ''})}
          leftID={circularViewModal.data.LETTER_HEAD_ID ? circularViewModal.data.LETTER_HEAD_ID : ''}
          DATE={circularViewModal.data.DATE}
          S1= { circularViewModal.data.SIGNING_AUTHORITY1 ? {S1: true, ID:circularViewModal.data.SIGNING_AUTHORITY1} : {S1: false, ID : ''} }
          S2={ circularViewModal.data.SIGNING_AUTHORITY2 ? {S2: true, ID:circularViewModal.data.SIGNING_AUTHORITY2} : {S2: false, ID : ''} }
          S3={ circularViewModal.data.SIGNING_AUTHORITY3 ? {S3: true, ID:circularViewModal.data.SIGNING_AUTHORITY3} : {S3: false, ID : ''} }
        />
      )}
    </View>
  );
};

export default Circulars;

// const styles = StyleSheet.create({});
