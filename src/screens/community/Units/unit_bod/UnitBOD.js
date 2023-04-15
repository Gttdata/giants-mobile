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
  BORDER_RADIUS,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
  TIRNARY_TEXT_COLOR,
} from '../../../../constants/Constants';
import Header2 from '../../../../components/Header2';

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
      console.log('clean up function gets called');
      console.log('clean up function gets called');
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

  return (
    <View style={{flex: 1,}}>
      <Header2 title={`Add BOD Member`} onBack={() => {navigation.goBack()}}/>
      {postStatus == 'loading' ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size={'large'} color={SECONDARY_COLOR} />
        </View>
      ) : (
        
        <View style={{flex: 1, padding: 10}}>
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
  imageStyle: {height: 90, width: 90, borderRadius: 45, marginRight: 10},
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
          source={require('../../../../assets/Avataar.jpg')}
          style={styles.imageStyle}
          resizeMode="cover"
        />
        <View>
          <Text
            style={{
              fontFamily: 'Poppins-Bold',
              fontSize: 14,
              color: PRIMARY_TEXT_COLOR,
            }}>
            {item?.NAME}
            {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].NAME  } */}
          </Text>
          <Text
            style={{
              fontFamily: 'Poppins-Light',
              fontSize: 10,
              color: SECONDARY_TEXT_COLOR,
            }}>
            {item?.MOBILE_NUMBER}
            {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].MOBILE_NUMBER } */}
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 11,
              color: SECONDARY_TEXT_COLOR,
            }}>
            {item?.FEDERATION_NAME}
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-Regular',
              fontSize: 12,
              color: TIRNARY_TEXT_COLOR,
            }}>
            {item?.UNIT_NAME}
            {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].UNIT_NAME  } */}
          </Text>

          <Text
            style={{
              fontFamily: 'Poppins-SemiBold',
              fontSize: 13,
              color: TIRNARY_TEXT_COLOR,
            }}>
            {item?.GROUP_NAME}
            {/* { getIdOfArray(item.BOD_DESIGNATION) == -1 ? "" :  selectedBOD[getIdOfArray(item.BOD_DESIGNATION)].GROUP_NAME  } */}
          </Text>
        </View>
      </View>
      {/* <TouchableOpacity
        onPress={() => {
          console.log('\n\n\n\nnavigating to AddMemberInUnitBOD', UNIT_ID);
          navigation.navigate('AddMemberInUnitBOD', {
            BOD_POSITION_ID: BOD_POSITION_ID,
            UNIT_ID: UNIT_ID,
            // FED_ID,
            TYPE: 'UNIT_DIRECTOR_AUTH',
            BOD_TYPE: BOD_TYPE,
          });
        }}
        style={styles.manageBtnStyle}>
        <Text style={{fontFamily: 'Poppins-Regular'}}>Manage</Text>
      </TouchableOpacity> */}
    </View>
  );
};
