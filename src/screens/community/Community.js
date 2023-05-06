import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, { useEffect, useState } from 'react';
import { withTheme , useTheme } from 'react-native-paper';
import Header from '../../components/Header';
import SubHeader2 from '../../components/SubHeader2';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Feather from 'react-native-vector-icons/Feather';
import {BACKGROUND_COLOR, BORDER_RADIUS, COLORS, PRIMARY_TEXT_COLOR, SECONDARY_COLOR} from '../../constants/Constants';
import { apiCallPost } from '../../services/Services';
import { useDispatch } from 'react-redux';
import { setGroupsCount, setMembersCount, setUnitsCount } from '../../redux/features/communitySlice';
import { storagemmkv } from '../../constants/Constants';


const Community = ({theme, navigation}) => {
        // const { colors } = useTheme();
const colors = theme.colors;
  const [units, setUnits] = useState(null);
  const [fed, setFed] = useState(null);
  const [groups, setGroups] = useState(null);
  const [member, setMember] = useState(null);

  const dispatch = useDispatch();

  useEffect(() => {
    getCounts();
    // getUnits();
    // getFederation();
    // getMembers();
    // getGroups();
  }
  ,[]);

  const getCounts = async () => {
    try {

      let homeFedID = storagemmkv.getNumber('homeFederationID');

      let body = {
        FEDERATION_ID: homeFedID,
      }

      let res = await apiCallPost('api/federation/getAllDataCommunity', body);

      console.log('getCount res',res);
      if(res.code == 200){
        // setFed(res.dk)
        setFed(res.data[0].FEDERATION_COUNT);
        setUnits(res.data[0].UNIT_COUNT);
        setGroups(res.data[0].GROUP_COUNT);
        setMember(res.data[0].MEMBER_COUNT);
      }
      
    } catch (error) {
      console.error('getCounts error',error);
      
    }
  }


  const getUnits = async () => {
try {
  let res = await apiCallPost('api/unit/get',{
    filter: " AND STATUS=1"
  })
  setUnits(res.count);
  dispatch(setUnitsCount(res.count))
} catch (error) {
  console.error("get units error",error);
}
  }

  const getFederation = async () => {
    try {
      let res = await apiCallPost('api/federation/get',{
        filter: " AND STATUS=1"
      })
      setFed(res.count);
    } catch (error) {
      console.error("get units error",error);
    }
  }


  const getGroups = async () => {
    try {
      let res = await apiCallPost('api/group/get',{  
        filter: " AND STATUS=1"
      })
      setGroups(res.count);
      dispatch(setGroupsCount(res.count))
    } catch (error) {
      console.error("get units error",error);
    }
  }

  const getMembers = async () => {
    try {
      let res = await apiCallPost('api/member/get',{
        filter: " AND STATUS=1 AND ACTIVE_STATUS='A'"
      })
      setMember(res.count);
      dispatch(setMembersCount(res.count))
    } catch (error) {
      console.error("get units error",error);
    }
  }


  return (
    <View style={{flex: 1, 
    // backgroundColor: BACKGROUND_COLOR
    backgroundColor: colors && colors?.myOwnColor ? colors.myOwnColor : BACKGROUND_COLOR
    }}>
      <Header getOut={() => {
        // navigation.navigate('Login')
        }} />
      {global.roleName == 'Federation President' ||
      global.roleName == 'Group President' ||
      global.roleName == 'Unit Director' ? (
        <SubHeader2 title="Community" />
      ) : null}

      <View style={{padding: 10}}>
        {/* Federeation View */}


        <TouchableOpacity
        onPress={() => {
          navigation.navigate('Community_Federation');
        }}
           style={styles.rowViewStyle}>
          <Ionicons
            name="globe-outline"
            size={49}
            color={SECONDARY_COLOR}
            style={{marginRight: 20}}
          />
          <View>
            <Text style={{fontFamily: 'Poppins-Medium', fontSize:18,color: PRIMARY_TEXT_COLOR }}> {''}{fed}</Text>
            <Text style={{fontFamily: 'Poppins-Regular', fontSize:14, color: PRIMARY_TEXT_COLOR}}>Federeation</Text>
          </View>
        </TouchableOpacity>



        <TouchableOpacity
        onPress={() => {
          navigation.navigate('Community_Units');
        }}
           style={styles.rowViewStyle}>
          <Fontisto
            name="unity"
            size={48}
            color={SECONDARY_COLOR}
            style={{marginRight: 24}}
          />
          <View>
          <Text style={{fontFamily: 'Poppins-Medium', fontSize:18, color: PRIMARY_TEXT_COLOR}}>{units}</Text>
          <Text style={{fontFamily: 'Poppins-Regular', fontSize:14, color: PRIMARY_TEXT_COLOR}}>Units</Text>
          </View>
        </TouchableOpacity>


        <TouchableOpacity
        onPress={() => {
          navigation.navigate('Community_Groups'
          ,{fromWhichScreen: 'community'}
          );
        }}
           style={styles.rowViewStyle}>
          <Feather
            name="users"
            size={44}
            color='#82defa'
            style={{marginRight: 24}}
          />
          <View>
          <Text style={{fontFamily: 'Poppins-Medium', fontSize:18, color: PRIMARY_TEXT_COLOR}}>{groups}</Text>
          <Text style={{fontFamily: 'Poppins-Regular', fontSize:14, color: PRIMARY_TEXT_COLOR}}>Groups</Text>
          </View>
        </TouchableOpacity>


        <TouchableOpacity 
        onPress={() => {
          navigation.navigate('CommunityMember');
        }}
          style={styles.rowViewStyle}>
          <Feather
            name="user"
            size={44}
            color={'#fa82fa'}
            style={{marginRight: 24}}
          />
          <View>
          <Text style={{fontFamily: 'Poppins-Medium', fontSize:18, color: PRIMARY_TEXT_COLOR}}>{member}</Text>
          <Text style={{fontFamily: 'Poppins-Regular', fontSize:14, color: PRIMARY_TEXT_COLOR}}>Members</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default withTheme(Community);

const styles = StyleSheet.create({
  rowViewStyle: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: BORDER_RADIUS
  }
});
