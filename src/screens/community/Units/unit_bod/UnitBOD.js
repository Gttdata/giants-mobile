import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {useSelector, useDispatch} from 'react-redux';
// import {bodChanger} from '../unit_bod/unitReducer';
import {Button} from 'react-native';
import {
  bodChanger,
  fetchUnitBODData,
  selectAllPosts,
  setDefaultState,
} from '../../../../redux/features/unit/unit_BOD_data';
import {apiCallPost} from '../../../../services/Services';
import {useState} from 'react';
import {useEffect} from 'react';
import {TouchableOpacity} from 'react-native';
import {Image} from 'react-native';
import {
  BASE_URL,
  BORDER_RADIUS,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
  TIRNARY_TEXT_COLOR,
} from '../../../../constants/Constants';
import Header2 from '../../../../components/Header2';
import SimpleHeader from '../../../../components/new_components/SimpleHeader';
import { NEW_PRIMARY_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR } from '../../../../color/Color';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import { ScrollView } from 'react-native';

const UnitBOD = ({route, navigation}) => {
  const [unitBODList, setUnitBODList] = useState([]);
  console.log('\n\n\n\nroute', route.params);
  console.log('UNIT_ID', route.params.UNIT_ID);
  console.log('route.params.param', route.params.param);

  const UNIT_ID = route.params.UNIT_ID;
  let ID = route.params.BOD_ID;
  console.log('join', ID.join());
  const count = useSelector(state => state.unit.value);
  const bod = useSelector(state => state.unit.bod);
  const unitActualData = useSelector(state => state.unit);
  const postStatus = useSelector(state => state.unit.status);
  const posts = useSelector(selectAllPosts);
  const dispatch = useDispatch();

  useEffect(() => {
    // getBOD();

    console.log('\n\n\n\nhello dependency use effect ');
    console.log('postStatus::::', postStatus);
    if (postStatus == 'idle') {
      dispatch(fetchUnitBODData(route.params.param));
    }

    // return () =>  dispatch(setDefaultState());
  }, [postStatus, dispatch]);

  useEffect(() => {
    console.log('single dependency use effect called');

    return () => {
      console.log('clean up function gets called');
      console.log('clean up function gets called');
      dispatch(setDefaultState());
    };
  }, []);

  // const getBOD = async () => {
  //   let res = await apiCallPost('api/member/get',{
  //     filter: ` AND ID IN (${ID.join()})`
  //   })

  //   res.code === 200 ? setUnitBODList(res.data) : console.log('something went wrong');
  // }

  console.log('postArray in react component', posts);
  console.log('unitActualData ', unitActualData);

  return (
    <View style={{flex: 1,}}>
      {/* <Header2 title={`Add BOD Member`} onBack={() => {navigation.goBack()}}/> */}

      <SimpleHeader backHandler={() => navigation.goBack()} label={route?.params?.header ? "BOD of " + route?.params?.header : "BOD"} />
      {postStatus == 'loading' ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
        </View>
      ) : (
        
        <View style={{flex: 1, padding: 10}}>
          <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false} >
          <STATIC_TILE
            designation={'director'}
            BOD_TYPE="DIRECTOR"
            item={unitActualData.director}
            navigation={navigation}
            BOD_POSITION_ID={1}
            UNIT_ID={UNIT_ID}
          />
          <STATIC_TILE
            designation={'Officer 1'}
            BOD_TYPE="OFFICER 1"
            item={unitActualData.officer1}
            navigation={navigation}
            BOD_POSITION_ID={2}
            UNIT_ID={UNIT_ID}
          />
          <STATIC_TILE
            designation={'Officer 2'}
            BOD_TYPE="OFFICER 2"
            item={unitActualData.officer2}
            navigation={navigation}
            BOD_POSITION_ID={3}
            UNIT_ID={UNIT_ID}
          />
          <STATIC_TILE
            designation={'VP'}
            BOD_TYPE="VP"
            item={unitActualData.vp}
            navigation={navigation}
            BOD_POSITION_ID={4}
            UNIT_ID={UNIT_ID}
          />
          </ScrollView>
          </View>
        
      )}
    </View>
  );
};

export default UnitBOD;

const styles = StyleSheet.create({
  manageBtnStyle: {
    borderRadius: BORDER_RADIUS,
    borderWidth: 0.7,
    borderColor: '#a9a9a9',
    paddingHorizontal: 13,
    paddingVertical: 6,
    alignItems: 'center',
  },
  tileContainer: {
    // borderWidth: 0.7,
    // borderColor: '#a9a9a9',
    elevation: 7,
    backgroundColor: '#fff',
    borderRadius: BORDER_RADIUS,
    padding: 10,
    marginBottom: 10,
  },
  topRightText: {
    textAlign: 'right',
    fontFamily: 'Poppins-Bold',
    fontSize: 14,
    marginTop: -10,
  },
  imageStyle: {height: 40, width: 40, borderRadius: 20, marginRight: 10},
  viewBODBtnStyle: {
    height: 48,
    borderWidth: 0.7,
    borderColor: '#a9a9a9',
    borderRadius: BORDER_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const STATIC_TILE = ({
  item,
  index,
  designation,
  navigation,
  FED_ID,
  UNIT_ID,
  BOD_POSITION_ID,
  BOD_TYPE,
}) => {
  return (
    <View style={styles.tileContainer} key={`${index}_key`}>
      <Text style={styles.topRightText}>{designation}</Text>
      <View
        style={{
          justifyContent: 'flex-start',
          flexDirection: 'row',
        }}>
        <Image
          source={ (item?.PROFILE_IMAGE == null)||(item.PROFILE_IMAGE && item.PROFILE_IMAGE.trim() == "" ) ?  require('../../../../assets/Avataar.jpg')
        :
        {uri: `${BASE_URL}static/profileImage/${item.PROFILE_IMAGE}`}
        }
          style={styles.imageStyle}
          resizeMode="cover"
        />
        <View>
          <Text
            style={{
              fontFamily: 'Poppins-Bold',
              fontSize: 14,
              color: NEW_TEXT_DARK_COLOR,
            }}>
            {item?.NAME}
            {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].NAME  } */}
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-Medium',
              fontSize: 12,
              color: NEW_PRIMARY_COLOR,
            }}>
            {designation}
            {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
          </Text>

        </View>
      </View>

   


        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10}}>
        <View style={{ flexDirection: 'row' }}>
          <FontAwesome5 name='globe' style={{marginRight: 10}} />
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: NEW_TEXT_COLOR,
            }}>
            {item?.FEDERATION_NAME}  
          </Text>
        </View>

        <View style={{ flexDirection: 'row' }}>
          <MaterialIcons name='call' style={{marginRight: 10}} />
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: NEW_TEXT_COLOR,
            }}>
            {item?.MOBILE_NUMBER}
            {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
          </Text>
          </View>
        </View>



        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, alignItems: 'center'}}>
        <View style={{ flexDirection: 'row' }}>
          <FontAwesome5 name='unity' style={{marginRight: 10, transform:[{rotate: '-25deg'}]}} />
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: NEW_TEXT_COLOR,
            }}>
            {item?.UNIT_NAME} 
          </Text>
        </View>

        <View style={{ flexDirection: 'row' }}>
          <Fontisto name='email' style={{marginRight: 10}} />
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: NEW_TEXT_COLOR,
            }}>
            {item?.EMAIL_ID}
            {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
          </Text>
          </View>
        </View>




        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, alignItems: 'center'}}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <FontAwesome name='group' style={{marginRight: 10, marginTop: 3}}  />
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: NEW_TEXT_COLOR,
            }}>
            {item?.GROUP_NAME} 
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <MaterialIcons name='cake' style={{marginRight: 10, marginTop: 3}} />
          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 10,
              color: NEW_TEXT_COLOR,
            }}>
            {item?.BOD ? moment(item?.DOB).format('DD/MMM/YYYY') : null}
          </Text>
          </View>
        </View>

        <Text style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 12,
              color: NEW_TEXT_COLOR,
              marginTop: 10
            }}>Location : {item?.ADDRESS1} {item?.ADDRESS2}</Text>

<Text style={{
            fontFamily: 'Poppins-Regular',
            fontSize: 12,
            color: NEW_TEXT_COLOR,
            marginTop: 10
          }}>I/C : {(item?.INCHARGE_OF == 0 || item?.INCHARGE_OF == "0") ? "" : item?.INCHARGE_OF }</Text>

    </View>
  );
};
