import { Image, ScrollView, Dimensions, StyleSheet, Text, View, Linking, Platform } from 'react-native'
import React from 'react'
import SimpleHeader from '../../components/new_components/SimpleHeader'
import { NEW_PRIMARY_COLOR, NEW_TEXT_BLUE_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { FlatList } from 'react-native'
import { Button } from 'react-native-elements'
import { useState } from 'react'
import { Dropdown } from 'react-native-element-dropdown'
import { useEffect } from 'react'
import { TouchableOpacity } from 'react-native'
import { apiCallPost } from '../../services/Services'
import { BASE_URL, respWidth, storagemmkv } from '../../constants/Constants'
import { ImageBackground } from 'react-native'
import WhatsupIcon from '../../assets/new_svg/WhatsupIcon.svg';
import CallIcon from '../../assets/new_svg/CallIcon.svg';
import MessageIcon from '../../assets/new_svg/MessageIcon.svg';
import AntDesign from 'react-native-vector-icons/AntDesign';
import moment from 'moment';
import FullScreenLoader2 from '../../components/FullScreenLoader2'
import Share from 'react-native-share';
import Feather from 'react-native-vector-icons/Feather';
import { StatusBar } from 'react-native'
import { getCardWidthHeight, getCardWidthHeight2 } from '../../global/GlobalFunctions'

const windowHeight = Dimensions.get('screen').height;
const windowWidth = Dimensions.get('screen').width;

const SAMPLE_ARRAY = new Array(30).fill(0);

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const data = [
    { label: '2022', value: 2022 },
    { label: '2023', value: 2023 },
    { label: '2024', value: 2024 },
];
const MONTH_DATA = [
    { label: 'January', value: 1 },
    { label: 'February', value: 2 },
    { label: 'March', value: 3 },
    { label: 'April', value: 4 },
    { label: 'May', value: 5 },
    { label: 'June', value: 6 },
    { label: 'July', value: 7 },
    { label: 'August', value: 8 },
    { label: 'September', value: 9 },
    { label: 'Octomber', value: 10 },
    { label: 'November', value: 11 },
    { label: 'December', value: 12 },
];

const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const monthArrayStatic = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const AnniCard = ({ item, whatsUpHandler, openSmsUrl, callHandler , resp}) => {
    return (
        <ImageBackground
            source={require("../../assets/new_images/HaapyAnniversary.png")}
            style={styles.AnniCardStyle}
        >
            <View style={{ flexDirection: 'row', padding: 50 }}>
                <Image
                    source={
                        item?.PROFILE_IMAGE && item?.PROFILE_IMAGE.trim() == "" ?
                            require('../../assets/Avataar.jpg')
                            :
                            {
                                uri:
                                    `${BASE_URL}static/profileImage/${item?.PROFILE_IMAGE}`
                            }
                    }
                    style={{ height: 60, width: 60, borderRadius: 30 }} />

                <View style={{ marginLeft: 10 }}>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{item.NAME ? item.NAME : ""}</Text>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 10 }}>{item.FEDERATION_NAME ? item.FEDERATION_NAME : ""}</Text>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>Unit 1</Text>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{item.GROUP_NAME ? item.GROUP_NAME : ""}</Text>

                    <View style={{ marginTop: 12, marginBottom: 10, flexDirection: 'row' }}>
                        <TouchableOpacity onPress={() => whatsUpHandler(item)} style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                            <WhatsupIcon />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => callHandler(item)} style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                            <CallIcon />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => openSmsUrl(item)} style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                            <MessageIcon />
                        </TouchableOpacity>
                    </View>

                </View>


            </View>

        </ImageBackground>
    )
}

const BirthCard = ({ item, whatsUpHandler, openSmsUrl, callHandler , resp}) => {
    return (
        <ImageBackground
            source={require("../../assets/new_images/HappyBirthdayCardBackgrouImage.png")}
            style={styles.AnniCardStyle}
        >
            <View style={{ flexDirection: 'row', padding: 50 }}>
                <Image
                    source={
                        item?.PROFILE_IMAGE && item?.PROFILE_IMAGE.trim() == "" ?
                            require('../../assets/Avataar.jpg')
                            :
                            {
                                uri:
                                    `${BASE_URL}static/profileImage/${item?.PROFILE_IMAGE}`
                            }
                    }
                    style={{ height: 60, width: 60, borderRadius: 30 }} />

                <View style={{ marginLeft: 10 }}>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{item.NAME ? item.NAME : ""}</Text>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 10 }}>{item.FEDERATION_NAME ? item.FEDERATION_NAME : ""}</Text>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>Unit 1</Text>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{item.GROUP_NAME ? item.GROUP_NAME : ""}</Text>

                    <View style={{ marginTop: 12, marginBottom: 10, flexDirection: 'row' }}>
                        <TouchableOpacity onPress={() => whatsUpHandler(item)} style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                            <WhatsupIcon />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => callHandler(item)} style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                            <CallIcon />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => openSmsUrl(item)} style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                            <MessageIcon />
                        </TouchableOpacity>
                    </View>

                </View>


            </View>

        </ImageBackground>
    )
}

const EventCard = ({ item , month, shareHandler , resp}) => {
    return (
        <ImageBackground
            source={require("../../assets/new_images/UpcomingEvent2.png")}
            style={styles.EventMeetStyle}
        >
            <TouchableOpacity
        onPress={() => { shareHandler("GWF Meeting", item.MEETING_SUB, item.VENUE, item.FROM_TIME, item.TO_TIME,) }}
        style={{position: 'absolute', top: 20, left: 20,  height: 30, width: 30 , backgroundColor: NEW_TEXT_BLUE_COLOR, borderRadius: 15, justifyContent: 'center', alignItems: 'center'}}
        >
            <Feather name='share-2' color="#fff" size={16} />
       
    </TouchableOpacity>
            <View style={{
                flexDirection: 'row', height: 80, width: 284, backgroundColor: '#FFFFFF90', borderRadius: 8, justifyContent: 'center', alignItems: 'center',
            }}>
                <View style={{ flex: 1 }}>
                    <View style={{ height: 60, width: 60, borderRadius: 30, overflow: 'hidden', marginLeft: 12 }}>
                        <View style={{ flex: 1.4, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
                            <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 12, color: NEW_TEXT_COLOR, textAlignVertical: 'center' }}>{item.DATE}</Text>
                        </View>
                        <View style={{ flex: 1, backgroundColor: NEW_TEXT_BLUE_COLOR, justifyContent: 'center', alignItems: 'center' }}>
                            <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 10, color: '#fff' }}>{monthArrayStatic[month-1]}</Text>
                        </View>
                    </View>
                </View>

                <View style={{ marginLeft: 12, flex: 3, }}>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{item.EVENT_NAME ? item.EVENT_NAME : ""}</Text>
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 10 }}>{item.VENUE ? item.VENUE : ""}</Text>
                    {/* <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>6.00 PM to 7.00 PM</Text> */}
                    <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{moment("2023-09-20 " + item.FROM_TIME).format("h:mm a")} to {moment("2023-09-20 " + item.TO_TIME).format("h:mm a")}</Text>


                </View>


            </View>

        </ImageBackground>
    )
}

const MeetCard = ({ item, index, month, shareHandler , resp}) => {
    return (<ImageBackground
        source={require("../../assets/new_images/UpcomingMeet2.png")}
        style={styles.EventMeetStyle}
    >

<TouchableOpacity
        onPress={() => { shareHandler("GWF Meeting", item.MEETING_SUB, item.VENUE, item.FROM_TIME, item.TO_TIME,) }}
        style={{position: 'absolute', top: 20, left: 20,  height: 30, width: 30 , backgroundColor: NEW_PRIMARY_COLOR, borderRadius: 15, justifyContent: 'center', alignItems: 'center'}}
        >
            <Feather name='share-2' color="#fff" size={16} />
       
    </TouchableOpacity>
        <View style={{ flexDirection: 'row', height: 80, width: 284, backgroundColor: '#FFFFFF90', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 8 }}>
            <View style={{ flex: 1 }}>
                <View style={{ height: 60, width: 60, borderRadius: 30, overflow: 'hidden', marginLeft: 12 }}>
                    <View style={{ flex: 1.4, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
                        <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 12, color: NEW_TEXT_COLOR, textAlignVertical: 'center' }}>{item.DATE}</Text>
                    </View>
                    <View style={{ flex: 1, backgroundColor: NEW_PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 10, color: '#fff' }}>{monthArrayStatic[month-1]}</Text>
                    </View>
                </View>
            </View>

            <View style={{ marginLeft: 12, flex: 3, }}>
                <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{item?.MEETING_SUB ? item?.MEETING_SUB : ""}</Text>
                <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 10 }}>{item?.VENUE ? item?.VENUE : ""}</Text>
                <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{moment("2023-09-20 " + item?.FROM_TIME).format("h:mm a")} to {moment("2023-09-20 " + item?.TO_TIME).format("h:mm a")}</Text>


            </View>


        </View>

    </ImageBackground>)
}

const FederationCalendar = ({ navigation }) => {

    const [loader, setLoader] = useState(false);
    // const [resp, setResp] = React.useState(null);

    const [dataA, setDataA] = useState([]);
    const [monthEventData, setMonthEventsData] = useState([]);
    const [monthBirthDayData, setMonthBirthDayData] = useState([]);
    const [monthAnniData, setMonthAnniData] = useState([]);
    const [monthMeetData, setMonthMeetData] = useState([]);

    const [combinedDates, setCombinedDates] = useState([]);

    const [month, setMonth] = useState(null);
    const [year, setYear] = useState(null);
    // const [isFocus, setIsFocus] = useState(false);


    useEffect(() => {
        // let resp = getCardWidthHeight();
        // setResp(resp)
        // console.log('resp',resp);

        let d = new Date();
        d.setDate(1);
        d.setMonth(d.getMonth());
        d.setFullYear(d.getFullYear());
        let monthNo = d.getMonth() + 1;
        // let monthNo = d.getMonth();
        setMonth(monthNo);
        // console.log('month normal',d.getMonth());
        // console.log('month no',monthNo);
        // setMonth(d.getMonth() + 1);
        setYear(d.getFullYear());
        let day = d.getDay();
        // console.log('day',day);
        let temp = [];
        if (day == 0) {
            for (let i = 0; i < 6; i++) {
                temp.push(0);
            }
            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));

        } else if (day == 1) {
            //it's monday don't need to do anything
            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 2) {
            temp.push(0);
            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 3) {
            for (let i = 0; i < 2; i++) {
                temp.push(0);
            }

            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 4) {
            for (let i = 0; i < 3; i++) {
                temp.push(0);
            }

            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 5) {
            for (let i = 0; i < 4; i++) {
                temp.push(0);
            }

            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 6) {
            for (let i = 0; i < 5; i++) {
                temp.push(0);
            }

            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        getMonthlyEvents(monthNo, d.getFullYear());
    }, []);

    const callHandler = async (item) => {
        try {
            // console.log("hi");
            // console.log("item.MOBILE_NUMBER",item.MOBILE_NUMBER);
            // console.log("item.MOBILE_NUMBER.length",item.MOBILE_NUMBER.length);

            Linking.canOpenURL(`tel:${item.MOBILE_NUMBER}`).then(supported => { 
                if (!supported) { 
                    //  handle the error 
                    toast(supported + "");
                    } 
                else { 
                    return Linking.openURL(`tel:${item.MOBILE_NUMBER}`); 
            } 
        }).catch(err => {
            toast(err + "");
        })

        } catch (error) {
            console.warn("callHandler",error);
        }

    }

    function openUrl(url){
        return Linking.openURL(url);
      }

     function openSmsUrl(item) {
        let body = `Happy Birthday ${item.NAME} \n Many Many Happy Returns of the Day 🥳🤩🎂🎉 &#128540`
        return openUrl(`sms:${item.MOBILE_NUMBER}${getSMSDivider()}body=${body}`);
      }

     function getSMSDivider(){
        return Platform.OS === "ios" ? "&" : "?";
      }

      const whatsUpHandler = (item) => {
    // Check for perfect 10 digit length
    // let mobNo = "9764194609";
    let mobNo = item.MOBILE_NUMBER.trim();
    console.log('mobNo',mobNo);
    console.log('mobNo',mobNo.length);
    if (mobNo.length != 10) {
        alert('Please insert correct WhatsApp number');
        return;
      }

      let whatsAppMsg = `Happy Birthday ${item.NAME} \n Many Many Happy Returns of the Day 🥳🤩🎂🎉 &#128540`;

          let url = `whatsapp://send?phone=91${mobNo}&text=${whatsAppMsg}`;
          console.log('url', url);
          Linking.openURL(url)
              .then((data) => {
                  console.log('WhatsApp Opened');
              })
              .catch(() => {
                  alert('Make sure Whatsapp installed on your device');
              });
      }

      const shareHandler = async (forWhich, title, location, fromTime, toTime) => {
        try {
            console.log('item in shareHandler');
            let loct = location ? `${location} at ${moment("2023-10-04 "+ fromTime).format('h:mm a')} ${toTime ? "to " + moment("2023-10-04 "+toTime).format('h:mm a') : ""}` : "";
            let shareImage = {
                title: title ? title : "", //string
                message: `Just quick reminder for ${forWhich}` + " " + loct,

              };
        console.log('message =>',shareImage);
              console.log('check 2');
              Share.open(shareImage)
                .then(res => {
                  if (res && res.success == true) {
                    toast('Shared Successfully');
                    // setSharePopUpModal({visible: false, data: null});
                  }
                })
                .catch(err => {
                  err && console.warn('FFFFFFFFFF', err);
                });
                console.log('check 3')
        } catch (err) {
            console.warn('shareHandler err',err);
        }
      }

    const getMonthlyEvents = async (mt, yr) => {
        try {
            setLoader(true);
            let body = {
                MONTH: mt,
                YEAR: yr,
                FEDERATION_ID: await storagemmkv.getNumber('homeFederationID')
            }
            let res = await apiCallPost('api/group/getMonthlyEvents', body);
            // console.log('res body',body);
            // console.log('res res',res);

            if (res.code == 200) {

                let dates = []
                res.AnniversaryData.forEach(element => {
                    dates.push(element.ANNIVERSARY_DATE);
                });
                res.BirthdayData.forEach(element => {
                    dates.push(element.DOB);
                });
                res.EventData.forEach(element => {
                    dates.push(element.DATE);
                });
                res.MeetingData.forEach(element => {
                    dates.push(element.DATE);
                });
                setCombinedDates(dates);
                setMonthAnniData(res.AnniversaryData);
                setMonthBirthDayData(res.BirthdayData);
                setMonthEventsData(res.EventData);
                setMonthMeetData(res.MeetingData);
            }
        } catch (error) {
            console.warn('getMonthlyEvents err', error);
        } finally {
            setLoader(false);
        }
    }

    console.log('mon',month);
    console.log('year',year);
    // console.log('monthAnniData',monthAnniData);
    // console.log('monthBirthDayData',monthBirthDayData);
    // console.log('monthBirthDayData',monthBirthDayData.length);

    console.log('monthMeetData',monthMeetData);

    const upDown = (monthNo, yr) => {
        let d = new Date();
        d.setDate(1);
        d.setMonth(monthNo - 1);
        d.setFullYear(yr ? yr : year);
        let day = d.getDay();
        // console.log('day in d',d);
        // console.log('day in monthNo',monthNo);
        // console.log('day in upDown',day);
        let temp = [];
        if (day == 0) {
            for (let i = 0; i < 6; i++) {
                temp.push(0);
            }
            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));

        } else if (day == 1) {
            //it's monday don't need to do anything
            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 2) {
            temp.push(0);
            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 3) {
            for (let i = 0; i < 2; i++) {
                temp.push(0);
            }

            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 4) {
            for (let i = 0; i < 3; i++) {
                temp.push(0);
            }

            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 5) {
            for (let i = 0; i < 4; i++) {
                temp.push(0);
            }

            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
        else if (day == 6) {
            for (let i = 0; i < 5; i++) {
                temp.push(0);
            }

            let numberOfDaysInMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
            let secondArrayPart = [];
            for (let i = 1; i <= numberOfDaysInMonth; i++) {
                secondArrayPart.push(i);
            }
            // let secondArrayPart = new Array(numberOfDaysInMonth).fill(1);

            setDataA(temp.concat(secondArrayPart));
        }
    }

    const backHandler = () => {
        navigation.goBack();
    }

    const test = () => {
        try {
            let d2 = new Date();
            console.log('d2', d2.getMonth());
            return;
            const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            // let date = new Date('2023-09-01');
            let date = new Date();
            date.setDate(1);
            date.setMonth(9);
            date.setFullYear(2023);

            // let date = new Date('01-09-2023');
            console.log('weekday', date.getDay());
            // console.log('Total Monthdays',date.getDate());
            console.log('Month Name', date.getMonth());
            console.log('Month Name', month[date.getMonth()]);
            console.log('Month ss', new Date(2023, 9, 0).getDate());
            // console.log("ffffff", new Date(2023, 8, 0).getDate());

            console.log('\n\n\n\n');

            // let d = new Date();
            // d.setDate(1);
            // d.setMonth(8);
            // d.setFullYear(2023);
            // console.log('d',d);
            // console.log('d',d);
        } catch (error) {
            console.warn('test', error);
        }



        // let date1 = new Date('01-01-2023');
        // console.log('weekday January 1=>',date1.getDay());

        // let date2 = new Date('01-02-2023');
        // console.log('weekday February 2=>',date2.getDay());

        // let date3 = new Date('01-03-2023');
        // console.log('weekday March 3=>',date3.getDay());

        // let date4 = new Date('01-04-2023');
        // console.log('weekday April 4=>',date4.getDay());

        // let date5 = new Date('01-05-2023');
        // console.log('weekday May 5=>',date5.getDay());

    }

    return (
        <View style={{ flex: 1 }}>
            <SimpleHeader label='Calendar' backHandler={backHandler} />
            <StatusBar
      backgroundColor={NEW_PRIMARY_COLOR}
      />

            {/* <Button title="Test" onPress={test} /> */}

            <FullScreenLoader2 isVisible={loader} />

            <ScrollView style={{ flex: 1, backgroundColor: '#fff' }}  >


                <View style={{ flex: 1, paddingHorizontal: 20, paddingBottom: 20, backgroundColor: '#fff' }}>
                    {/* Data Picker Section */}
                    <View style={{ flexDirection: 'row', paddingVertical: 10 }}>
                        {/* left icon */}
                        <View style={{ flex: 1, flexDirection: 'row', marginRight: 5 }}>
                            <TouchableOpacity
                                onPress={() => {
                                    setMonth(prevMonth => {
                                        if (prevMonth <= 1) {
                                            return 1;
                                        }
                                        upDown(prevMonth - 1);
                                        getMonthlyEvents(prevMonth - 1, year);
                                        return prevMonth - 1;
                                    })
                                }}
                                style={{ height: 30, width: 30, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, borderRadius: 8 }}>
                                <Ionicons name='chevron-back' size={24} color={NEW_PRIMARY_COLOR} />
                            </TouchableOpacity>
                            {/* month dropdown */}
                            <View style={{ borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, height: 30, borderRadius: 8, flex: 1, marginLeft: 10 }}>
                                <Dropdown
                                    style={[styles.dropdown,
                                        //  isFocus && { borderColor: 'blue' }
                                    ]}
                                    placeholderStyle={styles.placeholderStyle}
                                    selectedTextStyle={styles.selectedTextStyle}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    iconStyle={styles.iconStyle}
                                    data={MONTH_DATA}
                                    maxHeight={300}
                                    labelField="label"
                                    itemTextStyle={{ color: NEW_TEXT_COLOR, fontFamily: 'Poppins-SemiBold', fontSize: 12 }}
                                    valueField="value"
                                    placeholder={'Select Month'}
                                    searchPlaceholder="Search..."
                                    value={month}
                                    onChange={item => {
                                        setMonth(item.value);
                                        upDown(item.value);
                                        getMonthlyEvents(item.value, year);
                                    }}
                                />
                            </View>

                        </View>


                        <View style={{ flex: 1, flexDirection: 'row', marginLeft: 5 }}>
                            {/* year dropdown */}
                            <View style={{ borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, height: 30, borderRadius: 8, flex: 1, marginRight: 10 }}>
                                <Dropdown
                                    style={[styles.dropdown,
                                        // isFocus && { borderColor: 'blue' }
                                    ]}
                                    placeholderStyle={styles.placeholderStyle}
                                    selectedTextStyle={styles.selectedTextStyle}
                                    inputSearchStyle={styles.inputSearchStyle}
                                    iconStyle={styles.iconStyle}
                                    data={data}
                                    maxHeight={300}
                                    labelField="label"
                                    itemTextStyle={{ color: NEW_TEXT_COLOR, fontFamily: 'Poppins-SemiBold', fontSize: 12 }}
                                    valueField="value"
                                    placeholder={'Select Year'}
                                    searchPlaceholder="Search..."
                                    value={year}
                                    onChange={item => {
                                        setYear(item.value);
                                        upDown(month, item.value);
                                        getMonthlyEvents(month, item.value);
                                    }}
                                />
                            </View>
                            {/* right icon */}
                            <TouchableOpacity
                                onPress={() => {
                                    setMonth(prevMonth => {
                                        if (prevMonth >= 12) {
                                            return 12;
                                        }
                                        upDown(prevMonth + 1);
                                        getMonthlyEvents(prevMonth + 1, year);
                                        return prevMonth + 1;
                                    })
                                }}
                                style={{ height: 30, width: 30, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, borderRadius: 8 }}>
                                <Ionicons name='chevron-forward' size={24} color={NEW_PRIMARY_COLOR} />
                            </TouchableOpacity>
                        </View>
                    </View>


                    <View style={{ borderWidth: 1, borderColor: NEW_PRIMARY_COLOR, padding: 11, borderRadius: 8, overflow: 'hidden' }}>

                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: '100%' }}>
                            {WEEK_DAYS.map((item, index) => {
                                return (
                                    <View style={{ width: '14.28%', alignItems: 'center', }} key={`weekday_key_${index}`} >
                                        <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, letterSpacing: 0.5 }}>{item}</Text>
                                    </View>
                                )
                            })}
                        </View>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: '100%' }}>
                            { dataA.length >= 1 ? dataA.map((item, index) => {
                                // if(item == 0) return null;
                                let isFount = combinedDates.find(element => element == item)
                                return (
                                    <View style={{ width: '14.28%', alignItems: 'center', padding: 12 }} key={`monthday_key_${index}`} >
                                        { item == 0 ? null :
                                            <View style={{
                                                height: 24, width: 24, borderRadius: 12,
                                                backgroundColor: isFount ? NEW_PRIMARY_COLOR : '#fff',
                                                elevation: 4, justifyContent: 'center', alignItems: 'center'
                                            }}>
                                                <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 10, color: isFount ? "#fff" : NEW_TEXT_COLOR }}>{item == 0 ? null : item}</Text>
                                            </View>
                                        }
                                    </View>
                                )
                            }) : null}
                        </View>

                    </View>

                </View>


                {/* Anniversary Cards */}
                <View style={{ paddingHorizontal: 20, backgroundColor: '#fff' }}>
                    {monthAnniData.length >= 1 ? monthAnniData.map((item, index) => {
                        return (
                            <AnniCard key={`FedCal_Anni${index}`} item={item}  whatsUpHandler={whatsUpHandler}  openSmsUrl={openSmsUrl}  callHandler={callHandler} />
                        )
                    }) : null}


                    {monthBirthDayData.length >= 1 ? monthBirthDayData.map((item, index) => {
                        return (
                            <BirthCard key={`FedCal_Birth${index}`} item={item} whatsUpHandler={whatsUpHandler}  openSmsUrl={openSmsUrl}  callHandler={callHandler}  />
                        )
                    }) : null}

                    {monthEventData.length >= 1 ? monthEventData.map((item, index) => {
                        return (
                            <EventCard key={`FedCal_Event${index}`} item={item} month={month} shareHandler={shareHandler}  />
                        )
                    }) : null}

                    {monthMeetData.length >= 1 ? monthMeetData.map((item, index) => {
                        return (
                            <MeetCard key={`FedCal_Meet${index}`} item={item} month={month}  shareHandler={shareHandler} />
                        )
                    }) : null}


                </View>


            </ScrollView>
        </View>
    )
}

export default FederationCalendar

const styles = StyleSheet.create({
    AnniCardStyle: {
        width: respWidth,
        height: getCardWidthHeight2(),
        // width: Math.round(resp.width),
        // height: Math.round(resp.height),
        // width: Math.round(windowWidth * 0.9),
        // height: Math.round(windowHeight * 0.22),
        alignSelf: 'center',
        marginBottom: 10,
        borderRadius: 8,
        overflow: 'hidden'
    },
    EventMeetStyle: {
        width: respWidth,
        height: getCardWidthHeight2(),
        // width: Math.round(windowWidth * 0.9),
        // height: Math.round(windowHeight * 0.22),
        alignSelf: 'center',
        marginBottom: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        overflow: 'hidden'
    },
    container: {
        backgroundColor: 'white',
        padding: 16,
    },
    dropdown: {
        //   height: 50,
        flex: 1,
        //   borderColor: 'gray',
        //   borderWidth: 0.5,
        borderRadius: 8,
        paddingHorizontal: 8,
        color: NEW_TEXT_COLOR
    },
    icon: {
        marginRight: 5,
    },
    label: {
        position: 'absolute',
        backgroundColor: 'white',
        left: 22,
        top: 8,
        zIndex: 999,
        paddingHorizontal: 8,
        fontSize: 14,
        color: NEW_TEXT_DARK_COLOR
    },
    placeholderStyle: {
        fontSize: 12,
        color: NEW_TEXT_SECONDARY_COLOR
    },
    selectedTextStyle: {
        fontSize: 12,
        fontFamily: "Poppins-SemiBold",
        color: NEW_TEXT_DARK_COLOR
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 16,
    },
});