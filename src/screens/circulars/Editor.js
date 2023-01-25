import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, {useRef, useState} from 'react';
import Header2 from '../../components/Header2';
import {actions, RichEditor, RichToolbar} from 'react-native-pell-rich-editor';
import {
  deviceHeight,
  PRIMARY_COLOR,
  SECONDARY_COLOR,
} from '../../constants/Constants';
import {Modal} from 'react-native';
import {TouchableOpacity} from 'react-native';
import { useEffect } from 'react';
import { apiCallPost } from '../../services/Services';

const Editor = ({description, setDescription, topLeftLetterHeadID, onClose}) => {
  const richText = React.useRef();
  const saveInfo = React.useRef(null);
  // const RichText = useRef(); //reference to the RichEditor component
  const [article, setArticle] = useState('');

  const [letterHeadDetails, setLetterHeadDetails] = useState({});

  console.log('\n\n\n\ndesciptionnnnn', description);

  
  useEffect(() => {
    getTopLeftMemberHeadDetails();
  },[]);

  const getTopLeftMemberHeadDetails = async () => {

    try {
      let res = await apiCallPost('api/member/get',{
        filter : topLeftLetterHeadID ? ` AND ID=${topLeftLetterHeadID}` : ''
      })
  
      if(res.code === 200){
        setLetterHeadDetails(res.data[0]);
      }
    } catch (error) {
      console.error('error whilte get letter head details',error);
    }

  }

  console.log("letter head details",letterHeadDetails);

  function onPressAddImage() {
    // you can easily add images from your gallery  
    richText.current?.insertImage(
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/React-icon.svg/100px-React-icon.svg.png',
    );
  }

  return (
    <Modal visible={true} onRequestClose={onClose}>
      {/* <View style={{ flex: 1,backgroundColor: '#33333370', justifyContent: 'center', alignItems: 'center'}}> */}

      <View style={{flex: 1}}>
        <View style={{flex: 1, backgroundColor: '#fff'}}>
          <ScrollView>
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={{flex: 1}}>
              {/* <Text>Description:</Text> */}
              <RichEditor
                ref={richText}
                initialContentHTML={description}
                placeholder={'Start Writing Here'}
                onChange={descriptionText => {
                  saveInfo.current = descriptionText;
                  console.log('descriptionText:', descriptionText);
                }}
              />
            </KeyboardAvoidingView>
          </ScrollView>

          <RichToolbar
            editor={richText}
            actions={[
              // actions.setBold,
              // actions.setItalic,
              // actions.setUnderline,
              // actions.heading1,

              // actions.insertImage,
              actions.setBold,
              actions.setItalic,
              actions.insertBulletsList,
              actions.insertOrderedList,
              actions.insertLink,
              actions.keyboard,
              actions.setStrikethrough,
              actions.setUnderline,
              actions.removeFormat,
              // actions.insertVideo,
              actions.checkboxList,
              actions.undo,
              actions.redo,
            ]}
            onPressAddImage={onPressAddImage}
            iconMap={{
              [actions.heading1]: ({tintColor}) => (
                <Text style={[{color: tintColor}]}>H1</Text>
              ),
            }}
          />
        </View>

        <View
          style={{
            flexDirection: 'row',
            paddingHorizontal: 10,
            paddingVertical: 10,
          }}>
          <TouchableOpacity
            onPress={onClose}
            style={{
              height: 48,
              flex: 1,
              borderWidth: 1,
              borderColor: PRIMARY_COLOR,
              borderRadius: 24,
              marginRight: 5,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{fontFamily: 'Poppins-Regular', color: PRIMARY_COLOR}}>
              Cancel
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              console.log('saveInfo', saveInfo.current);
              setDescription(saveInfo.current);
              onClose();
            }}
            style={{
              height: 48,
              flex: 1,
              backgroundColor: PRIMARY_COLOR,
              borderRadius: 24,
              marginLeft: 5,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <Text style={{fontFamily: 'Poppins-Regular', color: '#FFF'}}>
              Save & Back
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {/* </View> */}
    </Modal>
  );
};

export default Editor;

const styles = StyleSheet.create({});
