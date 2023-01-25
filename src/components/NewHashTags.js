import { StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { BORDER_RADIUS, deviceHeight } from '../constants/Constants'
import { apiCallPost } from '../services/Services';
import { ScrollView } from 'react-native-gesture-handler';

const NewHashTags = () => {

    const [hashText, setHashText] = useState('');

    const [hashData, setHashData] = useState([]);

    async function getRelatedHashTags(text){
        console.log('search Text',text);
        console.log('search Text length',text.length);
        let newText = text.replace(/#/g, "");
        // alert(text);
// if(newText.length <= 1){
//     setHashData([]);
//     return;
// }
        let res = await apiCallPost('api/hashtag/get', {
            filter: ` AND ( NAME like '%${newText}%' )`
        });
            setHashData(res.data);
            // console.log("get hashtag ",res)
    }

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <Text>NewHashTags</Text>
      <TextInput
      placeholder='Type HashTags'
      multiline={true}
      numberOfLines={3}
      value={hashText}
      onChangeText={(e) => {
        setHashText(e);
        let arr = e.split(" ");
        let lastWord = arr[arr.length - 1];
        console.log('lastWord', lastWord);
        getRelatedHashTags(lastWord);
      }}
      style={{borderRadius: BORDER_RADIUS, borderWidth: 1, borderColor: '#2d7cfa', paddingHorizontal:10, marginHorizontal: 10, textAlignVertical: 'top'}}
      />

<View style={{padding:10, }}>
    { hashData.length >= 1  &&  <ScrollView style={{borderWidth: 1, borderColor: '#2d7cfa', borderRadius: BORDER_RADIUS,maxHeight: deviceHeight * 0.4 , overflow: 'hidden'}}>
      {hashData.map((item,index) => {
        return(
            <Text 
            onPress={() => {
                let temp = item.NAME
                let hT = hashText;
                let res =   "#" + temp + " " + hT + " " 
                setHashText(res);
            }}
             key={`index_${index}`}
             >
                 {item.NAME}
            </Text>
        )
      })}
      </ScrollView>}

</View>
    </View>
  )
}

export default NewHashTags

const styles = StyleSheet.create({})