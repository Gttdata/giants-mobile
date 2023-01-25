import { Text, View } from 'react-native'
import React, { PureComponent  } from 'react'
import { StyleSheet } from 'react-native'
import { BORDER_RADIUS, SECONDARY_COLOR } from '../../../constants/Constants'
import Feather from 'react-native-vector-icons/Feather';
import AntDesign from 'react-native-vector-icons/AntDesign';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';

export class RenderList extends PureComponent  {
  render() {
    return (
        <View style={styles.containerViewStyle}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 10,
          }}>
          <Text style={styles.groupNameStyle}>{this.props.item.GROUP_NAME}</Text>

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
          <View
            style={{
              borderWidth: 0.7,
              borderColor: '#000',
              flexDirection: 'row',
              borderRadius: BORDER_RADIUS - 4,
            }}>
            <View
              style={{borderRightWidth: 0.7, borderRightColor: '#000'}}>
              <Text style={styles.shortNameStyle}>
                {this.props.item.FEDERATION_SHORT_NAME}
              </Text>
            </View>
            <View>
              <Text style={styles.shortNameStyle}>
                {this.props.item.UNIT_SHORT_NAME}
              </Text>
            </View>
            <View
              style={{borderLeftColor: '#000', borderLeftWidth: 0.7}}>
              <Text style={styles.shortNameStyle}>
                {this.props.item.GROUP_SHORT_NAME}
              </Text>
            </View>
          </View>
        </View>

        {/* Center Member Count */}
        <View style={{justifyContent: 'center', flexDirection: 'row'}}>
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
              size={22}
              // color={'#fa82fa'}
              style={{marginRight: 0, paddingVertical: 5}}
            />
            <Text
              style={{
                paddingVertical: 10,
                marginRight: 10,
                marginLeft: 5,
                fontFamily: 'Poppins-SemiBold',
                fontSize: 13,
              }}>
              Member
            </Text>

            <Text
              style={{
                borderLeftColor: '#000',
                borderLeftWidth: 0.7,
                textAlignVertical: 'center',
                paddingVertical: 5,
                paddingLeft: 10,
                fontFamily: 'Poppins-SemiBold',
                fontSize: 13,
              }}>
              {this.props.item.MEMBER_COUNT}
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
            <Text style={styles.countsStyle}>{this.props.item.POST_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Posts</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>{this.props.item.MEETING_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Meetings</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>{this.props.item.EVENT_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Events</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>
              {this.props.item.CIRCULAR_COUNT}
            </Text>
            <Text style={styles.countsDetailsTextStyle}>Circulars</Text>
          </View>
          <View>
            <Text style={styles.countsStyle}>{this.props.item.PROJECT_COUNT}</Text>
            <Text style={styles.countsDetailsTextStyle}>Projects</Text>
          </View>
        </View>

        {/* Lower Buttons View */}

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
          <View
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
              color="rgba(0,0,0,0.65)"
              style={{marginRight: 5}}
            />
            <Text style={styles.btnTextStyle}>BOD</Text>
            <Feather
              onPress={() => {
                // navigation.push('CommunityEditMember', {item, from: 'editMember'});
              }}
              name="edit"
              size={14}
              color="#707070"
              style={{marginLeft: 5}}
            />
          </View>

          <View
            style={{
              flexDirection: 'row',
              borderWidth: 0.7,
              borderColor: SECONDARY_COLOR,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderRadius: BORDER_RADIUS - 3,
            }}>
            <FontAwesome
              name="rupee"
              size={14}
              color="rgba(0,0,0,0.65)"
              style={{marginRight: 5}}
            />
            <Text style={styles.btnTextStyle}>Payments</Text>
          </View>

          <View
            style={{
              flexDirection: 'row',
              borderWidth: 0.7,
              borderColor: SECONDARY_COLOR,
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderRadius: BORDER_RADIUS - 3,
            }}>
            <AntDesign
              name="upload"
              size={14}
              color="rgba(0,0,0,0.65)"
              style={{marginRight: 5}}
            />
            <Text style={styles.btnTextStyle}>Submit For Approval</Text>
          </View>
        </View>
      </View>
    )
  }
}

export default RenderList

const styles = StyleSheet.create({
    searchViewStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#A9A9A9',
        borderRadius: BORDER_RADIUS,
        paddingHorizontal: 10,
        backgroundColor: '#fff',
      },
      btnTextStyle: {fontFamily: 'Poppins-Regular', fontSize: 10},
      containerViewStyle: {
        padding: 10,
        backgroundColor: '#fff',
        // borderColor: PRIMARY_COLOR,
        borderColor: '#A9A9A9',
        borderWidth: 0.7,
        borderRadius: BORDER_RADIUS,
      },
      shortNameStyle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 10,
        paddingHorizontal: 7,
        paddingVertical: 3,
      },
      groupNameStyle: {
        fontFamily: 'Poppins-SemiBold',
        fontSize: 14,
      },
      countsStyle: {
        fontFamily: 'Poppins-SemiBold',
        fontSize: 11,
        textAlign: 'center',
      },
      countsDetailsTextStyle: {
        fontFamily: 'Poppins-Regular',
        fontSize: 12,
      },
})