import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  getFocusedRouteNameFromRoute,
  NavigationContainer,
} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
// import {Posts} from '../screens/posts';
// import {Meetings} from '../screens/meetings';
import LinearGradient from 'react-native-linear-gradient';
import PostSVG from '../assets/svg/Post';
import MeetingsSVG from '../assets/svg/Meetings.svg';
import EventsSVG from '../assets/svg/Events.svg';
import CircularsSVG from '../assets/svg/Circulars.svg';
import CommunitySVG from '../assets/svg/Community.svg';
// import {Events} from '../screens/events';
// import {Circulars} from '../screens/circulars';
// import {Community} from '../screens/community';
import PostStack from './PostStack';
import HelloJS from './HelloJS';
import MeetingStack from './MeetingStack';
import EventStack from './EventStack';
import CircularStack from './CircularStack';
import CommunityStack from './CommunityStack';
import { Posts } from '../screens/posts';
import { Dashboard } from '../screens/dashboard';
import AntDesign from 'react-native-vector-icons/AntDesign';
// import NewHashTags from '../components/NewHashTags';

const Tab = createBottomTabNavigator();
const MainTabs = () => {
  return (
    // <NavigationContainer>
      <Tab.Navigator
      // initialRouteName={ global.memberRole != 'Member' ? 'Dashboard' : 'Posts'}
      initialRouteName='Posts'
        screenOptions={{
          headerShown: false,
          // tabBarfontSize:2,
          tabBarHideOnKeyboard: true,
          tabBarActiveTintColor: 'red',
          tabBarInactiveTintColor: '#707070',
          tabBarLabelStyle: {fontSize: 12, marginBottom: 11},
          tabBarBackground: () => (
            <LinearGradient
              start={{x: 0.0, y: 0.25}}
              end={{x: 0.5, y: 1.0}}
              colors={['#E8F4FF', '#FFF1F1']}
              style={styles.tabBarBackground}></LinearGradient>
          ),
          tabBarStyle: styles.tabBarStyle,
          tabBarLabelStyle: {fontSize: 11.5, paddingBottom:10}
        }}>



{/* { global.memberRole != 'Member' &&  <Tab.Screen
          name="Dashboard"
          component={Dashboard}
          // component={HelloJS}
          options={
            ({route, focused}) => ({
              tabBarStyle: (route => {
                return {
                  height: 70,
                  borderTopRightRadius: 8,
                  borderTopLeftRadius: 8,
                  elevation: 3,
                };
              })(route),

              //Posts_Comments
              tabBarIcon: ({focused, route}) => {
                return (
                  <View style={{alignItems: 'center'}}>
                    {focused ? (
                      <LinearGradient
                        colors={['#FF4B4B', '#FF7A7A']}  
                        style={styles.svgContainer}>
                        <PostSVG fill="#FFF" />
                      </LinearGradient>
                    ) : (
                      <View style={styles.svgContainer}>
                        <PostSVG fill="#707070" />
                      </View>
                    )}
                  </View>
                );
              },
            })

          }
        />} */}

        {/* Posts Tab */}
        <Tab.Screen
          name="Posts"
          component={Posts}
          // component={HelloJS}
          options={
            ({route, focused}) => ({
              tabBarStyle: (route => {
                const routeName = getFocusedRouteNameFromRoute(route) ?? '';
                console.log(routeName);
                if (
                  routeName === 'CreatePosts_Stack' ||
                  routeName === 'CreateMeet_Stack'
                ) {
                  return {
                    display: 'none',
                    height: 70,
                    borderTopRightRadius: 8,
                    borderTopLeftRadius: 8,
                    elevation: 3,
                  };
                }
                return {
                  height: 70,
                  borderTopRightRadius: 8,
                  borderTopLeftRadius: 8,
                  elevation: 3,
                };
              })(route),

              //Posts_Comments
              tabBarIcon: ({focused, route}) => {
                return (
                  <View style={{alignItems: 'center'}}>
                    {focused ? (
                      <LinearGradient
                        colors={['#FF4B4B', '#FF7A7A']}  
                        style={styles.svgContainer}>
                        <PostSVG fill="#FFF" />
                      </LinearGradient>
                    ) : (
                      <View style={styles.svgContainer}>
                        <PostSVG fill="#707070" />
                      </View>
                    )}
                  </View>
                );
              },
            })

            // tabBarIcon: ({focused, route}) => {
            //   return (
            //     <View style={{alignItems: 'center',}}>
            //       {focused ? (
            //         <LinearGradient
            //           colors={['#FF4B4B', '#FF7A7A']}
            //           style={styles.svgContainer}>
            //           <PostSVG fill="#FFF" />
            //         </LinearGradient>
            //       ) : (
            //         <View
            //           style={styles.svgContainer}>
            //           <PostSVG fill="#707070" />
            //         </View>
            //       )}
            //     </View>
            //   );
            // },
          }
        />

        {/* Meetings Tab */}
        <Tab.Screen
          name="Meetings"
          component={MeetingStack}
          options={
            ({route, focused}) => ({
              tabBarStyle: (route => {
                const routeName = getFocusedRouteNameFromRoute(route) ?? '';
                console.log(routeName);
                if (
                  routeName === 'CreateMeet_Stack' ||
                  routeName === "EditMeet_Stack" 
                ) {
                  return {
                    display: 'none',
                    height: 70,
                    borderTopRightRadius: 8,
                    borderTopLeftRadius: 8,
                    elevation: 3,
                  };
                }
                return {
                  height: 70,
                  borderTopRightRadius: 8,
                  borderTopLeftRadius: 8,
                  elevation: 3,
                };
              })(route),

              //Posts_Comments
              tabBarIcon: ({focused, route}) => {
                return (
                  <View style={{alignItems: 'center'}}>
                    {focused ? (
                      <LinearGradient
                        colors={['#FF4B4B', '#FF7A7A']}  
                        style={styles.svgContainer}>
                        <MeetingsSVG fill="#FFF" />
                      </LinearGradient>
                    ) : (
                      <View style={styles.svgContainer}>
                        <MeetingsSVG fill="#707070" />
                      </View>
                    )}
                  </View>
                );
              },
            })


            // tabBarIcon: ({focused}) => {
            //   return (
            //     <View style={{alignItems: 'center'}}>
            //       {focused ? (
            //         <LinearGradient
            //           colors={['#FF4B4B', '#FF7A7A']}
            //           style={styles.svgContainer}>
            //           <MeetingsSVG fill="#FFF" />
            //         </LinearGradient>
            //       ) : (
            //         <View style={styles.svgContainer}>
            //           <MeetingsSVG fill="#707070" />
            //         </View>
            //       )}
            //     </View>
            //   );
            // },
          }
        />
        <Tab.Screen
          name="Events"
          component={EventStack}
          options={({route, focused}) => ({
            tabBarStyle: (route => {
              const routeName = getFocusedRouteNameFromRoute(route) ?? '';
              console.log(routeName);
              if (
                routeName === 'CreateEvent_Stack' ||   
                routeName === "EditEvent_Stack"    ||
                routeName === "UploadDetailsEvent_Stack" 
              ) {
                return {
                  display: 'none',
                  height: 70,
                  borderTopRightRadius: 8,
                  borderTopLeftRadius: 8,
                  elevation: 3,
                };
              }
              return {
                height: 70,
                borderTopRightRadius: 8,
                borderTopLeftRadius: 8,
                elevation: 3,
              };
            })(route),

            //Posts_Comments
            tabBarIcon: ({focused}) => {
              return (
                <View style={{alignItems: 'center'}}>
                  {focused ? (
                    <LinearGradient
                      colors={['#FF4B4B', '#FF7A7A']}
                      style={styles.svgContainer}>
                      <EventsSVG fill="#FFF" />
                    </LinearGradient>
                  ) : (
                    <View style={styles.svgContainer}>
                      <EventsSVG fill="#707070" />
                    </View>
                  )}
                </View>
              );
            },
          })}
        />
        <Tab.Screen
          name="Circulars"
          component={CircularStack}
          options={
            ({route, focused}) => ({
              tabBarStyle: (route => {
                const routeName = getFocusedRouteNameFromRoute(route) ?? '';
                console.log(routeName);
                if (
                  routeName === 'CreateCircular_Stack' ||   
                  routeName === "EditCircular_Stack"
                ) {
                  return {
                    display: 'none',
                    height: 70,
                    borderTopRightRadius: 8,
                    borderTopLeftRadius: 8,
                    elevation: 3,
                  };
                }
                return {
                  height: 70,
                  borderTopRightRadius: 8,
                  borderTopLeftRadius: 8,
                  elevation: 3,
                };
              })(route),


            tabBarIcon: ({focused}) => {
              return (
                <View style={{alignItems: 'center'}}>
                  {focused ? (
                    <LinearGradient
                      colors={['#FF4B4B', '#FF7A7A']}
                      style={styles.svgContainer}>
                      <CircularsSVG fill="#FFF" />
                    </LinearGradient>
                  ) : (
                    <View style={styles.svgContainer}>
                      <CircularsSVG fill="#707070" />
                    </View>
                  )}
                </View>
              );
            },
          })
        }
        />
        <Tab.Screen
          name="Community"
          component={CommunityStack}
          options={
            ({route, focused}) => ({
              tabBarStyle: (route => {
                const routeName = getFocusedRouteNameFromRoute(route) ?? '';
                console.log(routeName);
                if (
                  routeName === 'CommunityCreateMember' ||   
                  routeName === "CommunityMember"||   
                  routeName === "CommunityEditMember"||   
                  routeName === "Community_Groups"||   
                  routeName === "Community_Create_Groups" ||
                  routeName === "Community_Edit_Groups"||
                  routeName === "Community_Units"||
                  routeName === "Community_Edit_Units"
                ) {
                  return {
                    display: 'none',
                    height: 70,
                    borderTopRightRadius: 8,
                    borderTopLeftRadius: 8,
                    elevation: 3,
                  };
                }
                return {
                  height: 70,
                  borderTopRightRadius: 8,
                  borderTopLeftRadius: 8,
                  elevation: 3,
                };
              })(route),


              tabBarIcon: ({focused}) => {
                return (
                  <View style={{alignItems: 'center'}}>
                    {focused ? (
                      <LinearGradient
                        colors={['#FF4B4B', '#FF7A7A']}
                        style={styles.svgContainer}>
                        <CommunitySVG fill="#FFF" />
                      </LinearGradient>
                    ) : (
                      <View style={styles.svgContainer}>
                        <CommunitySVG fill="#707070" />
                      </View>
                    )}
                  </View>
                );
              },
          })
          }
        /> 
      </Tab.Navigator>
    // </NavigationContainer>
  );
};

export default MainTabs;

const styles = StyleSheet.create({
  svgContainer: {
    height: 32,
    width: 32,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBarStyle: {
    height: 70,
    borderTopRightRadius: 8,
    borderTopLeftRadius: 8,
    elevation: 3,
  },
  tabBarBackground: {
    height: 70,
    width: '100%',
    borderTopLeftRadius: 11,
    borderTopRightRadius: 11,
  },
});
