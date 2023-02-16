import {View, Text, Image, ScrollView} from 'react-native';
import React, {useEffect, useState} from 'react';
import {styles} from './Styles';
import AntDesign from 'react-native-vector-icons/AntDesign';
import PostSVG from '../../assets/svg/Post.svg';
import MeetingsSVG from '../../assets/svg/Meetings.svg';
import EventsSVG from '../../assets/svg/Events.svg';
import CircularsSVG from '../../assets/svg/Circulars.svg';
import CommunitySVG from '../../assets/svg/Community.svg';
import {apiCallPost} from '../../services/Services';
import {BORDER_RADIUS, PRIMARY_TEXT_COLOR, SHIMMERING_HIGHLITER} from '../../constants/Constants';
import DashFilter from './DashFilter';
import { Dropdown } from 'react-native-element-dropdown';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import {styles} from './index'

const DATA = [{}, {}, {}, {}, {}, {}];
const YEARDATA = [{VALUE: '2023-2024'},{VALUE: '2022-2023'},{VALUE: '2021-2022'},{VALUE: '2020-2021'},{VALUE: '2019-2020'},]



const Spacer = () => <View style={{height: 20}} />;

const Dashboard = () => {

  const [filterModal, setFilterModal] = useState(false);
  const [selectedYear, setSelectedYear] = useState('');



  const [postOverview, setPostOverview] = useState([]);
  const [meetOverview, setMeetOverview] = useState([]);
  const [eventOverview, setEventOverview] = useState([]);
  const [topEvents, setTopEvents] = useState([]);
  const [circularOverview, setCircularview] = useState([]);
  const [projectOverview, setProjectview] = useState([]);
  const [collectedFeeOverview, setCollectedFeeview] = useState([]);
  // console.log('event data',eventOverview);

  useEffect(() => {
    getPostOverview();
    // getMeetingOverview();
    // getEventsOverview();
    // getCircularOverview();
    // getProjectOverview();
    // getCollectedFeeOverview();
  }, []);

  
const getData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('GET_USER');
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch(e) {
    // error reading value
    console.error('getData method error in Dashboard',e);
  }
}

  const getPostOverview = async (year) => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if(memberData != null){
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }

    console.log('memberData',memberData);
    console.log("DDDDDDDDD",UNIT_ID);
    console.log("DDDDDDDDD",FEDERATION_ID);

console.log('global.memberRole',global.memberRole);
console.log('global.memberRole fede',global.memberRole.toLowerCase().includes('federation'));



    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation') ? FEDERATION_ID : 0 ,
      YEAR: year ? year : YEARDATA[1].VALUE  ,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0 ,
      GROUP_ID: global.memberRole.toLowerCase().includes('group') ? GROUP_ID : 0 ,
    };
    let res = await apiCallPost('api/postStatisticsDetails/postOverview', body);
    console.log('res post overview', res);
    res.code === 200 ? setPostOverview(res.data[0]) : null;
  };

  const getMeetingOverview = async (year) => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if(memberData != null){
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation') ? FEDERATION_ID : 0 ,
      YEAR: year ? year : YEARDATA[1].VALUE  ,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0 ,
      GROUP_ID: global.memberRole.toLowerCase().includes('group') ? GROUP_ID : 0 ,
    };
    let res = await apiCallPost('api/meetingStatisticsDetails/meetingOverview', body);
    console.log('res meet overview', res);
    res.code === 200 ? setMeetOverview(res.data[0]) : null;
  };

  const getEventsOverview = async (year) => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if(memberData != null){
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation') ? FEDERATION_ID : 0 ,
      YEAR: year ? year : YEARDATA[1].VALUE  ,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0 ,
      GROUP_ID: global.memberRole.toLowerCase().includes('group') ? GROUP_ID : 0 ,
    };
    let res = await apiCallPost('api/eventStatisticsDetails/eventOverview', body);
    console.log('res circular overview', res);
    if(res.code === 200){
      setEventOverview(res.data[0]);
      setTopEvents(res.TopEvents);
    }
  };


  const getCircularOverview = async (year) => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if(memberData != null){
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation') ? FEDERATION_ID : 0 ,
      YEAR: year ? year : YEARDATA[1].VALUE  ,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0 ,
      GROUP_ID: global.memberRole.toLowerCase().includes('group') ? GROUP_ID : 0 ,
    };
    let res = await apiCallPost('api/circularStatisticsDetails/circularOverview', body);
    console.log('res meet overview', res);
    res.code === 200 ? setCircularview(res.data[0]) : null;
  };

  const getProjectOverview = async (year) => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if(memberData != null){
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation') ? FEDERATION_ID : 0 ,
      YEAR: year ? year : YEARDATA[1].VALUE  ,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0 ,
      GROUP_ID: global.memberRole.toLowerCase().includes('group') ? GROUP_ID : 0 ,
    };
    let res = await apiCallPost('api/projectStatisticsDetails/projectOverview', body);
    console.log('res meet overview', res);
    res.code === 200 ? setProjectview(res.data[0]) : null;
  };

  const getCollectedFeeOverview = async (year) => {
    let FEDERATION_ID = 0;
    let UNIT_ID = 0;
    let GROUP_ID = 0;
    let MEMBER_ROLE = '';
    let memberData = await getData();
    if(memberData != null){
      // MEMBER_ROLE = memberData.MEMBER_ROLE;
      // MEMBER_ROLE = MEMBER_ROLE.toLowerCase();
      FEDERATION_ID = memberData.FEDERATION_ID;
      UNIT_ID = memberData.UNIT_ID;
      GROUP_ID = memberData.GROUP_ID;
    }
    let body = {
      FEDERATION_ID: global.memberRole.toLowerCase().includes('federation') ? FEDERATION_ID : 0 ,
      YEAR: year ? year : YEARDATA[1].VALUE  ,
      UNIT_ID: global.memberRole.toLowerCase().includes('unit') ? UNIT_ID : 0 ,
      GROUP_ID: global.memberRole.toLowerCase().includes('group') ? GROUP_ID : 0 ,
    };
    let res = await apiCallPost('api/paymentStatisticsDetails/paymentOverview', body);
    console.log('res meet overview', res);
    res.code === 200 ? setCollectedFeeview(res.data[0]) : null;
  };

  return (
    <View style={{flex: 1}}>
      <View style={styles.headerStyle}>
        <Text style={styles.headerTextStyle}>Dashboard</Text>


        <Dropdown
          style={[styles.dropdown, ]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          itemTextStyle={styles.itemTextStyle}
          data={YEARDATA}
        //   search
          maxHeight={300}
          labelField="VALUE"
          valueField="VALUE"
          placeholder="Select Year"
          searchPlaceholder="Search..."
          value={selectedYear}
          onChange={item => {
            // setValue(item.value);
            console.log('hello', item.VALUE);
            // setEventData({...eventData, selectedEventsValue: item.ID});
            setSelectedYear(item.VALUE);
            getPostOverview(item.VALUE);
            getMeetingOverview(item.VALUE);
            getEventsOverview(item.VALUE);
            getCircularOverview(item.VALUE);
            getProjectOverview(item.VALUE);
            getCollectedFeeOverview(item.VALUE);
          }}
        />

        {/* <AntDesign
                  onPress={() => {
                    setFilterModal(true);
                    // toast("Coming Soon");  
                  }}
                  name="filter"
                  size={20}
                  style={{paddingLeft: 10}}
                  color="#47A7FF"
                /> */}
      </View>

      {filterModal && <DashFilter selectedYear={selectedYear} setSelectedYear={setSelectedYear} onClose={() => setFilterModal(false)} />}

      <ScrollView style={{flex:1}}>

      {/* <Spacer /> */}

      {/* Post Card */}
      <View style={{flex: 1, paddingHorizontal: 20,  paddingTop: 20}}>
        <View
          style={{
            // height: 300,
            width: '100%',
            backgroundColor: '#fff',
            elevation: 7,
            // flex: 1,
            borderRadius: 8,
          }}>
          <View style={{padding: 20, width: '100%'}}>
            <View style={styles.cardUpperPartContainer}>
              {/* <AntDesign  /> */}
              <PostSVG fill="#707070" height={36} width={36} />

              <View style={{paddingLeft: 10}}>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  {postOverview.TOTAL_POST == null ? 0 : postOverview.TOTAL_POST}
                </Text>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  Posts
                </Text>
              </View>
            </View>
          </View>

          {/* Bottom Part */}
          <View style={{padding: 10, height: 140}}>
            <View
              style={{
                // flexDirection: 'row',
                flex: 1,
                // flexWrap: 'wrap',
                // justifyContent: 'space-evenly',
              }}>
              <View style={{flexDirection: 'row'}}>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {postOverview.TOTAL_LIKE_TILL_DATE == null ? 0 : postOverview.TOTAL_LIKE_TILL_DATE}
                  </Text>
                  <Text style={styles.cardBottomText}>Total Likes</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {postOverview.AVG_POST_PER_MEMBER == null ? 0 : postOverview.AVG_POST_PER_MEMBER}
                  </Text>
                  <Text style={styles.cardBottomText}>
                    {'Avg. Post/ \nMember'}
                  </Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {postOverview.AVG_COMMENT_PER_MEMBER == null ? 0 : postOverview.AVG_COMMENT_PER_MEMBER}
                  </Text>
                  <Text style={styles.cardBottomText}>
                    {'Avg. Comments/ \nMember'}
                  </Text>
                </View>
              </View>
              <View style={{flexDirection: 'row'}}>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {postOverview.TOTAL_COMMENT_TILL_DATE == null ? 0 : postOverview.TOTAL_COMMENT_TILL_DATE}
                  </Text>
                  <Text style={styles.cardBottomText}>Total Comments</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {postOverview.AVG_LIKE_PER_MEMBER == null ? 0 : postOverview.AVG_LIKE_PER_MEMBER}
                  </Text>
                  <Text style={styles.cardBottomText}>Avg. Like/ Member</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {postOverview.NO_OF_SHARES === null ? 0 : postOverview.NO_OF_SHARES}
                  </Text>
                  <Text style={styles.cardBottomText}>No. of Shares</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* <Spacer /> */}


      {/* Meeting Card */}
      <View style={{flex: 1, paddingHorizontal: 20,  paddingTop: 20}}>
        <View
          style={{
            // height: 300,
            width: '100%',
            backgroundColor: '#fff',
            elevation: 7,
            // flex: 1,
            borderRadius: 8,
          }}>
          <View style={{padding: 20, width: '100%'}}>
            <View style={styles.cardUpperPartContainer}>
              {/* <AntDesign  /> */}
              <MeetingsSVG fill="#707070" height={36} width={36} />

              <View style={{paddingLeft: 10}}>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  {meetOverview.TOTAL_MEETING == null ? 0 : meetOverview.TOTAL_MEETING}
                </Text>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  Meetings
                </Text>
              </View>
            </View>
          </View>

          {/* Bottom Part */}
          <View style={{padding: 10, height: 140}}>
            <View
              style={{
                // flexDirection: 'row',
                flex: 1,
                // flexWrap: 'wrap',
                // justifyContent: 'space-evenly',
              }}>
              <View style={{flexDirection: 'row'}}>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {meetOverview.MEETING_PLANNED == null ? 0 : meetOverview.MEETING_PLANNED}
                  </Text>
                  <Text style={styles.cardBottomText}>Meeting Planned</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {meetOverview.AVG_ATTENDENCE == null ? 0 : meetOverview.AVG_ATTENDENCE}
                  </Text>
                  <Text style={styles.cardBottomText}>
                    {'Avg. Attendance'}
                  </Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {meetOverview.AVG_MEETING_PER_DAY == null ? 0 : meetOverview.AVG_MEETING_PER_DAY}
                  </Text>
                  <Text style={styles.cardBottomText}>
                    {'Avg. Meetings/ day'}
                  </Text>
                </View>
              </View>
              <View style={{flexDirection: 'row'}}>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {meetOverview.MEETING_CONDUCTED == null ? 0 : meetOverview.MEETING_CONDUCTED}
                  </Text>
                  <Text style={styles.cardBottomText}>Meeting Conducted</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {meetOverview.MEETING_TIME == null ? 0 : meetOverview.MEETING_TIME}
                  </Text>
                  <Text style={styles.cardBottomText}>Meeting Time</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {meetOverview.AVG_MEETING_PER_GROUP === null ? 0 : meetOverview.AVG_MEETING_PER_GROUP}
                  </Text>
                  <Text style={styles.cardBottomText}>Avg. Meetings/ Group</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>


      {/* Events Card */}
     {  <View style={{flex: 1, paddingHorizontal: 20,  paddingTop: 20}}>
        <View
          style={{
            // height: 300,
            width: '100%',
            backgroundColor: '#fff',
            elevation: 7,
            // flex: 1,
            borderRadius: 8,
          }}>
          <View style={{padding: 20, width: '100%'}}>
            <View style={styles.cardUpperPartContainer}>
              {/* <AntDesign  /> */}
              <EventsSVG fill="#707070" height={36} width={36} />

              <View style={{paddingLeft: 10}}>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  {   eventOverview.TOTAL_EVENT == null ? 0 : eventOverview.TOTAL_EVENT  }
                </Text>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  Events
                </Text>
              </View>
            </View>
          </View>

          {/* Bottom Part */}
          <View style={{padding: 10, }}>
            <View
              style={{
                // flexDirection: 'row',
                flex: 1,
                // flexWrap: 'wrap',
                // justifyContent: 'space-evenly',
              }}>
              <View style={{flexDirection: 'row'}}>
                <View style={styles.microView}>
                  <Text style={styles.cardBottomCount}>
                    {   eventOverview.EVENT_PLANNED == null ? 0 : eventOverview.EVENT_PLANNED }
                  </Text>
                  <Text style={styles.cardBottomText}>Total Events Planned</Text>
                </View>
                <View style={styles.microView}>
                  <Text style={styles.cardBottomCount}>
                    {    eventOverview.EVENT_CONDUCTED == null ? 0 : eventOverview.EVENT_CONDUCTED  }
                  </Text>
                  <Text style={styles.cardBottomText}>
                  Event Conducted
                  </Text>
                </View>
                <View style={styles.microView}>
                  <Text style={styles.cardBottomCount}>
                    {   eventOverview.TOTAL_BENEFICIARIES == null ? 0 : eventOverview.TOTAL_BENEFICIARIES }
                  </Text>
                  <Text style={styles.cardBottomText}>
                  Total Benificieries
                  </Text>
                </View>
              </View>

              <View style={{justifyContent: 'center', alignItems: 'center', padding: 4, backgroundColor: SHIMMERING_HIGHLITER, borderRadius: BORDER_RADIUS * 2, marginHorizontal: 10}}>
                <Text style={styles.cardBottomCount   }>
                Top Events
                </Text>
              </View>
              { topEvents.length != 0 && <View style={{flexDirection: 'row'}}>
              <View style={styles.microView}>
                  <Text style={styles.cardBottomCount}>
                    {topEvents[0].EVENT_COUNT == null ? 0 : topEvents[0].EVENT_COUNT }
                  </Text>
                  <Text style={styles.cardBottomText}>{topEvents[0].PROJECT_NAME}</Text>
                </View>
                <View style={styles.microView}>
                  <Text style={styles.cardBottomCount}>
                  {topEvents[1].EVENT_COUNT == null ? 0 : topEvents[1].EVENT_COUNT}
                  </Text>
                  <Text style={styles.cardBottomText}>{topEvents[1].PROJECT_NAME}</Text>
                </View>
                <View style={styles.microView}>
                  <Text style={styles.cardBottomCount}>
                  {topEvents[2].EVENT_COUNT == null ? 0 : topEvents[2].EVENT_COUNT}
                  </Text>
                  <Text style={styles.cardBottomText}>{topEvents[2].PROJECT_NAME}</Text>
                </View>
              </View> }
            </View>
          </View>
        </View>
      </View>}





            {/* Circulars Card */}
            <View style={{flex: 1, paddingHorizontal: 20,  paddingTop: 20}}>
        <View
          style={{
            // height: 300,
            width: '100%',
            backgroundColor: '#fff',
            elevation: 7,
            // flex: 1,
            borderRadius: 8,
          }}>
          <View style={{padding: 20, width: '100%'}}>
            <View style={styles.cardUpperPartContainer}>
              {/* <AntDesign  /> */}
              <CircularsSVG fill="#707070" height={36} width={36} />

              <View style={{paddingLeft: 10}}>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  {circularOverview.TOTAL_CIRCULAR_CREATED == null ? 0 : circularOverview.TOTAL_CIRCULAR_CREATED}
                </Text>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  Circulars
                </Text>
              </View>
            </View>
          </View>

          {/* Bottom Part */}
          <View style={{padding: 10, height: 140}}>
            <View
              style={{
                // flexDirection: 'row',
                flex: 1,
                // flexWrap: 'wrap',
                // justifyContent: 'space-evenly',
              }}>
              <View style={{flexDirection: 'row'}}>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {circularOverview.TOTAL_CIRCULAR_CREATED == null ? 0 : circularOverview.TOTAL_CIRCULAR_CREATED}
                  </Text>
                  <Text style={styles.cardBottomText}>Total Circular Created</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {circularOverview.TOTAL_VIEW == null ? 0 : circularOverview.TOTAL_VIEW}
                  </Text>
                  <Text style={styles.cardBottomText}>
                  Total Views
                  </Text>
                </View>
              </View>

              <View style={{flexDirection: 'row'}}>
              <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {circularOverview.PUBLISHED_CIRCULAR == null ? 0 : circularOverview.PUBLISHED_CIRCULAR}
                  </Text>
                  <Text style={styles.cardBottomText}>Published/ Signed</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {circularOverview.AVG_VIEW_PER_CIRCULAR == null ? 0 : circularOverview.AVG_VIEW_PER_CIRCULAR} 
                  </Text>
                  <Text style={styles.cardBottomText}>Avg. view's/ Circular</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>





            {/* Projects Card */}
            <View style={{flex: 1, paddingHorizontal: 20,  paddingTop: 20}}>
        <View
          style={{
            // height: 300,
            width: '100%',
            backgroundColor: '#fff',
            elevation: 7,
            // flex: 1,
            borderRadius: 8,
          }}>
          <View style={{padding: 20, width: '100%'}}>
            <View style={styles.cardUpperPartContainer}>
              {/* <AntDesign  /> */}
              <CommunitySVG fill="#707070" height={36} width={36} />

              <View style={{paddingLeft: 10}}>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  {projectOverview.TOTAL_PROJECTS == null ? 0 : projectOverview.TOTAL_PROJECTS}
                </Text>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  Projects
                </Text>
              </View>
            </View>
          </View>

          {/* Bottom Part */}
          <View style={{padding: 10, height: 140}}>
            <View
              style={{
                // flexDirection: 'row',
                flex: 1,
                // flexWrap: 'wrap',
                // justifyContent: 'space-evenly',
              }}>
              <View style={{flexDirection: 'row'}}>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {projectOverview.COMPLETED_PROJECTS == null ? 0 : projectOverview.COMPLETED_PROJECTS}
                  </Text>
                  <Text style={styles.cardBottomText}>Completed Projects</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {projectOverview.FUND_UTILISED == null ? 0 : projectOverview.FUND_UTILISED}
                  </Text>
                  <Text style={styles.cardBottomText}>
                  Total Fund Utilization
                  </Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {projectOverview.AVG_PROJECT_PER_GROUP == null ? 0 : projectOverview.AVG_PROJECT_PER_GROUP.toFixed(1)}
                  </Text>
                  <Text style={styles.cardBottomText}>
                  Avg. Projects/ Group
                  </Text>
                </View>
              </View>

              <View style={{flexDirection: 'row'}}>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {projectOverview.ONGOING_PROJECTS == null ? 0 : projectOverview.ONGOING_PROJECTS}
                  </Text>
                  <Text style={styles.cardBottomText}>Ongoing Projects</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {projectOverview.AVG_FUND_PER_PROJECT == null ? 0 : projectOverview.AVG_FUND_PER_PROJECT}
                  </Text>
                  <Text style={styles.cardBottomText}>Avg. Fund/ Project</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {projectOverview.TOTAL_BENEFICIARIES == null ? 0 : projectOverview.TOTAL_BENEFICIARIES}
                  </Text>
                  <Text style={styles.cardBottomText}>Total Benificieries</Text>
                </View>
               
              </View>
            </View>
          </View>
        </View>
      </View>



                  {/* Collected Fees Card */}
                  <View style={{flex: 1, paddingHorizontal: 20,  paddingTop: 20}}>
        <View
          style={{
            // height: 300,
            width: '100%',
            backgroundColor: '#fff',
            elevation: 7,
            // flex: 1,
            borderRadius: 8,
          }}>
          <View style={{padding: 20, width: '100%'}}>
            <View style={styles.cardUpperPartContainer}>
              {/* <AntDesign  /> */}
              <CircularsSVG fill="#707070" height={36} width={36} />

              <View style={{paddingLeft: 10}}>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  {collectedFeeOverview.TOTAL_FEES_COLLECTION == null ? 0 : collectedFeeOverview.TOTAL_FEES_COLLECTION}
                </Text>
                <Text
                  style={{
                    fontFamily: 'Poppins-SemiBold',
                    color: PRIMARY_TEXT_COLOR,
                  }}>
                  Collected Fees
                </Text>
              </View>
            </View>
          </View>

          {/* Bottom Part */}
          <View style={{padding: 10, height: 140}}>
            <View
              style={{
                // flexDirection: 'row',
                flex: 1,
                // flexWrap: 'wrap',
                // justifyContent: 'space-evenly',
              }}>
              <View style={{flexDirection: 'row'}}>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {collectedFeeOverview.EXPECTED_TOTAL_FEES == null ? 0 : collectedFeeOverview.EXPECTED_TOTAL_FEES}
                  </Text>
                  <Text style={styles.cardBottomText}>Excepted Fee</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {collectedFeeOverview.TOTAL_PENDING_FEES == null ? 0 : collectedFeeOverview.TOTAL_PENDING_FEES}
                  </Text>
                  <Text style={styles.cardBottomText}>
                  Pending Fee
                  </Text>
                </View>
              </View>

              <View style={{flexDirection: 'row'}}>
              <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {collectedFeeOverview.DUE_MEMBERS == null ? 0 : collectedFeeOverview.DUE_MEMBERS}
                  </Text>
                  <Text style={styles.cardBottomText}>Due Fee Member(s) Count</Text>
                </View>
                <View style={{height: 70, flex: 1}}>
                  <Text style={styles.cardBottomCount}>
                    {collectedFeeOverview.NO_DUE_MEMBERS == null ? 0 : collectedFeeOverview.NO_DUE_MEMBERS}
                  </Text>
                  <Text style={styles.cardBottomText}>Paid Fee Member(s) Count</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>

      <Spacer />
      <Spacer />
      <Spacer />
      <Spacer />


      </ScrollView>



    </View>
  );
};

export default Dashboard;
