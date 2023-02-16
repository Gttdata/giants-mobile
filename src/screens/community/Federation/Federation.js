import {ActivityIndicator, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useCallback, useState} from 'react';
import Header2 from '../../../components/Header2';
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import Fontisto from 'react-native-vector-icons/Fontisto';
import {BORDER_RADIUS, PLACEHOLDER_TEXT_COLOR, PRIMARY_COLOR, PRIMARY_TEXT_COLOR, SECONDARY_COLOR, SECONDARY_TEXT_COLOR} from '../../../constants/Constants';
import {Spacer} from '../../../components/Spacer';
import { apiCallPost } from '../../../services/Services';
import { FlatList } from 'react-native';
import { useEffect } from 'react';
import { TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { setCompleteBOD } from '../../../redux/features/userDataSlice';

const ICON_SIZE = 20;
const Federation = ({navigation}) => {

  const dispatch = useDispatch();
  // const reduxState = useSelector(state => state.user.shouldFedCouncilListUpdate);
  // const reduxxx = useSelector(state => state.user);
  // console.log("\n\n\n\nreduxState",reduxState);
  // console.log("\n\n\n\nreduxxxxxxxx",reduxxx);  



  const [searchText, setSearchText] = useState('');
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(false);

  const getFed = async (searchText) => {

    try {
      setLoader(true);
      let filter = '';
    if (searchText) {
      filter = ` AND (NAME like '%${searchText}%')`;
    }


    const res = await apiCallPost('api/federation/getTilesFederationCount',{
    filter : filter
    })

    console.log('fed res',res);
    if(res.code === 200){
      setData(res.data);
    }
    } catch (error) {
      console.error('getFed method error in Federation.js',error);
    } finally{
      setLoader(false);
    }
    
  }

  const onSearch = async text => {
    setSearchText(text);
    getFed(text);
    // let res = await apiCallPost('api/member/get',{
    //   filter: ` AND (NAME like '%${text}%' OR MOBILE_NUMBER like '%${text}%' OR GENDER like '%${text}%' OR MARITAL_STATUS like '%${text}%' OR MEMBERSHIP_DATE like '%${text}%' OR FEDERATION_NAME like '%${text}%' OR UNIT_NAME like '%${text}%' OR GROUP_NAME like '%${text}%')`
    // });
    // console.log('search result',res);
    // setMember(res.data);
  };

  const renderItem = useCallback(({item, index}) => (
    <View style={styles.containerViewStyle}>
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
      }}>
      <Text style={styles.groupNameStyle}>
        {/* Federation Name */}
        {item.NAME}
      </Text>

      <Feather
        onPress={() => {
          // navigation.push('CommunityEditMember', {item, from: 'editMember'});
        }}
        name="edit"
        size={24}
        color="#707070"
      />
    </View>

    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginBottom: 10,
      }}>
{ item.FEDERATION_SHORT_NAME != null || item.FEDERATION_SHORT_NAME != " " ||  item.FEDERATION_SHORT_NAME != ""  &&  <View
        style={{
          borderWidth: 0.7,
          borderColor: '#000',
          flexDirection: 'row',
          borderRadius: BORDER_RADIUS - 4,
        }}>
        <Text style={styles.shortNameStyle}>
          {/* FED_SH_NM */}
          {item.FEDERATION_SHORT_NAME}
        </Text>
      </View>}
    </View>

    {/* Center Member Count */}
    <View style={{justifyContent: 'space-around', flexDirection: 'row'}}>
      <View
        style={{
          borderWidth: 0.7,
          borderColor: '#000',
          flexDirection: 'row',
          justifyContent: 'center',
          paddingHorizontal: 10,
          borderRadius: BORDER_RADIUS - 2,
        }}>
        <Fontisto
          name="unity"
          size={ICON_SIZE}
          color={SECONDARY_COLOR}
          style={{marginRight: 0, paddingVertical: 5}}
        />
        <Text
          style={styles.mainTextStyle}>
          Units
        </Text>

        <Text
          style={styles.mainTextCountStyle}>
          {/* 14 */}
          {item.UNIT_COUNT}
        </Text>
      </View>

      <View
        style={{
          borderWidth: 0.7,
          borderColor: '#000',
          flexDirection: 'row',
          justifyContent: 'center',
          paddingHorizontal: 10,
          borderRadius: BORDER_RADIUS - 2,
        }}>
        <Feather
          name="users"
          size={ICON_SIZE}
          color="#82defa"
          style={{marginRight: 0, paddingVertical: 5}}
        />
        <Text
          style={styles.mainTextStyle}>
          Grpups
        </Text>

        <Text
          style={styles.mainTextCountStyle}>
          {/* 101 */}
          {item.GROUP_COUNT}
        </Text>
      </View>

      <View
        style={{
          borderWidth: 0.7,
          borderColor: '#000',
          flexDirection: 'row',
          justifyContent: 'center',
          paddingHorizontal: 10,
          borderRadius: BORDER_RADIUS - 2,
        }}>
        <Feather
          name="user"
          size={ICON_SIZE}
          color={'#fa82fa'}
          style={{marginRight: 0, paddingVertical: 5}}
        />
        <Text
          style={styles.mainTextStyle}>
          Member
        </Text>

        <Text
          style={styles.mainTextCountStyle}>
          {/* 25 */}
          {item.MEMBER_COUNT}
        </Text>
      </View>
    </View>

    {/* Line */}
    <View
      style={{
        height: 1,
        backgroundColor: '#A9A9A9',
        width: '100%',
        marginTop: 10,
        marginBottom: 20,
      }}
    />

    {/* flex wrap view */}
    <View
      style={{
        overflow: 'hidden',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 10,
      }}>
      <View>
        <Text style={styles.countsStyle}>
          {/* 44 */}
          {item.POST_COUNT}
        </Text>
        <Text style={styles.countsDetailsTextStyle}>Posts</Text>
      </View>
      <View>
        <Text style={styles.countsStyle}>
          {/* 55 */}
          {item.MEETING_COUNT}
        </Text>
        <Text style={styles.countsDetailsTextStyle}>Meetings</Text>
      </View>
      <View>
        <Text style={styles.countsStyle}>
          {/* 11 */}
          {item.EVENT_COUNT}
        </Text>
        <Text style={styles.countsDetailsTextStyle}>Events</Text>
      </View>
      <View>
        <Text style={styles.countsStyle}>
          {item.CIRCULAR_COUNT}
          {/* 295 */}
        </Text>
        <Text style={styles.countsDetailsTextStyle}>Circulars</Text>
      </View>
      <View>
        <Text style={styles.countsStyle}>
          {/* 45 */}
          {item.PROJECT_COUNT}
        </Text>
        <Text style={styles.countsDetailsTextStyle}>Projects</Text>
      </View>
    </View>

    {/* Lower Buttons View */}

    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'center',
      }}>
      

      <TouchableOpacity
      onPress={() => {
        let availableBodList = {
          centralCommittee1:  item.CENTRAL_COMMITTEE1,
          centralCommittee2:  item.CENTRAL_COMMITTEE2,
          centralCommittee3:  item.CENTRAL_COMMITTEE3,
          specialCommittee1:  item.SPECIAL_COMMITTEE1,
          specialCommittee2:  item.SPECIAL_COMMITTEE2,
          specialCommittee3:  item.SPECIAL_COMMITTEE3,
          president:  item.PRESIDENT,
          ipp:  item.IPP,
          vicePresident1:  item.VP1,
          vicePresident2:  item.VP2,
          vicePresident3:  item.VP3,


          secretory : item.SECRETORY,
          co_secretory : item.CO_SECRETORY,
          treasurer : item.TREASURER,
          co_ordinator : item.CO_ORDINATOR,

          pro1: item.PRO1,
          pro2: item.PRO2,

          specialOfficer1 : item.SPECIAL_OFFICER1,
          specialOfficer2: item.SPECIAL_OFFICER2,
          specialOfficer3: item.SPECIAL_OFFICER3,
          specialOfficer4: item.SPECIAL_OFFICER4,

          federationOfficer1: item.FEDERATION_OFFICER1,
          federationOfficer2: item.FEDERATION_OFFICER2,
          federationOfficer3: item.FEDERATION_OFFICER3,
          federationOfficer4: item.FEDERATION_OFFICER4,
          federationOfficer5: item.FEDERATION_OFFICER5,
          federationOfficer6: item.FEDERATION_OFFICER6,
          federationOfficer7: item.FEDERATION_OFFICER7,
          federationOfficer8: item.FEDERATION_OFFICER8,
          federationOfficer9: item.FEDERATION_OFFICER9,
          federationOfficer10: item.FEDERATION_OFFICER10,
          federationOfficer11: item.FEDERATION_OFFICER11,
          federationOfficer12: item.FEDERATION_OFFICER12,
          federationOfficer13: item.FEDERATION_OFFICER13,
          federationOfficer14: item.FEDERATION_OFFICER14,
          federationOfficer15: item.FEDERATION_OFFICER15,

        };

        let myArray = [];

        item.FEDERATION_OFFICER1 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER1", "BOD_POSITION": 16, "ID": item.FEDERATION_OFFICER1}) : null;
        item.FEDERATION_OFFICER2 ? myArray.push({"BOD_DESIGNATION": "FEDERATION_OFFICER2", "BOD_POSITION": 17, "ID": item.FEDERATION_OFFICER2}) : null;

//         let myIDArr = [];
//         for( key in item){
//           if(key == "NAME" || key == "POST_COUNT" || key == "SHORT_NAME" || key == "PROJECT_COUNT" || key == "SHORT_NAME" || key == "UNIT_COUNT" ) {
//             continue
//           }

// myIDArr.push({"BOD_DESIGNATION": key, })
//         }
        console.log("available BOD",availableBodList);
        console.log("available BOD",availableBodList);
        console.log("available BOD",availableBodList);
        console.log("available BOD",availableBodList);
        dispatch(setCompleteBOD(availableBodList));
        setTimeout(() => {
        navigation.navigate('FedCouncilList',{FED_ID: item.ID, item, myArray});
        },200);
      }}
        style={{
          flexDirection: 'row',
          borderWidth: 0.7,
          borderColor: SECONDARY_COLOR,
          paddingHorizontal: 10,
          paddingVertical: 5,
          borderRadius: BORDER_RADIUS - 3,
        }}>
         <Feather
          name="users"
          size={14}
          color="#82defa"
          style={{marginRight: 5}}
        />
        <Text style={styles.btnTextStyle}>Council</Text>
        <Feather
        onPress={() => {
          // navigation.push('CommunityEditMember', {item, from: 'editMember'});  
        }}
        name="edit"
        size={14}
        color="#707070"
        style={{marginLeft: 5}}
      />
      </TouchableOpacity>

      
    </View>
  </View>
   ),[data])

  useEffect(() => {
    getFed();
  },[])

  return (
    <View style={{flex: 1, backgroundColor: '#fff'}}>
      <Header2
        title="Federation"
        onBack={() => {
          navigation.goBack();
        }}
      />

      <View style={{ flex: 1}}>
        <View style={styles.searchViewStyle}>
          <TextInput
            placeholder="Seach Federation"
            placeholderTextColor={PLACEHOLDER_TEXT_COLOR}
            value={searchText}
            onChangeText={e => {
              onSearch(e);
            }}
            style={{flex: 1, backgroundColor: '#fff', color: '#000'}}
          />
          {searchText.length >= 1 ? (
            <Entypo
              onPress={() => {
                setSearchText('');
                // getMembers();
              }}
              name="cross"
              size={20}
              style={{paddingLef: 7}}
            />
          ) : (
            <AntDesign name="search1" size={20} style={{paddingLef: 7}} />
          )}
        </View>

        {/* <Spacer /> */}

        {loader ? <View style={{flex:1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size='small' color={PRIMARY_COLOR} />
        </View>:<FlatList
         data={data}
         contentContainerStyle={{padding:10}}
         ItemSeparatorComponent={() => (<View style={{height:10, width: '100%'}}/>)}
         renderItem={renderItem}
        />}

        {/* Federation */}

      </View>
    </View>
  );
};

export default Federation;

const styles = StyleSheet.create({
  searchViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#A9A9A9',
    borderRadius: BORDER_RADIUS,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginHorizontal: 10, 
    marginTop: 10,
  },
  mainTextStyle: {
    paddingVertical: 10,
    marginRight: 8,
    marginLeft: 5,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 10,
    color: PRIMARY_TEXT_COLOR
  },
  groupNameStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: PRIMARY_TEXT_COLOR
  },
  mainTextCountStyle: {
    borderLeftColor: '#000',
    borderLeftWidth: 0.7,
    textAlignVertical: 'center',
    paddingVertical: 5,
    paddingLeft: 10,
    fontFamily: 'Poppins-SemiBold',
    fontSize: 10,
    color: '#707070',
  },
  containerViewStyle: {
    padding: 10,
    backgroundColor: '#fff',
    // borderColor: PRIMARY_COLOR,
    // borderColor: '#A9A9A9',
    // borderWidth: 0.7,
    borderRadius: BORDER_RADIUS,
    elevation: 7
  },
  shortNameStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 10,
    paddingHorizontal: 7,
    paddingVertical: 3,
    color:'#707070'
  },
  btnTextStyle: {fontFamily: 'Poppins-Regular', fontSize: 10, color: SECONDARY_TEXT_COLOR},
  countsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 11,
    textAlign: 'center',
    color: '#707070',
  },
  countsDetailsTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
    color: SECONDARY_TEXT_COLOR
  },
});
