import {LogBox, StyleSheet, useColorScheme, Platform, UIManager } from 'react-native';
import React, {useEffect, useState} from 'react';
import { DefaultTheme, Provider as PaperProvider } from 'react-native-paper';
import {Login} from './src/screens/login';
import {useDispatch, useSelector} from 'react-redux';
import MainTabs from './src/navigation_stacks/MainTabs';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login } from './src/redux/features/loginStateSlice';
import { NavigationContainer,  } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Splash from './Splash';
import { setDrawerDetails, setToken } from './src/redux/features/userDataSlice';
import FedCouncilList from './src/screens/circulars/federation_council_list/FedCouncilList';
import AddMemberInCouncil from './src/screens/circulars/federation_council_list/AddMemberInCouncil';
import Project from './src/screens/projects/project/Project';
import UserUpdate from './src/components/UserUpdate';
import ChangePassword from './src/screens/change_password/ChangePassword';
import UnitBOD from './src/screens/community/Units/unit_bod/UnitBOD';
import AddMemberInUnitBOD from './src/screens/community/Units/unit_bod/AddMemberInUnitBOD';
import GroupBOD from './src/screens/community/groups/group_bod/GroupBOD';
import AddMemberInGroupBOD from './src/screens/community/groups/group_bod/AddMemberInGroupBOD';
import messaging from '@react-native-firebase/messaging';
import { NotificationServices } from './src/utils/PushNotifications';
import AnimationScreen from './AnimationScreen';
import CreateMeet from './src/screens/meetings/CreateMeet';
import EditMeet from './src/screens/meetings/EditMeet';
import UploadDetailsEvent from './src/screens/events/UploadDetailsEvent';
import { EditEvent } from './src/screens/events';
import { EditCircular } from './src/screens/circulars';
import { Federation } from './src/screens/community/Federation';
import { EditUnit, Units } from './src/screens/community/Units';
import { CreateGroup, EditGroup, Groups } from './src/screens/community/groups';
import { CreateMember, EditMember, Members } from './src/screens/community/members';
import notifee, { EventType, AndroidStyle } from '@notifee/react-native';
import UserManuals from './src/screens/manuals/UserManuals';
import { checkUpdate, imageNotification, textNotification } from './src/global/GlobalFunctions';
import Notifications from './src/screens/notifications/Notifications';
import { EventRegister } from 'react-native-event-listeners'
import { PermissionsAndroid } from 'react-native';
import NavigationService from './src/utils/NavigationService';
import UploadMinutes from './src/screens/meetings/UploadMinutes';
import Theme from './src/screens/theme/Theme';
import { setBackgroundColor } from './src/redux/features/theme/theme';
import { storagemmkv } from '.';
import { apiCallPost, apiCallPostCustom, apiCallPut } from './src/services/Services';
import MeetingDetails from './src/screens/meetings/MeetingDetails';
// setToken
const Stack = createNativeStackNavigator();

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const config = {
  animation: 'spring',
  config: {
    stiffness: 1000,
    damping: 500,
    mass: 3,
    overshootClamping: true,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },
};

const themeBlue = {
  ...DefaultTheme,
  // Specify custom property
  myOwnProperty: true,
  // Specify custom property in nested object
  colors: {
    myOwnColor: '#1a1aff',
  }
};

const themeDefault = {
  ...DefaultTheme,
  // Specify custom property
  myOwnProperty: true,
  // Specify custom property in nested object
  colors: {
    myOwnColor: '#fff0f5',
  }
};

const themeDark = {
  ...DefaultTheme,
  // Specify custom property
  myOwnProperty: true,
  // Specify custom property in nested object
  colors: {
    myOwnColor: '#2bf060',
  }
};

const themeGray = {
  ...DefaultTheme,
  // Specify custom property
  myOwnProperty: true,
  // Specify custom property in nested object
  colors: {
    myOwnColor: '#5c5c8a',
  }
};
const themePurple = {
  ...DefaultTheme,
  // Specify custom property
  myOwnProperty: true,
  // Specify custom property in nested object
  colors: {
    myOwnColor: 'rgb(153, 99, 0,0.2)',
  }
};
// const themeGreen = {
//   ...DefaultTheme,
//   // Specify custom property
//   myOwnProperty: true,
//   // Specify custom property in nested object
//   colors: {
//     myOwnColor: '#00ff00',
//   }
// };

const App = () => {
  const state = useSelector(state => state.login.currentStatus);

  const state1 = useSelector(state => state.user.token);
  const scheme = useColorScheme();

  const stateTh =   useSelector(state => state.themer);
  console.log('themer state stateTh',stateTh);

  

  const [authIsLoading, setAuthIsLoading] = useState(true);

  const dispatch = useDispatch();
  // const [loader, setLoader] = useState(true);
  const [splachLoader, setSplashLoader] = useState(true);

  const themeGreen = {
    ...DefaultTheme,
    // Specify custom property
    myOwnProperty: true,
    // Specify custom property in nested object
    colors: {
      myOwnColor: (stateTh && stateTh.backgroundColor ? stateTh.backgroundColor : '#fff0f5' ),
    }
  };

  LogBox.ignoreAllLogs();

  useEffect(() => {

    try {
      let themeColor = storagemmkv.getString('themeColor');
      if(themeColor != undefined && themeColor != null && themeColor != 'white'){
        dispatch(setBackgroundColor(themeColor));
      }
    } catch (error) {
      console.error('app.js themeColor error', error);
    }


  //   const listener = EventRegister.addEventListener('myCustomEvent', (data) => {
  //     console.log('lister',data);
  //     navigation.navigate('Notifications');
  //     // this.setState({
  //     //     data,
  //     // })
  // })

  // if(Platform.OS == 'android'){
  //   PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS).then((res) => {
  //     console.log('res++++',res);
  //     if(!!res && res == 'granted'){
  //       // requestUserPermissions();
  //       console.log('granted ?',res);
  //     }
  //   }).catch((e) => {
  //     console.error('permissions error',e);
  //   })
  // }
    

    const unsubscribeNotifeeForegroundListener = notifee.onForegroundEvent(({ type, detail }) => {
      console.log("notifee.onForegroundEvent",detail);
      console.log("notifee.onForegroundEvent type",type);
      switch (type) {
        case EventType.DISMISSED:
          console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          console.log('User pressed notification', detail.notification);
          break;
      }
    });

    
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      // Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
      console.log('\n\nforground notifications',remoteMessage);

      // await AsyncStorage.setItem('isForeground', 'yes'); 

      // let previousCount = await AsyncStorage.getItem('unreadNotiCount', e => {
      //   console.log(' getItem unreadNotiCount callback', e);
      // });
      // let num = 0;
      // if (previousCount) {
      //   num = parseInt(previousCount);
      //   num = num + 1;
      // } else {
      //   console.log('previousCount', previousCount);
      // }
  
      // await AsyncStorage.setItem('unreadNotiCount', num + '', e => {
      //   console.log('setItem in index.js unreadNotiCount callback', e);
      // });
  
      // await AsyncStorage.setItem('fromNoti', 'yes');
  
      // console.log('badge count',num);
      // EventRegister.emit('myCustomEventM5', num);
  

      if(remoteMessage.data.data2 == "T"){
        await textNotification(remoteMessage);
      }else if(remoteMessage.data.data2 == "I"){
        await imageNotification(remoteMessage);
      }

    });
    NotificationServices();





    setTimeout(() => {

      (async() => {
        if(await getData1('support_key')){
          console.log("support key already exits");
        }else {
          getSupportKeyCall();
        }
      })();


      
      // getSupportKeyCall(); 

      async function x() {
        const getData = async () => {
          try {
            const value = await AsyncStorage.getItem('isLoggedIn');
            if (value !== null) {
              // value previously stored
              return value;
            }
          } catch (e) {
            // error reading value
            console.log('error while getting isLoggedIn', e);
          }
        };
  
        let a = await getData();
  
        const getData1 = async key => {
          try {
            const value = await AsyncStorage.getItem(key);
            if (value !== null) {
              // value previously stored
              return value;
            }
          } catch (e) {
            // error reading value
            console.log('error while getting isLoggedIn', e);
          }
        };

        global.deviceId = storagemmkv.getString('deviceId');
        global.designation = await getData1('designation');
        global.userImgUrl = await getData1('userImgUrl');
        let temp = await getData1('userID');
        global.userID = parseInt(temp);
        global.token = await getData1('token');
        console.log('tokennnnnnnn',global.token);
        console.log('tokennnnnnnn',global.token);
        global.userPassword = await getData1('userPassword');
        global.support_key = await getData1('support_key');
        let homeID = await getData1('homeGroupID');
        global.homeGroupID = parseInt(homeID);

        let unitID = await getData1('homeUnitID');
        global.homeUnitID = parseInt(unitID);

        let fedID = await getData1('homeFederationID');
        global.homeFederationID = parseInt(fedID);
        // global.roleName = await getData1('roleName');
        global.memberRole = await getData1('MEMBER_ROLE');
        if(await getData1('drawerDetails')){
          let data = await getData1('drawerDetails');
          console.log('\n\ndata drawerdetails',data)
          dispatch(setDrawerDetails(data))
        }
        console.log('\n\n\n\na', a);
  
        if (a == 'YES') {
          console.log('yepppppppppppppppppp',a);
          console.log('yepppppppppppppppppp',a);
          console.log('yepppppppppppppppppp',a);
          console.log('yepppppppppppppppppp',a);
          console.log('yepppppppppppppppppp',a);
          dispatch(login());
          dispatch(setToken(global.token));
        }
    

        try {
                  // Do here the app version check call
        let version = DeviceInfo.getVersion();
        // if(global.token == undefined){
        //   setAuthIsLoading(false);
        //   return;
        // }
        let verRes = await apiCallPostCustom('api/globalSettings/getVersion', {
          VERSION: version
        }, global.token, );
        console.log('\n\n\n\nVersion Check Call',verRes);
        console.log('Version Check Call',verRes);
        if(verRes.code == 200){
          checkUpdate(verRes, version, goAhead);
        }else{
          setAuthIsLoading(false);

        }
        } catch (error) {
          console.error('version error',error);
        }


        // checkUpdate(verRes, version, goAhead);
        // checkUpdate(verRes, "1.1.8", goAhead);
        // checkUpdate(res, version, goAhead)
        // setAuthIsLoading(false);
  
      }
  
      x();
  

    },2000);

   
    // setLoader(false);
    return () => {
      // EventRegister.removeEventListener(listener);
      unsubscribe();
      unsubscribeNotifeeForegroundListener();
    };

  }, []);

  const goAhead = () => {
    setAuthIsLoading(false);
  }

  const getSupportKeyCall = async () => {
    await DeviceInfo.getUniqueId().then(uniqueId => {
      global.deviceId = uniqueId;
    });
    global.headers = {
      deviceId: global.deviceId,
      apikey: 'SLQphsR7FlH8K3jRFnv23Mayp8jlnp9R',
      applicationkey: 'EdodCfyQwy11XCDd',
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };

    console.log('headers:', global.headers);

    try {
      await fetch('https://gm.tecpool.in:8078/device/init', {
        method: 'POST',
        headers: global.headers,
      })
        .then(response => response.json())
        .then(json => {
          console.log('json of device init', json);
          global.support_key = json.data[0].supportkey;
          storeData1('support_key', json.data[0].supportkey);

          // SplashScreen.hide();
        })
        .catch(error => {
          console.error('error while getting support key', error);
        });
    } catch (error) {
      console.log('error in useeffect of app.js', error);
    }
  };

  const getData1 = async key => {
    try {
      const value = await AsyncStorage.getItem(key);
      if (value !== null) {
        // value previously stored
        return value;
      }
    } catch (e) {
      // error reading value
      console.log('error while getting isLoggedIn', e);
    }
  };

  const storeData1 = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (e) {
      // saving error
      console.error('storeData1 method error', e);
    }
  };

  // return(
  //   <View style={{flex:1}}> <Text>GIANTS</Text></View>
  // )

  if (authIsLoading) {
    // We haven't finished checking for the token yet
    return <Splash />;
  }

  return (
    // <PaperProvider theme={ stateTh.backgroundColor == 'gray' ? themeGray: stateTh.backgroundColor == 'green' ? themeGreen : stateTh.backgroundColor == 'purple' ? themePurple : stateTh.backgroundColor == 'blue' ? themeBlue : themeDefault}>
    <PaperProvider theme={ stateTh.backgroundColor.includes('#') ? themeGreen : themeDefault}>
    <NavigationContainer ref={(ref) => NavigationService.setTopLevelNavigator(ref)}>
    <Stack.Navigator screenOptions={{headerShown: false,}}>
      {state1 == null ? (
        // No token found, user isn't signed in
        <Stack.Screen
          name="Login"
          component={Login}
          options={{
            title: 'Sign in',
            // When logging out, a pop animation feels intuitive
            // You can remove this if you want the default 'push' animation
            animationTypeForReplace: state.isSignout ? 'pop' : 'push',
          }}
        />
      ) : (
        // User is signed in 
        <>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="FedCouncilList" component={FedCouncilList} />
        <Stack.Screen name="AddMemberInCouncil" component={AddMemberInCouncil} />
        <Stack.Screen name="Project" component={Project} />
        <Stack.Screen name="UserUpdate" component={UserUpdate} />
        <Stack.Screen name="ChangePassword" component={ChangePassword} options={{presentation: 'modal'}} />
        <Stack.Screen name="UnitBOD" component={UnitBOD} />
        <Stack.Screen name="AddMemberInUnitBOD" component={AddMemberInUnitBOD} />
        <Stack.Screen name="GroupBOD" component={GroupBOD} />
        <Stack.Screen name="AddMemberInGroupBOD" component={AddMemberInGroupBOD} />
        <Stack.Screen name="CreateMeet_Stack" component={CreateMeet} />
        <Stack.Screen name="EditMeet_Stack" component={EditMeet} />
        <Stack.Screen name="UploadMinutes" component={UploadMinutes} />
        <Stack.Screen name="AnimationScreen" component={AnimationScreen} />
        {/* <Stack.Screen name="CreateEvent_Stack" component={CreateEvent} /> */}
        <Stack.Screen name="EditEvent_Stack" component={EditEvent} />
        <Stack.Screen name="UploadDetailsEvent_Stack" component={UploadDetailsEvent} />
        {/* <Stack.Screen name="CreateCircular_Stack" component={CreateCircular} /> */}
        <Stack.Screen name="EditCircular_Stack" component={EditCircular} />

        <Stack.Screen name="Community_Federation" component={Federation} 
        options={{          
          // transitionSpec: {
          //   open: config,
          //   close: config,
          // },
          //headerShown: false,
          // presentation: 'modal',
          // animationTypeForReplace: 'push',
          // animation:'slide_from_right' ,
          // presentation: 'transparentModal'
          // animationDuration:1000
          }} />
      <Stack.Screen name="Community_Units" component={Units} />
      <Stack.Screen name="Community_Edit_Units" component={EditUnit} />

      <Stack.Screen name="Community_Groups" component={Groups} />
      <Stack.Screen name="Community_Create_Groups" component={CreateGroup} />
      <Stack.Screen name="Community_Edit_Groups" component={EditGroup} />
      {/* <Stack.Screen name="Community_BOD_Groups" component={BODGroup} /> */}

      <Stack.Screen name="CommunityMember" component={Members} />
      <Stack.Screen name="CommunityCreateMember" component={CreateMember} />
      <Stack.Screen name="CommunityEditMember" component={EditMember} /> 
      <Stack.Screen name="UserManuals" component={UserManuals} /> 
      <Stack.Screen name="Notifications" component={Notifications} /> 
      <Stack.Screen name="Theme" component={Theme} /> 
      {/* <Stack.Screen name="MeetingDetails" component={MeetingDetails} 
        options={{          
          // transitionSpec: {
          //   open: config,
          //   close: config,
          // },
          //headerShown: false,
          // presentation: 'modal',
          // animationTypeForReplace: 'push',
          animation:'slide_from_bottom' ,
          presentation: 'transparentModal'
          // animationDuration:1000
          }} /> */}
      {/* <Stack.Screen name="CommunityCreateMember" component={CreateMember}  /> */}

        </>
      )}
    </Stack.Navigator>
    </NavigationContainer>
    </PaperProvider>
  );


  // return(
  //   <NavigationContainer>
  //   <Stack.Navigator screenOptions={{headerShown: false,}} >
  //     <Stack.Screen name="Splash" component={Splash} />
  //     <Stack.Screen name="MainTabs" component={MainTabs} />
  //     <Stack.Screen name="Login" component={Login} />
  //   </Stack.Navigator>
  // </NavigationContainer>  
  // )


    // if (splachLoader) {
    //   return (
    //     <View style={{flex: 1}}>
    //       {/* <Text>App</Text> */}
    //       {/* <Login /> */}
    //       <Text>Default Splash</Text>
    //     </View>
    //   );
    // } else {
    //   return   state ? <MainTabs /> : <Login/>
    // }
  
};

export default App;

const styles = StyleSheet.create({});
