import {View, Text} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {CreatePosts, Posts, PostsComments} from '../screens/posts';
import Sample from '../screens/posts/Sample';
import {Circulars, CreateCircular, EditCircular} from '../screens/circulars';
import {CreateMember, EditMember, Members} from '../screens/community/members';
import {Federation} from '../screens/community/Federation';
import {BODGroup, CreateGroup, EditGroup, Groups} from '../screens/community/groups';
import {EditUnit, Units} from '../screens/community/Units';
import {Community} from '../screens/community';
import MemberStack from './MemberStack';
import GroupStack from './group_stack/GroupStack';

const Stack = createNativeStackNavigator();
 
const CommunityStack = () => {
  return (
    <Stack.Navigator initialRouteName='Community_Stack' screenOptions={{headerShown: false}}>
      {/* <Stack.Screen name="Community_Stack" component={Community} />
      <Stack.Screen name="Community_Federation" component={Federation} />
      <Stack.Screen name="Community_Units" component={Units} />
      <Stack.Screen name="Community_Edit_Units" component={EditUnit} />

      <Stack.Screen name="Community_Groups" component={Groups} />
      <Stack.Screen name="Community_Create_Groups" component={CreateGroup} />
      <Stack.Screen name="Community_Edit_Groups" component={EditGroup} /> */}
      {/* <Stack.Screen name="Community_BOD_Groups" component={BODGroup} /> */}

      {/* <Stack.Screen name="CommunityMember" component={Members} />
      <Stack.Screen name="CommunityCreateMember" component={CreateMember} />
      <Stack.Screen name="CommunityEditMember" component={EditMember} />  */}
      {/* <Stack.Screen name="CommunityCreateMember" component={CreateMember}  /> */}
    </Stack.Navigator>
  );
};

export default CommunityStack;
