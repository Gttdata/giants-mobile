import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SimpleHeader from '../../components/new_components/SimpleHeader'
import { FlatList } from 'react-native'
import { apiCallPost } from '../../services/Services'
import { useState } from 'react'
import { useEffect } from 'react'
import { NEW_TEXT_COLOR } from '../../color/Color'

const ListHeader = () => {
  return (
    <View style={{flexDirection: 'row', borderWidth: 1, borderColor: 'grey'}}>
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}><Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_COLOR, }}>Sr. No.</Text></View>
    <View style={{flex: 3, alignItems: 'center', borderRightColor: 'grey', borderRightWidth: 1, borderLeftColor: 'grey', borderLeftWidth: 1, justifyContent: 'center' }}><Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_COLOR}}>Member Name</Text></View>
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}><Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_COLOR, textAlign: 'center'}}>Paid Amount</Text></View>
  </View>
  )
}

const CollectedFeesDetails = ({navigation, route}) => {

  const [data, setData] = useState([]);

  useEffect(() => {getData();},[]);

  const backHandler = () => {
    navigation.goBack();
  }
  
  const getData = async () => {
    try {
      let ID = await route?.params?.ID;
      let body = {
        filter: ` AND PAYMENT_COLLECTION_MASTER_ID=${ID ? ID : 0}`,
        pageIndex: 0,
        pageSize: 0,
        sortKey: "MEMBER_NAME",
        sortValue: "asc",
      }

      let res = await apiCallPost('api/paymentCollectionDetail/get',body); 
      console.log('body',body);
      console.log("res", res.code);
      console.log("res", res.length);
      if(res.code == 200){
        setData(res.data);
      }
    } catch (err) {
      console.warn('err in getData',err);
    }
  }

  return (
    <View style={{flex: 1}}>
      <SimpleHeader label={'Member Payment Details'} backHandler={backHandler} />
      {/* <Text>CollectedFeesDetails</Text> */}

      <FlatList
      data={data}
      // ListHeaderComponent={ListHeader}
      contentContainerStyle={{padding: 10}}
      ListHeaderComponent={<ListHeader/>}
      renderItem={({item, index}) => {
        return(
          <View style={{flexDirection: 'row', borderBottomColor: 'grey', borderBottomWidth: 1, borderRightColor: 'grey', borderRightWidth: 1, borderLeftColor: 'grey', borderLeftWidth: 1, backgroundColor: index % 2 == 1 ? '#e8e8e8' : '#fff' }}>
              <View style={{flex: 1, alignItems: 'center', paddingVertical: 6}}><Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_COLOR}}>{index + 1}</Text></View>
              <View style={{flex: 3, borderRightColor: 'grey', borderRightWidth: 1, borderLeftColor: 'grey', borderLeftWidth: 1, paddingVertical: 6 }}><Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_COLOR, paddingHorizontal: 4, flex: 1}}>{item.MEMBER_NAME}</Text></View>
              <View style={{flex: 1, alignItems: 'flex-end', paddingVertical: 6}}><Text style={{fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_COLOR}}>{item.AMOUNT} /-</Text></View>
          </View>
        )
      }}
      />
    </View>
  )
}

export default CollectedFeesDetails

const styles = StyleSheet.create({})