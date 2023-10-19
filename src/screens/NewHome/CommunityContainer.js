import { StyleSheet, Text, View } from 'react-native'
import Globe from '../../assets/new_svg/Globe.svg';
import UnitIcon from '../../assets/new_svg/UnitIcon.svg';
import GroupIcon from '../../assets/new_svg/GroupIcon.svg';

import React from 'react'
import { NEW_TEXT_COLOR } from '../../color/Color';

const CommunityContainer = ({drawerInfo}) =>
    <View
        style={{ marginHorizontal: 20, marginTop: 9, marginBottom: 14, paddingHorizontal: 20, paddingVertical: 9, backgroundColor: '#fff', borderRadius: 8, elevation: 5 }}>
        {/* Top Row */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 3 }}>
                <Globe height={16} width={16} />
                <Text style={{ marginLeft: 10, color: NEW_TEXT_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{drawerInfo.FEDERATION_NAME ? drawerInfo.FEDERATION_NAME : ""}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, justifyContent: 'flex-end' }}>
                <UnitIcon height={16} width={16} />
                <Text style={{ marginLeft: 10, color: NEW_TEXT_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{drawerInfo.UNIT_NAME ? drawerInfo.UNIT_NAME : ""}</Text>
            </View>
        </View>
        {/* Bottom Row */}
        <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'center' }}>
            <GroupIcon height={16} width={16} />
            <Text style={{ marginLeft: 10, color: NEW_TEXT_COLOR, fontFamily: "Poppins-Medium", fontSize: 12 }}>{drawerInfo.GROUP_NAME ? drawerInfo.GROUP_NAME : ""}</Text>
        </View>
    </View>

export default CommunityContainer

const styles = StyleSheet.create({})