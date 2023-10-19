import { StyleSheet, Text, View, Dimensions, Modal } from 'react-native'
import React from 'react'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder'
import { deviceHeight, deviceWidth, SHIMMERING_HIGHLITER } from '../constants/Constants';
import { NEW_BACKGROUND_COLOR } from '../color/Color';
import { ScrollView } from 'react-native';



const width = Dimensions.get("screen").width;


const PostShimmering = ({ onClose }) => {
    return (
        <View style={{
            backgroundColor: '#fff', 
            // height: deviceHeight, width: deviceWidth
        }}>

            <ScrollView showsVerticalScrollIndicator={false}>

                <View style={{ height: 20, width: "100%", backgroundColor: NEW_BACKGROUND_COLOR }} />

            <SkeletonPlaceholder
                style={{ flex: 1, backgroundColor: '#fff', zIndex: 11, borderRadius: 8 }}
                highlightColor={SHIMMERING_HIGHLITER}
                backgroundColor="#fff">
                <View style={{ marginLeft: 20, marginTop: 20, height: 290, width: width, borderRadius: 8 }}>
                    <View style={{ flexDirection: 'row', height: 100, }}>
                        <View style={{ width: 90, height: 90, marginRight: 20, borderRadius: 45 }} />
                        <View>
                            <View style={{ height: 26, width: width * 0.65, }} />
                            <View style={{ width: width * 0.31, height: 26, marginVertical: 4, borderRadius: 5 }} />
                            <View style={{ width: width * 0.45, height: 26, borderRadius: 5 }} />
                        </View>
                    </View>
                    <View style={{ width: width * 8, height: 95, borderRadius: 5 }} />
                    <View style={{ width: width * 8, height: 48, borderRadius: 5, marginTop: 14 }} />

                </View>

            </SkeletonPlaceholder>

                <View style={{ height: 20, width: "100%", backgroundColor: NEW_BACKGROUND_COLOR }} />

            <SkeletonPlaceholder
                style={{ flex: 1, backgroundColor: '#fff', zIndex: 11, borderRadius: 8 }}
                highlightColor={SHIMMERING_HIGHLITER}
                backgroundColor="#fff">
                <View style={{ marginLeft: 20, marginTop: 20, height: 290, width: width, borderRadius: 8 }}>
                    <View style={{ flexDirection: 'row', height: 100, }}>
                        <View style={{ width: 90, height: 90, marginRight: 20, borderRadius: 45 }} />
                        <View>
                            <View style={{ height: 26, width: width * 0.65, }} />
                            <View style={{ width: width * 0.31, height: 26, marginVertical: 4, borderRadius: 5 }} />
                            <View style={{ width: width * 0.45, height: 26, borderRadius: 5 }} />
                        </View>
                    </View>
                    <View style={{ width: width * 8, height: 95, borderRadius: 5 }} />
                    <View style={{ width: width * 8, height: 48, borderRadius: 5, marginTop: 14 }} />

                </View>

            </SkeletonPlaceholder>

                <View style={{ height: 20, width: "100%", backgroundColor: NEW_BACKGROUND_COLOR }} />

            <SkeletonPlaceholder
                style={{ flex: 1, backgroundColor: '#fff', zIndex: 11, borderRadius: 8 }}
                highlightColor={SHIMMERING_HIGHLITER}
                backgroundColor="#fff">
                <View style={{ marginLeft: 20, marginTop: 20, height: 290, width: width , borderRadius: 8}}>
                    <View style={{ flexDirection: 'row', height: 100, }}>
                        <View style={{ width: 90, height: 90, marginRight: 20, borderRadius: 45 }} />
                        <View>
                            <View style={{ height: 26, width: width * 0.65, }} />
                            <View style={{ width: width * 0.31, height: 26, marginVertical: 4, borderRadius: 5 }} />
                            <View style={{ width: width * 0.45, height: 26, borderRadius: 5 }} />
                        </View>
                    </View>
                    <View style={{ width: width * 8, height: 95, borderRadius: 5 }} />
                    <View style={{ width: width * 8, height: 48, borderRadius: 5, marginTop: 14 }} />

                </View>

            </SkeletonPlaceholder>
            </ScrollView>
        </View>
    )
}

export default PostShimmering

const styles = StyleSheet.create({})