import {StyleSheet, Text, View, Modal, FlatList, ScrollView, Animated } from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import Header2 from '../../../components/Header2';
import {BORDER_RADIUS, BOX_BORDER_COLOR, deviceWidth, PRIMARY_TEXT_COLOR} from '../../../constants/Constants';
import { apiCallPost } from '../../../services/Services';


const PaymentDetails = ({onClose, NAME, ID}) => {

    const animValue = useRef(new Animated.Value(0)).current;

    const [total, setTotal] = useState({ 'particulars': '', 'credit': 0, 'debit': 0, 'pending': 0 });
    const [data, setData] = useState([]);

    const animateIn = () => {
        Animated.timing(animValue,{
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
        }).start();
    }

    const animateOut = () => {
        Animated.timing(animValue,{
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => {
            onClose();
        });
    }

    useEffect(() => {
        animateIn();
        getDetails();


    },[]);

    console.log('length',NAME.length);

    const getDetails = async () => {
        let body = {
            MEMBER_ID: ID
        }
        let res = await apiCallPost('api/member/getMemberPaymentDetails',body);

        if(res.code == 200){

            setData(res.data);
            let credit = 0; 
            let debit= 0; 
            let pending= 0;
    
            for(let i = 0; i < res.data.length; i++){
                pending = pending + res.data[i].PENDING;
                credit = credit + res.data[i].CREDIT_AMOUNT;
                debit = debit + res.data[i].DEBIT_AMOUNT;
            }
    
            setTotal({ credit, debit, pending});
        }
    }


  return (
    <Modal visible={true} onRequestClose={animateOut}>
      <Animated.View style={{flex: 1, transform: [{translateX: animValue.interpolate({inputRange: [0, 1], outputRange: [400, 0]})}]}}>
        <Header2
          title={`Payment Details of ${NAME.slice(0,15)}${NAME.length >= 15 ? '...' : ''} `}
          onBack={animateOut}
        />

        <ScrollView horizontal={true} style={{flex: 1, }}>
          <FlatList
            data={data}
            contentContainerStyle={{padding: 10}}
            ListFooterComponent={() => (
                <View style={{flexDirection: 'row'}}>
                    <Text  style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center', borderBottomLeftRadius: BORDER_RADIUS}}> Total</Text>
                    <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center'}}>  </Text>
                    <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center'}}> {total.credit} </Text>
                    <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center'}}> {total.debit} </Text>
                    <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center', borderBottomRightRadius: BORDER_RADIUS}}> {total.pending} </Text>
                </View>
            )}
            ListHeaderComponent={() => (
              <View style={{flexDirection: 'row'}}>
                <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, backgroundColor: '#FAFAFA', borderTopLeftRadius: BORDER_RADIUS,}}>Transaction Date</Text>
                <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center', backgroundColor: '#FAFAFA',}}>Particulars</Text>
                <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center', backgroundColor: '#FAFAFA',}}>Credit Amount</Text>
                <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center', backgroundColor: '#FAFAFA',}}>Debit Amount</Text>
                <Text style={{width: deviceWidth * 0.4, padding: 10, borderWidth: 1, borderColor: BOX_BORDER_COLOR, color: PRIMARY_TEXT_COLOR, textAlign: 'center', backgroundColor: '#FAFAFA', borderTopRightRadius: BORDER_RADIUS,}}>Pending Amount</Text>

              </View>
            )}
            renderItem={({item, index}) => {
              return (
                <View style={{flexDirection: 'row', width: '100%'}}>
                  <Text
                    style={{
                      width: deviceWidth * 0.4,
                      borderLeftWidth: 1,
                      borderLeftColor: BOX_BORDER_COLOR,
                      borderBottomColor: BOX_BORDER_COLOR,
                      borderBottomWidth: 1,
                      padding: 10,
                      backgroundColor: '#fff',
                      textAlign: 'center',
                    }}>
                    {item.DATE}
                  </Text>
                  <Text
                    style={{
                      width: deviceWidth * 0.4,
                      borderLeftColor: BOX_BORDER_COLOR,
                      borderBottomWidth: 1,
                      borderBottomColor: BOX_BORDER_COLOR,
                      borderRightColor: BOX_BORDER_COLOR,
                      borderRightWidth: 1,
                      borderLeftWidth: 1,
                      borderLeftColor: BOX_BORDER_COLOR,
                      padding: 10,
                      backgroundColor: '#fff',
                      textAlign: 'center',
                    }}>
                    {item.TRANSACTION_TYPE ? item.TRANSACTION_TYPE : "" }
                  </Text>
                  <Text
                    style={{
                      width: deviceWidth * 0.4,
                      borderLeftColor: BOX_BORDER_COLOR,
                      borderBottomWidth: 1,
                      borderBottomColor: BOX_BORDER_COLOR,
                      borderRightColor: BOX_BORDER_COLOR,
                      borderRightWidth: 1,
                      borderLeftWidth: 1,
                      borderLeftColor: BOX_BORDER_COLOR,
                      padding: 10,
                      backgroundColor: '#fff',
                      textAlign: 'center',
                    }}>
                    {item.CREDIT_AMOUNT}
                  </Text>
                  <Text
                    style={{
                      width: deviceWidth * 0.4,
                      borderLeftColor: BOX_BORDER_COLOR,
                      borderBottomWidth: 1,
                      borderBottomColor: BOX_BORDER_COLOR,
                      borderRightColor: BOX_BORDER_COLOR,
                      borderRightWidth: 1,
                      padding: 10,
                      backgroundColor: '#fff',
                      textAlign: 'center',
                      //   borderLeftWidth: 1,
                      //   borderLeftColor: BOX_BORDER_COLOR,
                    }}>
                    {item.DEBIT_AMOUNT}
                  </Text>
                  <Text
                    style={{
                      width: deviceWidth * 0.4,
                      //   borderLeftColor: BOX_BORDER_COLOR,
                      borderBottomWidth: 1,
                      borderBottomColor: BOX_BORDER_COLOR,
                      borderRightColor: BOX_BORDER_COLOR,
                      borderRightWidth: 1,
                      //   borderLeftWidth: 1,
                      backgroundColor: '#fff',
                      padding: 10,
                      textAlign: 'center',
                      //   borderLeftColor: BOX_BORDER_COLOR,
                    }}>
                    {item.PENDING}
                  </Text>
                </View>
              );
            }}
          />
        </ScrollView>
      </Animated.View>
    </Modal>
  );
};

export default PaymentDetails;

const styles = StyleSheet.create({});
