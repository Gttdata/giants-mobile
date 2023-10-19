import { StyleSheet, Text, View, Dimensions, FlatList, Image, ImageBackground, Linking, PixelRatio } from 'react-native'
import React, { useState , useEffect} from 'react'
import { apiCallPost } from '../../services/Services'
import SimpleHeader from '../../components/new_components/SimpleHeader'
import { NEW_PRIMARY_COLOR, NEW_TEXT_BLUE_COLOR, NEW_TEXT_COLOR, NEW_TEXT_DARK_COLOR } from '../../color/Color'
import WhatsupIcon from '../../assets/new_svg/WhatsupIcon.svg';
import CallIcon from '../../assets/new_svg/CallIcon.svg';
import MessageIcon from '../../assets/new_svg/MessageIcon.svg';
import { BASE_URL, storagemmkv } from '../../constants/Constants'
import moment from 'moment'
import { TouchableOpacity } from 'react-native'
import { toast } from '../../global/GlobalFunctions'
import { Platform } from 'react-native'
import Share from 'react-native-share';
import { Button } from 'react-native'
import Feather from 'react-native-vector-icons/Feather';

const windowHeight = Dimensions.get('screen').height;
const windowWidth = Dimensions.get('screen').width;

const CardView = ({item, index }) => 
<View style={{  backgroundColor: '#fff',  padding: 14}}>
<View 
// style={{ justifyContent: 'center', alignItems: 'center', padding: 14, borderRadius: 8}}
>
<ImageBackground
    source={item.TYPE == "A" ? require("../../assets/new_images/HaapyAnniversary.png") : require("../../assets/new_images/HappyBirthdayCardBackgrouImage.png")}
    style={{
        // width: '95%',
        width: Math.round(windowWidth * 0.9),
        height: Math.round(windowHeight * 0.20),
        // width: '100%',
        // height: 174,
        // width: 350,
        // height: 174,
        // alignSelf: 'center',
        // marginRight: 10,
        // marginBottom: 10,
        // paddingRight: 10,
        borderRadius: 8,
        overflow: 'hidden',
        marginBottom: 10, elevation: 7, backgroundColor: '#fff',
    }}
    resizeMode='cover'
>
    <View style={{ flexDirection: 'row', padding: 50, marginLeft: -40 }}>
        <Image
            source={require('../../assets/Avataar.jpg')}
            style={{ height: 60, width: 60, borderRadius: 30 }} />

        <View style={{ marginLeft: 10 }}>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{item.NAME ? item.NAME : ""}</Text>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 10 }}>{item.FEDERATION_NAME ? item.FEDERATION_NAME : ""}</Text>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{item.UNIT_NAME ? item.UNIT_NAME : ""}</Text>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{item.GROUP_NAME ? item.GROUP_NAME : ""}</Text>

            <View style={{ marginTop: 12, marginBottom: 10, marginLeft: 40, flexDirection: 'row' }}>
                <View style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                    <WhatsupIcon />
                </View>
                <View style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                    <CallIcon />
                </View>
                <View style={{ paddingRight: 10, height: 40, width: 40, justifyContent: 'center', alignItems: 'center' }}>
                    <MessageIcon />
                </View>
            </View>

        </View>


    </View>

</ImageBackground>
</View>
</View>

const AnniCard = ({ item, index, openSmsUrl, whatsUpHandler, callHandler }) =>   <ImageBackground
source={require("../../assets/new_images/HaapyAnniversary.png")}
style={{
    width: Math.round(windowWidth * 0.9),
    height: Math.round(windowHeight * 0.22),
    alignSelf: 'center',
    alignSelf: 'center',
    marginBottom: 10,
    borderRadius: 8,
    overflow: 'hidden'
}}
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
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{item.UNIT_NAME ? item.UNIT_NAME : ""}</Text>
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

const BirthCard = ({item, openSmsUrl, whatsUpHandler, callHandler }) => {

    console.log('BirthDay Card', item);



    return (
        <ImageBackground
    source={require("../../assets/new_images/HappyBirthdayCardBackgrouImage.png")}
    style={{
        width: Math.round(windowWidth * 0.9),
        height: Math.round(windowHeight * 0.22),
        alignSelf: 'center',
        marginBottom: 10,
        borderRadius: 8,
        overflow: 'hidden',
    }}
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

const EventCard = ({ item, index, shareHandler }) => <ImageBackground
    source={require("../../assets/new_images/UpcomingEvent2.png")}
    style={{
        width: Math.round(windowWidth * 0.9),
        height: Math.round(windowHeight * 0.22),
        alignSelf: 'center',
        marginBottom: 10,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        overflow: 'hidden'
    }}
>


    <TouchableOpacity
        onPress={() => { shareHandler("GWF Event", item.EVENT_NAME, item.VENUE, item.FROM_TIME, item.TO_TIME,) }}
        style={{position: 'absolute', top: 20, left: 20,  height: 30, width: 30 , backgroundColor: NEW_TEXT_BLUE_COLOR, borderRadius: 15, justifyContent: 'center', alignItems: 'center'}}
        >
             <Feather name='share-2' color="#fff" size={16} />
    </TouchableOpacity>

    <View style={{ flexDirection: 'row', height: 80, width: 284, backgroundColor: '#FFFFFF90', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 8 }}>
        <View style={{ flex: 1 }}>
            <View style={{ height: 60, width: 60, borderRadius: 30, overflow: 'hidden', marginLeft: 12 }}>
                <View style={{ flex: 1.4, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
                    <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 12, color: NEW_TEXT_COLOR, textAlignVertical: 'center' }}>{moment(item.DATE).format('DD')}</Text>
                </View>
                <View style={{ flex: 1, backgroundColor: NEW_TEXT_BLUE_COLOR, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 10, color: '#fff' }}>{moment(item.DATE).format('MMM')}</Text>
                </View>
            </View>
        </View>

        <View style={{ marginLeft: 12, flex: 3, }}>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{item.EVENT_NAME ? item.EVENT_NAME : ""}</Text>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 10 }}>{item.VENUE ? item.VENUE : ""}</Text>
            {/* <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>6.00 PM to 7.00 PM</Text> */}
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{moment("2023-09-20"+ " " + item.FROM_TIME).format("h:mm a")} to {moment("2023-09-20"+ " " + item.TO_TIME).format("h:mm a")}</Text>


        </View>


    </View>

</ImageBackground>

const MeetCard = ({ item, index,  shareHandler }) => {
    return(<ImageBackground
        source={require("../../assets/new_images/UpcomingMeet2.png")}
        style={{
            width: Math.round(windowWidth * 0.9),
            height: Math.round(windowHeight * 0.22),
            alignSelf: 'center',
            marginBottom: 10,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 8,
            overflow: 'hidden'
        }}
    >

<TouchableOpacity
        onPress={() => { shareHandler("GWF Meeting", item.MEETING_SUB, item.VENUE, item.FROM_TIME, item.TO_TIME,) }}
        style={{position: 'absolute', top: 20, left: 20,  height: 30, width: 30 , backgroundColor: NEW_PRIMARY_COLOR, borderRadius: 15, justifyContent: 'center', alignItems: 'center'}}
        >
            <Feather name='share-2' color="#fff" size={16} />
       
    </TouchableOpacity>


        <TouchableOpacity 
onPress={() => {shareHandler("GWF Meeting", item.MEETING_SUB, item.VENUE, item.FROM_TIME, item.TO_TIME, )}}></TouchableOpacity>
    <View style={{ flexDirection: 'row', height: 80, width: 284, backgroundColor: '#FFFFFF90', borderRadius: 8, justifyContent:'center', alignItems: 'center', marginTop: 8 }}>
        <View style={{flex: 1}}>
        <View style={{ height: 60, width: 60, borderRadius: 30, overflow: 'hidden', marginLeft: 12   }}>
            <View style={{ flex: 1.4, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' }}>
                <Text style={{ fontFamily: 'Poppins-SemiBold', fontSize: 12, color: NEW_TEXT_COLOR, textAlignVertical:'center' }}>{moment(item.DATE).format('DD')}</Text>
            </View>
            <View style={{ flex: 1, backgroundColor: NEW_PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center' }}>
                <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 10, color: '#fff' }}>{moment(item.DATE).format('MMM')}</Text>
            </View>
        </View>
        </View>

        <View style={{ marginLeft: 12, flex: 3, }}>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{item?.MEETING_SUB ? item?.MEETING_SUB : ""}</Text>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 10 }}>{item?.VENUE ? item?.VENUE : ""}</Text>
            <Text style={{ color: NEW_TEXT_DARK_COLOR, fontFamily: "Poppins-Regular", fontSize: 9 }}>{moment("2023-09-20"+ " "+item?.FROM_TIME).format("h:mm a")} to {moment("2023-09-20"+ " "+item?.TO_TIME).format("h:mm a")}</Text>


        </View>


    </View>

</ImageBackground>)}



const AllBirthday = ({navigation}) => {

    const [data, setData] = useState([]);

    useEffect(() => {getBirth()},[]);

    const getBirth= async () => {
        try {

            let res = await apiCallPost('api/employee/getTodaysBirthdayAnniversary');
            
            console.log('birth day res',res);
            if(res.code == 200){
                // setData(res.data);


                let userID = storagemmkv.getNumber('userID');
            // body={
            //     MEMBER_ID: 92
            // }
            body={
                MEMBER_ID: userID ? userID : 0
            }
            let res2 = await apiCallPost('api/group/getUpcomingMeeting', body);
            
            // console.log('up meet day body',body);
            console.log('up meet day res',res2);

            let arr = [];
            if(res2.code == 200 && res2.eventData.length >= 1){
                arr = arr.concat(res2.eventData);
            }

            if(res2.code == 200 && res2.meetingData.length >= 1){
                arr = arr.concat(res2.meetingData);
            }

            setData([...res.data, ...arr]);

            }
        } catch (err) {
            console.warn('getBirth err',err);
        }
    }

    const backHandler = ()=> {
        navigation.goBack();
    }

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
    
  return (
    <View style={{flex: 1,}}>
        <SimpleHeader label="Birthdays, Anniversarys And More" backHandler={backHandler} />


        <FlatList
        data={data}
        contentContainerStyle={{paddingTop: 26}}
        style={{backgroundColor: '#fff'}}
        renderItem={({item, index}) => {
            if(item?.TYPE && item.TYPE == "B"){
                return <BirthCard item={item} whatsUpHandler={whatsUpHandler}  openSmsUrl={openSmsUrl}  callHandler={callHandler} />
            }else if(item?.TYPE && item.TYPE == "A"){
                return <AnniCard item={item} openSmsUrl={openSmsUrl}  whatsUpHandler={whatsUpHandler} callHandler={callHandler} />
            }


            else if (item.EVENT_NAME && item.EVENT_NAME.trim() != "") {
                console.log('in event',item);
                return <EventCard item={item} index={index} shareHandler={shareHandler} />
            } else if(item.MEETING_NUMBER && item.MEETING_NUMBER.trim() != "") {
                console.log('in meet',item);
                return <MeetCard item={item} index={index} navigation={navigation}  shareHandler={shareHandler}/>
            }
        }}
        />
    </View>
  )
}

export default AllBirthday

const styles = StyleSheet.create({})