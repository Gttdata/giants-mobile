import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import SubHeader from '../../components/SubHeader';
import Header2 from '../../components/Header2';
import {BASE_URL, BORDER_RADIUS, BOX_BORDER_COLOR, PRIMARY_COLOR, SECONDARY_COLOR, SHIMMERING_HIGHLITER} from '../../constants/Constants';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {apiCallPost} from '../../services/Services';
import {useSelector} from 'react-redux';
import {Image} from 'react-native';
import moment from 'moment';
import {toast} from '../../global/GlobalFunctions';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

const width = Dimensions.get('screen').width;
  
const data = [0, 0, 0, 0];
const PostsComments = ({onClose, _increaseCommentCount, ID}) => {
  const [commentList, setCommentList] = useState([]);
  const [comment, setComment] = useState('');
  const [commentLoader, setCommentLoader] = useState(false);
  const [lastIndex, setLastIndex] = useState(null);
  const [pageIndex, setPageIndex] = useState(1);
  const [loader, setLoader] = useState(false);
  const [footerLoader, setFooterLoader] = useState(false);

  const [commentCount, setCommentCount] = useState(0);
  
  const state = useSelector(state => state.user);

  useEffect(() => {
    _getCommentList();
  }, [pageIndex]);

  useEffect(() => {
    _getCommentList();
  }, []);

  const _getCommentList = async () => {
    try {
      if (pageIndex === 1) {
        setLoader(true);
      } else {
        setFooterLoader(true);
      }
      let body = {
        filter: ` AND POST_ID=${ID}`,
        pageIndex: pageIndex,
        pageSize: 10,
      };
      let res = await apiCallPost('api/comment/get', body);
      console.log('comment list res', res);
      console.log('count', res.count);
      console.log('length', res.data.length);

      if (res.code === 200) {
        if (pageIndex === 1) {
          setCommentList(res.data);
          let lastIDX = Math.ceil(res.count / 10);
          console.log('\n\nlastIDX', lastIDX);
          setLastIndex(lastIDX);
          return;
        }
        setCommentList([...commentList, ...res.data]);
        let lastIDX = Math.ceil(res.count / 10);
        console.log('\n\nlastIDX out of if', lastIDX);
        setLastIndex(lastIDX);
      }
    } catch (error) {
      console.error('error while getting the comments', error);
    } finally {
      setLoader(false);
      setFooterLoader(false);
    }
  };

  const _sendBtnHandler = async () => {
    try {
      if (comment === '') {
        toast('Enter Your Comment');
        return;
      }

      setCommentLoader(true);

      let res = await apiCallPost('api/comment/commentPost', {
        // MEMBER_ID, POST_ID, COMMENT,STATUS,CLIENT_ID
        MEMBER_ID: global.userID,
        POST_ID: ID,
        COMMENT: comment,
        STATUS: 1,
        CLIENT_ID: 1,
      });

      console.log('\n\n comment res', res);
      if (res.code === 200) {
        setCommentCount(commentCount + 1);
        pageIndex === 1 ? _getCommentList() : setPageIndex(1);
        // _getCommentList();

        // _increaseCommentCount(true);
      }
    } catch (error) {
      console.error('error while sending post comment');
    } finally {
      setComment('');
      setCommentLoader(false);
    }
  };

  return (
    <Modal visible={true} onRequestClose={() => {onClose(commentCount)}}animationType="slide" >
      <View
        style={{
          flex: 1,
          // backgroundColor: '#FAFAFA',
          backgroundColor: '#fff'
        }}>
        <Header2 title={'Comments'} onBack={() => {onClose(commentCount)}} />
        <View style={{flex: 1, padding: 10, justifyContent: 'space-between'}}>

        <View style={{
          // borderTopWidth: 1, 
            backgroundColor: '#FAFAFA',
            borderTopColor: '#a9a9a9'}}>
            <Text style={styles.text}>Add Your Comments</Text>
            <View style={styles.container}>
              <TextInput
                value={comment}
                multiline={true}
                numberOfLines={3}
                placeholder='Enter Comments'
                placeholderTextColor='#828282'
                onChangeText={e => {
                  setComment(e);
                }}
                style={{
                  flex: 1,
                  backgroundColor: '#fff',
                  borderRadius: BORDER_RADIUS,
                  padding: 10,
                  textAlignVertical: 'top',
                  borderColor: '#D9D9D9',
                  borderWidth: 1,
                  color: '#000',
                }}
              />
            </View>
            <TouchableOpacity
              onPress={
                commentLoader
                  ? () => console.log('Nope')
                  : () => _sendBtnHandler()
              }
              style={styles.sendBtnStyle}>
              {/* <Text>Send</Text> */}

              {commentLoader ? (
                <ActivityIndicator color={'#fff'} size="small" />
              ) : (
                <FontAwesome name="send" size={26} color="#FFF" />
              )}
            </TouchableOpacity>
          </View>





          {loader ? (
            // [0,0,0,0].map((item) => (

            <FlatList
              data={data}
              renderItem={() => {
                return (
                  <View key={(item, index) => Math.random() * 100 + ''}>
                    <SkeletonPlaceholder
                      highlightColor={SHIMMERING_HIGHLITER}
                      backgroundColor="#fff">
                      <View
                        style={{
                          marginLeft: 20,
                          marginTop: 20,
                          flexDirection: 'row',
                        }}>
                        <View
                          style={{
                            width: 90,
                            height: 90,
                            marginRight: 20,
                            borderRadius: 45,
                          }}
                        />
                        <View>
                          <View
                            style={{
                              height: 40,
                              width: width * 0.35,
                              marginBottom: 18,
                            }}
                          />
                          <View
                            style={{
                              width: width * 0.65,
                              height: 80,
                              borderRadius: 5,
                            }}
                          />
                        </View>
                      </View>
                    </SkeletonPlaceholder>
                  </View>
                );
              }}
            />
          ) : (
            // ))
            <FlatList
              data={commentList}
              keyExtractor={(_, index) => `keys_${index}`}
              ItemSeparatorComponent={() => <View style={{height: 10}} />}
              onEndReached={() => {
                if (pageIndex === lastIndex) {
                  return;
                }
                setPageIndex(pageIndex + 1);
              }}
              onEndReachedThreshold={0}
              renderItem={({item, index}) => {
                return (
                  <View
                    style={{
                      width: '100%',
                      // height: 200,
                      borderRadius: 7,
                      // backgroundColor: '#fff',
                      backgroundColor: '#fff9f9'
                    }}>
                    {/* Image , Name, Text */}
                    <View
                      style={{
                        flexDirection: 'row',
                        overflow: 'hidden',
                        marginRight: 10,
                      }}>
                      <Image
                        // source={require('../../assets/Avataar.jpg')}
                        source={{uri : `${BASE_URL}static/profileImage/${item.CREATER_MEMBER_PROFILE}`}}
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 30,
                          margin: 10,
                        }}
                      />
                      {/* Name, Text in vertical way */}
                      <View style={{paddingRight: 0}}>
                        <Text
                          style={{
                            fontFamily: 'Poppins-Bold',
                            fontSize: 14,
                            marginTop: 10,
                            color: '#2E2E2E',
                          }}>
                          {item.CREATER_MEMBER_NAME}
                        </Text>
                        <Text style={{fontFamily: 'Poppins-Medium', fontSize: 12, color: '#828282'}}>
                          {item.COMMENT}
                        </Text>
                      </View>
                    </View>
                    {/* Timing */}
                    <Text
                      style={{
                        textAlign: 'right',
                        paddingRight: 10,
                        fontFamily: 'Poppins-Regular',
                        fontSize: 11,
                        color: '#828282'
                      }}>
                      {moment(item.COMMENT_CREATED_DATETIME).format(
                        'DD MMM YYYY,    h:mm A',
                      )}
                      {/* 29 Nov 2022, 10.54 AM */}
                    </Text>
                  </View>
                );
              }}
            />
          )}

          {footerLoader && (
            <View
              style={{
                width: '100%',
                height: 70,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <ActivityIndicator color={SECONDARY_COLOR} size="large" />
            </View>
          )}


        </View>
      </View>
    </Modal>
  );
};

export default PostsComments;

const styles = StyleSheet.create({
  container: {
    // padding: 16
    // borderWidth: 1,
    // borderColor: '#000'
    width: '100%',
    height: 55,
  },
  text: {
    paddingBottom: 4,
    fontFamily: 'Poppins-Bold',
    color: '#2E2E2E'
  },
  sendBtnStyle: {
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    height: 48,
    borderRadius: 24,
    backgroundColor: PRIMARY_COLOR,
    marginVertical: 14,
  },
});
