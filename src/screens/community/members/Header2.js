import {
    StyleSheet,
    Text,
    View,
  } from 'react-native';
  import React from 'react';
  import Ionicons from 'react-native-vector-icons/Ionicons';
  import AntDesign from 'react-native-vector-icons/AntDesign';
  
  const Header2 = ({onBack, title, onPress}) => {
  
    return (
      <View style={styles.headerStyle}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
        <Ionicons
          onPress={onBack ? () => onBack() : null}
            // name="return-up-back"
            name="arrow-back"
            color={'#000'}
            size={28}
            // style={{marginRight: 0}} 
          />
          {/* <Image
            source={require('../assets/GiantsLogo.jpg')}
            style={{height: 40, width: 40}}
            resizeMode="contain"
          /> */}
          <Text style={{fontSize: 16, marginHorizontal: 8, fontFamily: 'Poppins-Regular', fontWeight: '700',
        color: '#2e2e2e'
        }}>{title}</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-evenly',
          }}>
                          <AntDesign
                    onPress={() => {
                      onPress();
                      // setFilterModal(true);
                      // toast("Coming Soon");
                    }}
                    name="filter"
                    size={20}
                    style={{paddingLeft: 10}}
                    color="#47A7FF"
                  />
        </View>
         
      </View>
    );
  };
  
  export default Header2;
  
  const styles = StyleSheet.create({
    headerStyle: {
      height: 52,
      width: '100%',
      backgroundColor: '#FFF',
      justifyContent: 'space-between',
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 10,
      elevation: 7
    },
  });
  