import {
    ActivityIndicator,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
  } from 'react-native';
import React, { useState } from 'react'
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import Entypo from 'react-native-vector-icons/Entypo';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { BORDER_RADIUS } from '../constants/Constants';
import ThreeDotText from './ThreeDotText';

const ThreeDotView = ({ setT3Dot, onEditPress, onPublishPress, deleteAnimation, showPublish, showEdit, showDelete}) => {

    const [deleteLoader, setDeleteLoader] = useState(false);
    const [publishLoader, setPublishLoader] = useState(false);

  return (
    <View style={styles.t3Dotview}>
    {deleteLoader ? (
      <ActivityIndicator size={'small'} color="#1890ff" />
    ) : (
      <TouchableOpacity 
      onPress={async () => {
        try {
          setDeleteLoader(true);
          await deleteAnimation();
        } catch (e) {
          console.error('dele err', e);
        } finally {
          setDeleteLoader(false);
          setT3Dot(false);
        }
      }}
      style={{flexDirection: 'row'}}>
      <AntDesign
        name="delete"
        size={28}
        color={'red'}
      />
      <ThreeDotText text="Delete" color="#fa362f" />
      </TouchableOpacity>
    )}

    {showEdit && (

      <TouchableOpacity onPress={() => {
        onEditPress();
    }} style={{flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', marginTop: 14,}}>
      <Feather
        name="edit"
        size={28}
        color={'#1890ff'}
        // style={{marginTop: 16}}
      />
      <ThreeDotText text="Edit" color="#1890ff" />
      </TouchableOpacity>
    )}
    

    {showPublish && (

publishLoader ? (
    <ActivityIndicator size={'small'} color="#5af542" />
  ) :

      (<TouchableOpacity  onPress={async () => {

        setPublishLoader(true);
        await onPublishPress();
        setPublishLoader(false);
      }} style={{flexDirection: 'row', justifyContent: 'flex-start', alignItems: 'center', marginTop: 14,}}>
      <Entypo
        name="publish"
        size={28}
        color={'#5af542'}
        // style={{marginTop: 16}}
      />
      <ThreeDotText text="Publish" color="#5af542" />
      </TouchableOpacity>)
    )}
  </View>
  )
}

export default ThreeDotView

const styles = StyleSheet.create({
    t3Dotview: {
        position: 'absolute',
        right: 26,
        marginRight: 6,
        backgroundColor: '#fff',
        elevation: 7,
        borderRadius: BORDER_RADIUS,
        paddingVertical: 16,
        paddingHorizontal: 16,
        overflow: 'hidden',
        zIndex: 22,
      },
      t3Dotview: {
        position: 'absolute',
        right: 20,
        marginRight: 6,
        backgroundColor: '#fff',
        elevation: 7,
        borderRadius: BORDER_RADIUS,
        paddingVertical: 16,
        paddingHorizontal: 16,
        overflow: 'hidden',
        zIndex: 22,
      },
})