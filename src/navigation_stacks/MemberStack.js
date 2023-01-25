import {View, Text} from 'react-native';
import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {CreatePosts, Posts, PostsComments} from '../screens/posts';
import Sample from '../screens/posts/Sample';
import {Circulars, CreateCircular, EditCircular} from '../screens/circulars';
import {CreateMember, EditMember, Members} from '../screens/community/members';
import {Federation} from '../screens/community/Federation';
import {Groups} from '../screens/community/groups';
import {Units} from '../screens/community/Units';
import {Community} from '../screens/community';

const Stack = createNativeStackNavigator();

const MemberStack = () => {
  return (
    <Stack.Navigator initialRouteName="CommunityMember" screenOptions={{headerShown: false}}>
      {/* <Stack.Screen name="Community_Stack" component={Community} />
      <Stack.Screen name="Community_Federation" component={Federation} />
      <Stack.Screen name="Community_Units" component={Units} />
      <Stack.Screen name="Community_Groups" component={Groups} /> */}
      {/* <Stack.Screen name="CommunityMember" component={Members} />
      <Stack.Screen name="CommunityCreateMember" component={CreateMember} />
      <Stack.Screen name="CommunityEditMember" component={EditMember} /> */}
    </Stack.Navigator>
  );
};

export default MemberStack;
