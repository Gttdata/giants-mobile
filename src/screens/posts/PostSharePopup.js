import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import {Modal} from 'react-native';
import {
  BASE_URL,
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
  STATIC_URL,
} from '../../constants/Constants';
import Lottie from 'lottie-react-native';
import {Button} from 'react-native-elements';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {TouchableOpacity} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import {toast} from '../../global/GlobalFunctions';
import {apiCallPost} from '../../services/Services';

const PostSharePopup = ({data, multiPostShare, from, getPosts, onClose}) => {
  const [repostLoader, setRepostLoader] = useState(false);

  return (
    <Modal visible={true} onRequestClose={onClose} transparent>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#33333370',
        }}>
        {/* Modal Design */}
        <View
          style={{
            width: '90%',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
          }}>
          {/* Header */}
          <View
            style={{
              borderBottomColor: BOX_BORDER_COLOR,
              borderBottomWidth: 1,
              padding: 20,
            }}>
            <Text
              style={{
                fontFamily: 'Poppins-Bold',
                color: PRIMARY_TEXT_COLOR,
              }}>
              Share
            </Text>
          </View>

          {/* Middle Part */}

          <View style={{padding: 20}}>
            {/* flex wrap view */}
            <View
              style={{
                overflow: 'hidden',
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-evenly',
                backgroundColor: SECONDARY_COLOR,
                padding: 8,
                borderRadius: BORDER_RADIUS,
                // marginTop: 8,
              }}>
              <TouchableOpacity
                onPress={async () => {
                  const text = await Clipboard.getString();
                  if (
                    text &&
                    text == `${STATIC_URL}post-details;title=${data.ID}`
                  ) {
                    toast('Already copied to clipboard');
                    return;
                  }
                  Clipboard.setString(
                    `${STATIC_URL}post-details;title=${data.ID}`,
                  );
                  toast('copied to clipboard');
                }}>
                <AntDesign
                  name="link"
                  size={30}
                  color="#fff"
                  style={{alignSelf: 'center'}}
                />
                <Text style={styles.countsDetailsTextStyle}>Copy Link</Text>
              </TouchableOpacity>
              {repostLoader ? (
                <View style={{justifyContent: 'center', alignItems: 'center'}}>
                  <ActivityIndicator size="large" color='#fff' />
                </View>
              ) : null}
              {global.userID != data.MEMBER_ID && !repostLoader && from != 'Events' ? (
                <TouchableOpacity
                  onPress={async () => {
                    try {
                      setRepostLoader(true);
                      let body = {
                        CLIENT_ID: 1,
                        COMMENT_COUNT: 0,
                        DESCRIPTION: data.DESCRIPTION,
                        HASHTAGS: data.HASHTAGS,
                        IMAGE_URL1: data.IMAGE_URL1,
                        IMAGE_URL2: data.IMAGE_URL2,
                        IMAGE_URL3: data.IMAGE_URL3,
                        IS_DELETED: false,
                        LIKE_COUNT: 0,
                        MEMBER_ID: global.userID,
                        POST_CREATED_DATETIME: data.POST_CREATED_DATETIME,
                        POST_CREATED_MEMBER_ID: data.MEMBER_ID,
                        POST_STATUS: 'p',
                        POST_TYPE: 'P',
                        STATUS: 1,
                        TYPE_ID: '0',
                      };
                      console.log('bodydddd',body);
                    //   return;
                      let res = await apiCallPost('api/post/addpost', body);

                      if (res.code) {
                        setRepostLoader(false);
                        getPosts();
                        toast('Reposted Successfully');
                        onClose();
                      } else {
                        setRepostLoader(false);
                        toast(res.message);
                      }
                    } catch (error) {
                      console.warn('repost error', error);
                    } finally {
                    }
                  }}>
                  <AntDesign
                    name="retweet"
                    size={30}
                    color="#fff"
                    style={{alignSelf: 'center'}}
                  />
                  <Text style={styles.countsDetailsTextStyle}>Repost</Text>
                </TouchableOpacity>
              ) : null}
              <TouchableOpacity
                onPress={() => {

                  try {
                    let img1 = '';
                    let img2 = '';
                    let img3 = '';
                    let img4 = '';
                    let img5 = '';

                    console.log('from',from);
                    // return;
                    if (from == 'Events') {
                      if (data.PHOTO1 != ' ')
                        img1 = `${BASE_URL}static/groupActivity/` + data.PHOTO1;
                      if (data.PHOTO2 != ' ')
                        img2 = `${BASE_URL}static/groupActivity/` + data.PHOTO2;
                      if (data.PHOTO3 != ' ')
                        img3 = `${BASE_URL}static/groupActivity/` + data.PHOTO3;
                      if (data.PHOTO4 != ' ')
                        img4 = `${BASE_URL}static/groupActivity/` + data.PHOTO4;
                      if (data.PHOTO5 != ' ')
                        img5 = `${BASE_URL}static/groupActivity/` + data.PHOTO5;
                    } else {
                      if (data.IMAGE_URL1 != ' ')
                        img1 =
                          `${BASE_URL}static/postImages/` + data.IMAGE_URL1;
                      if (data.IMAGE_URL2 != ' ')
                        img2 =
                          `${BASE_URL}static/postImages/` + data.IMAGE_URL2;
                      if (data.IMAGE_URL3 != ' ')
                        img3 =
                          `${BASE_URL}static/postImages/` + data.IMAGE_URL3;
                    }

                    console.log('data ', data);

                    if (from == 'Events') {
                      console.log('in Evnts conditions');
                      multiPostShare(img1, img2, img3, img4, img5, data.ID);
                    } else {
                      multiPostShare(
                        img1,
                        img2,
                        img3,
                        data.DESCRIPTION,
                        data.HASHTAGS,
                        data.ID,
                      );
                    }
                  } catch (error) {
                    console.warn('PostSharePopup error', error);
                  }
                 


                }}>
                <Ionicons
                  // onPress={() => postShare(`${BASE_URL}static/postImages/` +
                  // item.IMAGE_URL1)}
                  name="share-social-outline"
                  size={30}
                  color="#fff"
                  style={{alignSelf: 'center'}}
                />
                <Text style={styles.countsDetailsTextStyle}>Others</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View
            style={{
              width: '100%',
              height: 1,
              backgroundColor: BOX_BORDER_COLOR,
            }}
          />

          {/* Bottom Part */}
          <View
            style={{
              paddingHorizontal: 20,
              paddingVertical: 10,
              flexDirection: 'row',
              justifyContent: 'flex-end',
            }}>
            <Button title="Cancel" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default PostSharePopup;

const styles = StyleSheet.create({
  countsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 11,
    textAlign: 'center',
    color: '#fff',
  },
  countsDetailsTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
  },
});
