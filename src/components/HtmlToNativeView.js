import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useWindowDimensions } from 'react-native';
import RenderHtml from 'react-native-render-html';
import { useEffect } from 'react';
import { useState } from 'react';
import { SECONDARY_TEXT_COLOR } from '../constants/Constants';
import { NEW_TEXT_SECONDARY_COLOR } from '../color/Color';


const source = {
    html: `<div style="white-space: normal; text-align: center;">
  <span>This is text!</span>
  
  This is <strong>bold</strong>,  <em>italics</em>.
  </div>`
  };

const HtmlToNativeView = ({data}) => {

    const { width } = useWindowDimensions();
    const [htmlText, setHtmlText] = useState();
    const [isShortView, setIsShortView] = useState(true);

    // console.log('data',data);
    // console.log('htmlText',htmlText);

    // useEffect(() => {
    //     const sourceeeee = {
    //         html: `<div style="color: ${SECONDARY_TEXT_COLOR}; font-size:small ">
    //         ${data}
    //       </div>`
    //       };

    //       setHtmlText(sourceeeee);
    // },[]);
    // console.log('data',data);
    // console.log('data',data == "");
    // console.log('data',data.length);

    if(data == null || data == undefined){
      return null;
    }

    if( data == "" && data.length == 0 ){
      // console.log('yesss');
      return null
    }


    const sourceeeee = {
      html: `<div style="color: ${NEW_TEXT_SECONDARY_COLOR}; font-size:12px ">
      ${data}
    </div>`
    };

    const readMore = () => {
      setIsShortView(false);
    }

    const readLess = () => {
      setIsShortView(true);
    }

    return (
      <View style={{marginTop: 10}}>
      <View
      // onPress={() => {setIsShortView(prevState => !prevState)}}
      style={isShortView ? styles.shortView  : null}
      >
        <RenderHtml
          contentWidth={width}
          // source={htmlText ? htmlText : source}
          source={sourceeeee}
        //   source={source}
        />
        </View>
        {
          isShortView ? <Text onPress={readMore} style={styles.text}>Read More...</Text> : <Text onPress={readLess} style={styles.text}>...Read Less</Text>
        }
        </View>
      );
}

export default HtmlToNativeView

const styles = StyleSheet.create({
  shortView: {
    height: 35,
    overflow: 'hidden',
    // borderWidth: 2,
    // borderColor: '#1890ff'
  },
  fullView: {
    // height: 25,
    // overflow: 'hidden'
  },
  text: {
    fontFamily: 'Poppins-Regular',
    // color: SECONDARY_TEXT_COLOR,
    color: '#1890ff',
    fontSize: 10,
    textAlign: 'right',
    // marginTop: 5,
    marginBottom: 12
  },


})