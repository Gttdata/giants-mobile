import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabs from './MainTabs';
import TryHook from '../screens/hook/TryHook';
import FedCouncilList from '../screens/circulars/federation_council_list/FedCouncilList';
import AddMemberInCouncil from '../screens/circulars/federation_council_list/AddMemberInCouncil';
import Project from '../screens/projects/project/Project';
import UserUpdate from '../components/UserUpdate';
import ChangePassword from '../screens/change_password/ChangePassword';
import UnitBOD from '../screens/community/Units/unit_bod/UnitBOD';
import AddMemberInUnitBOD from '../screens/community/Units/unit_bod/AddMemberInUnitBOD';
import GroupBOD from '../screens/community/groups/group_bod/GroupBOD';
import AddMemberInGroupBOD from '../screens/community/groups/group_bod/AddMemberInGroupBOD';
import CreateMeet from '../screens/meetings/CreateMeet';
import EditMeet from '../screens/meetings/EditMeet';
import UploadMinutes from '../screens/meetings/UploadMinutes';
import AnimationScreen from '../../AnimationScreen';
import EditEvent from '../screens/events/EditEvent';
import UploadDetailsEvent from '../screens/events/UploadDetailsEvent';
import EditCircular from '../screens/circulars/EditCircular';
import { Federation } from '../screens/community/Federation';
import { EditUnit, Units } from '../screens/community/Units';
import { CreateGroup, EditGroup, Groups } from '../screens/community/groups';
import { CreateMember, EditMember, Members } from '../screens/community/members';
import UserManuals from '../screens/manuals/UserManuals';
import Notifications from '../screens/notifications/Notifications';
import Theme from '../screens/theme/Theme';

const Stack = createNativeStackNavigator();

const SingeStack = () => {
  return (
    <>
    <Stack.Screen name="MainTabs" component={MainTabs} />
    <Stack.Screen name="TryHook" component={TryHook} />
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
  )
}

export default SingeStack