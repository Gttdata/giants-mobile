import {StyleSheet, Text, View, Modal} from 'react-native';
import React, {useState, useEffect} from 'react';
import {
  BORDER_RADIUS,
  BOX_BORDER_COLOR,
  PRIMARY_TEXT_COLOR,
  SECONDARY_COLOR,
  SECONDARY_TEXT_COLOR,
} from '../../constants/Constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Fontisto from 'react-native-vector-icons/Fontisto';
import Feather from 'react-native-vector-icons/Feather';
import {Button} from 'react-native-elements';
import {apiCallPost} from '../../services/Services';
import Lottie from 'lottie-react-native';

const GroupDetailsModal = ({ID, onClose}) => {
  const [data, setData] = useState(null);
  const [loader, setLoader] = useState(false);

  const getDetailes = async () => {
    setLoader(true);
    let res = await apiCallPost('api/group/getTilesGroupData', {
      filter: ` AND GROUP_ID=${ID}`,
    });

    console.log('res', res);

    res.code == 200 ? setData(res.data[0]) : null;

    setLoader(false);
  };

  useEffect(() => {
    getDetailes();
  }, []);

  return (
    <Modal visible={true} onRequestClose={onClose} transparent>
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#33333370',
        }}>
        {/* Modal Design */}
        <View
          style={{
            width: '90%',
            backgroundColor: '#fff',
            borderRadius: BORDER_RADIUS,
          }}>
          {/* Header */}
          <View
            style={{
              borderBottomColor: BOX_BORDER_COLOR,
              borderBottomWidth: 1,
              padding: 20,
            }}>
            <Text
              style={{
                fontFamily: 'Poppins-Bold',
                color: PRIMARY_TEXT_COLOR,
              }}>
              Group Details
            </Text>
          </View>



          {/* Middle Part */}

          {loader ?           
          <Lottie
            source={require('../../assets/lottie/98432-loading.json')}
            style={{height: 300, width: 300, alignSelf: 'center'}}
            colorFilters={[
                {
                //   keypath: 'button',
                  color: '#F00000',
                },
                {
                //   keypath: 'Sending Loader',
                  color: '#F00000',
                },
              ]}
            autoPlay
            loop
          /> : 
          <View style={{padding: 20}}>
          <View
            style={{
              flexDirection: 'row',
              marginBottom: 8,
              width: '100%',
              overflow: 'hidden',
            }}>
            <Ionicons
              name="globe-outline"
              size={18}
              color={SECONDARY_COLOR}
              style={{marginRight: 10}}
            />
            <Text
              style={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: 14,
                color: SECONDARY_TEXT_COLOR,
                width: '100%',
              }}>
              {data && data.FEDERATION_NAME}
            </Text>
          </View>
          <View style={{flexDirection: 'row', marginBottom: 8}}>
            <Fontisto
              name="unity"
              size={18}
              color={SECONDARY_COLOR}
              style={{marginRight: 10}}
            />
            <Text
              style={{
                fontFamily: 'Poppins-Medium',
                fontSize: 12,
                color: SECONDARY_TEXT_COLOR,
              }}>
              {data && data.UNIT_NAME}
            </Text>
          </View>
          <View style={{flexDirection: 'row', marginBottom: 8}}>
            <Feather
              name="users"
              size={18}
              color="#82defa"
              style={{marginRight: 10}}
            />
            <Text
              style={{
                fontFamily: 'Poppins-Regular',
                fontSize: 10,
                color: SECONDARY_TEXT_COLOR,
              }}>
              {data && data.NAME}
            </Text>
          </View>

          {/* flex wrap view */}
          <View
            style={{
              overflow: 'hidden',
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              backgroundColor: SECONDARY_COLOR,
              padding: 8,
              borderRadius: BORDER_RADIUS,
              marginTop: 8,
            }}>
            <View>
              <Text style={styles.countsStyle}>
                {data && data.POST_COUNT}
              </Text>
              <Text style={styles.countsDetailsTextStyle}>Posts</Text>
            </View>
            <View>
              <Text style={styles.countsStyle}>
                {data && data.MEETING_COUNT}
              </Text>
              <Text style={styles.countsDetailsTextStyle}>Meetings</Text>
            </View>
            <View>
              <Text style={styles.countsStyle}>
                {data && data.EVENT_COUNT}
              </Text>
              <Text style={styles.countsDetailsTextStyle}>Events</Text>
            </View>
            <View>
              <Text style={styles.countsStyle}>
                {data && data.CIRCULAR_COUNT}
              </Text>
              <Text style={styles.countsDetailsTextStyle}>Circulars</Text>
            </View>
            <View>
              <Text style={styles.countsStyle}>
                {data && data.PROJECT_COUNT}
              </Text>
              <Text style={styles.countsDetailsTextStyle}>Projects</Text>
            </View>
          </View>
        </View>
          }




          <View
            style={{
              width: '100%',
              height: 1,
              backgroundColor: BOX_BORDER_COLOR,
            }}
          />

          {/* Bottom Part */}
          <View
            style={{
              paddingHorizontal: 20,
              paddingVertical: 10,
              flexDirection: 'row',
              justifyContent: 'flex-end',
            }}>
            <Button title="Close" onPress={onClose} />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default GroupDetailsModal;

const styles = StyleSheet.create({
  countsStyle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 11,
    textAlign: 'center',
    color: '#fff',
  },
  countsDetailsTextStyle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 12,
  },
});
