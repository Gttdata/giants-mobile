import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { BASE_URL, storagemmkv } from '../../constants/Constants';
import { NEW_BACKGROUND_COLOR, NEW_PRIMARY_COLOR, NEW_TEXT_DARK_COLOR, NEW_TEXT_SECONDARY_COLOR } from '../../color/Color'
import moment from 'moment'
import AntDesign from 'react-native-vector-icons/AntDesign';
import Feather from 'react-native-vector-icons/Feather';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import SimpleHeader from '../../components/new_components/SimpleHeader';
import { apiCallPost } from '../../services/Services';
import SearchHeader from '../../components/new_components/SearchHeader';
import Header from '../../components/new_components/Header';
import { useCallback } from 'react';
import FeesFilter from './FeesFilter';
import { ActivityIndicator } from 'react-native';
import { getRole } from '../../global/GlobalFunctions'; 
import ImageView from 'react-native-image-viewing';

const PAGE_SIZE = 10;

const CollectedFees = ({ navigation }) => {

    const pageIndexRef = useRef(1);
    const lastPageIndexRef = useRef(4);
    const isLoadingRef = useRef(false);

    const [receiptView, setReceiptView] = useState({visible: false, data: null});

    const [role, setRole] = useState("");
    const [loader, setLoader] = useState(false);
    const [data, setData] = useState([]);
    const [searchVisible, setSearchVisible] = useState(false);
    const [filterVisible, setFilterVisible] = useState(false);
    const [filter, setFilter] = useState(null);
    const [searchText, setSearchText] = useState('');

    const DATA = [{ id: 1 }, { id: 2 }];

    useEffect(() => {
        setRole(getRole());
        getData({ pageIndex: 1 });
    }, []);

    

    const getDefaultFilter = async () => {
        let FEDERATION_ID = storagemmkv.getNumber('FEDERATION_ID');
        if(FEDERATION_ID){
            return ` AND FEDERATION_ID=${FEDERATION_ID}`
        }

        let UNIT_ID = storagemmkv.getNumber('UNIT_ID');
        if(UNIT_ID){
            return ` AND UNIT_ID=${UNIT_ID}`
        }


        let GROUP_ID = storagemmkv.getNumber('GROUP_ID');
        if(GROUP_ID){
            return ` AND GROUP_ID=${GROUP_ID}`
        }

        let raw = storagemmkv.getString("memberGet");
        let parsed = await JSON.parse(raw);

        return ` AND FEDERATION_ID=${parsed.FEDERATION_ID}`
        
    }

    const getData = async (param) => {
        try {

            isLoadingRef.current = true;
            if (param?.pageIndex == 1) {
                setLoader(true);
                pageIndexRef.current = 1;
            }


            let raw = await storagemmkv.getString("memberGet");
            let parsed = await JSON.parse(raw);
            // console.log('\n\nparsed',parsed);
            // console.log('parsed',parsed);  

            let filter = ``;
            // let filter = ` AND FEDERATION_ID=${parsed.FEDERATION_ID}`;

            if (param?.search) {
                filter = ` AND ( PAYMENT_REFERENCE_NO like '%${param?.search}%' OR NARRATION like '%${param?.search}%' OR GROUP_NAME like '%${param?.search}%' ) ${filter} `;
            }

            if(param?.filter){
                if(param.filter?.fromDate && param.filter?.toDate ){
                    filter = `AND ( (DATE BETWEEN '${moment(param.filter.fromDate).format('YYYY-MM-DD')} 00:00:00' AND '${moment(param.filter.toDate).format('YYYY-MM-DD')} 23:59:59') )` ;
                }

                if(param.filter?.selectedFed && param.filter?.selectedFed.length >= 1){
                    filter = ` AND ( FEDERATION_NAME like '%Giants Welfare Foundation Federation 2C%' )` ;
                    let str = "";
                    param.filter.selectedFed.forEach((item, index) => {
                        if(index == param.filter.selectedFed.length - 1){
                            str = str + `FEDERATION_NAME like '%${item}%' `
                        }else{
                            str = str + `FEDERATION_NAME like '%${item}%' OR `
                        }
                    })
                    filter = filter + ` AND (${str})` ;
                }

                
                if(param.filter?.selectedUnits && param.filter?.selectedUnits.length >= 1){
                    // let selectedString = param.filter.selectedFed.toString();
                    let str = "";
                    param.filter.selectedUnits.forEach((item, index) => {
                        if(index == param.filter.selectedUnits.length - 1){
                            str = str + `UNIT_NAME like '%${item}%' `
                        }else{
                            str = str + `UNIT_NAME like '%${item}%' OR `
                        }
                    })
                    filter = filter + ` AND (${str})` ;
                }

                if(param.filter?.selectedGroups && param.filter?.selectedGroups.length >= 1){
                    // let selectedString = param.filter.selectedFed.toString();
                    let str = "";
                    param.filter.selectedGroups.forEach((item, index) => {
                        if(index == param.filter.selectedGroups.length - 1){
                            str = str + `GROUP_NAME like '%${item}%' `
                        }else{
                            str = str + `GROUP_NAME like '%${item}%' OR `
                        }
                    })
                    filter = filter + ` AND (${str})` ;
                }


            }

           let defaultFilter = await getDefaultFilter();

            let body = {
                filter: filter +  defaultFilter,
                pageIndex: param?.pageIndex ? param?.pageIndex : pageIndexRef.current,
                pageSize: PAGE_SIZE,
                sortKey: "id",
                sortValue: "desc",
            };

            let res = await apiCallPost('api/paymentCollection/get', body);
            console.log('body', body);
            console.log('code', res.code);
            console.log('count', res.count);
            if (res.code == 200) {
                if (param?.pageIndex == 1) {
                    setData(res.data);
                    isLoadingRef.current = false;
                    let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
                    lastPageIndexRef.current = lastPageNumber;
                } else {
                    // setData(...res.data);
                    setData(prevData => [...prevData, ...res.data]);
                    isLoadingRef.current = false;
                    let lastPageNumber = Math.ceil(res.count / PAGE_SIZE);
                    lastPageIndexRef.current = lastPageNumber;
                }

            }
        } catch (err) {
            console.warn('getData err', err);
        } finally {
            setLoader(false);
        }
    }


    const onEndReached = () => {
        if (pageIndexRef.current >= lastPageIndexRef.current) return;
        if (isLoadingRef.current == false) {
            pageIndexRef.current = pageIndexRef.current + 1;
            getData({ pageIndex: pageIndexRef.current, search: searchText ? searchText : "", filter: filter ? filter : null });
            //   loadMorePosts(pageIndexRef.current);

            // {pageIndex: 1, filter : {fromDate: date.fromDate, toDate: date.toDate, selectedFed: selectedFed, selectedGroups: selectedGroups, selectedUnits: selectedUnits }}
        }
    };


    const closeSearch = () => {
        setSearchVisible(false);
        setSearchText('');
        getData({ pageIndex: 1, search: "" });
    }

    const onChangeText = (e) => {
        setSearchText(e);
    }

    const backHandler = () => {
        navigation.goBack();
    }

    const searchHandler = () => {
        setSearchVisible(true);
    }

    const filterHandler = () => {
        setFilterVisible(true);
    }

    const onSubmitEditing = async () => {
        getData({ pageIndex: 1, search: searchText });
    }

    const detailsHandler = useCallback((ID) => {
        navigation.navigate("CollectedFeesDetails", { ID: ID });
    }, [])
    console.log('receiptView',receiptView);
    return (
        <View style={{ flex: 1 }}>

            {/* <SimpleHeader label='Collected Fees' backHandler={() => navigation.goBack()} /> */}

            {/* new header UI */}
            {searchVisible ? <SearchHeader
                placeholder="Search Collected Fees"
                closeSearch={closeSearch}
                onSubmitEditing={onSubmitEditing}
                value={searchText}
                onChangeText={onChangeText} />
                :
                <Header
                    backHandler={backHandler}
                    label="Collected Fees"
                    searchHandler={searchHandler}
                    filterHandler={filterHandler} />}

            <View style={{ flex: 1, backgroundColor: NEW_BACKGROUND_COLOR, padding: 10 }}>

                {loader ? <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
                    <ActivityIndicator size='large' color={NEW_PRIMARY_COLOR} /> 
                </View>  : <FlatList
                    data={data}
                    onEndReached={onEndReached}
                    onEndReachedThreshold={0.1}
                    renderItem={({ item, index }) => {
                        return (
                            <View key={`collected_fees_${index}`} style={{ marginBottom: 10, backgroundColor: '#fff', borderRadius: 8, padding: 10 }}>
                                <Text style={{ fontFamily: 'Poppins-Bold', fontSize: 14, color: NEW_TEXT_DARK_COLOR }}>{item.GROUP_NAME}</Text>

                                <View style={styles.timeRowView}>
                                    <View style={styles.timeViewLeftSide}>
                                        <Feather name="calendar" size={13} color="#FF7A7A" />
                                        <Text style={styles.timeTextStyle}>
                                            {item.DATE ? moment(item.DATE).format('DD MMM YYYY') : null}
                                        </Text>
                                    </View>
                                    {/* <View style={styles.timeViewRightSide}>
                            <Feather name="clock" size={13} color="#FF7A7A" />
                            <Text style={styles.timeTextStyle}>
                                {moment('2000-11-01' + ' ' + '13:29:19').format('h:mm A')}{' '}
                                To {moment('2000-11-01' + ' ' + '13:29:19').format('h:mm A')}
                            </Text>
                        </View> */}
                                </View>


                                <View style={{ flexDirection: 'row' }}>
                                    <View style={{ flexDirection: 'row' }}>
                                        <FontAwesome name='rupee' color={"#FF7A7A"} style={{ marginTop: 4, marginRight: 10, marginLeft: 4 }} />
                                        <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_DARK_COLOR }}>{item.AMOUNT}/-</Text>
                                    </View>

                                    <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_SECONDARY_COLOR, marginLeft: 10 }}>Online</Text>
                                </View>

                                <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_DARK_COLOR, marginTop: 10 }}>Reference No. : {item.PAYMENT_REFERENCE_NO}</Text>
                                <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, color: NEW_TEXT_DARK_COLOR, marginTop: 4 }}>Narration : {item.NARRATION}</Text>



                                {/* Bottom Buttons */}
                                <View style={{ height: 20, flexDirection: 'row', marginTop: 8 }}>

                                    <View style={{ flex: 1, flexDirection: 'row' }}>
                                        <TouchableOpacity
                                            onPress={() => { 
                                                console.log('sssss');
                                                setReceiptView({ visible: true, data: [{ uri: `${BASE_URL}static/paymentFiles/${item.FILE_URL}` }] 
                                            }) }}
                                            style={styles.receiptTouchable}><Text style={{ color: '#fff', fontFamily: 'Poppins-Regular', fontSize: 10 }}>View Receipt</Text></TouchableOpacity>
                                        <TouchableOpacity
                                            onPress={() => detailsHandler(item.ID)}
                                            style={styles.detailsTouchable}><Text style={{ color: '#fff', fontFamily: 'Poppins-Regular', fontSize: 10 }}>Details</Text></TouchableOpacity>
                                    </View>
                                    <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'flex-end' }}>
                                        <TouchableOpacity style={styles.approvedTouchable}><Text style={{ color: '#53B874', fontFamily: 'Poppins-Regular', fontSize: 10 }}>Approved</Text></TouchableOpacity>
                                    </View>
                                </View>
                            </View>
                        )
                    }}
                />}


            </View>

                    {/* Filter component */}
                    {filterVisible &&  <FeesFilter role={role} filter={filter} setFilter={setFilter} getData={getData} onClose={() => {setFilterVisible(false)}} />}

            <ImageView
              images={receiptView.data}
              imageIndex={0}
              visible={receiptView.visible}
              presentationStyle="overFullScreen"
              backgroundColor="#000"
              onRequestClose={() => {
                setReceiptView({visible: false, data: null});
              }}
            />

        </View>
    )
}

export default CollectedFees

const styles = StyleSheet.create({
    timeRowView: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    timeViewLeftSide: { flexDirection: 'row', alignItems: 'center' },
    timeTextStyle: { marginLeft: 10, fontFamily: "Poppins-Regular", fontSize: 12, color: NEW_TEXT_DARK_COLOR },
    timeViewRightSide: {
        flexDirection: 'row',
        marginLeft: 28,
        alignItems: 'center',
    },
    receiptTouchable: { paddingHorizontal: 14, backgroundColor: NEW_PRIMARY_COLOR, justifyContent: 'center', alignItems: 'center', borderRadius: 4 },
    detailsTouchable: { paddingHorizontal: 14, backgroundColor: '#0D8CF0', justifyContent: 'center', alignItems: 'center', marginLeft: 14, borderRadius: 4 },
    approvedTouchable: { paddingHorizontal: 14, borderWidth: 1, borderColor: '#53B874', justifyContent: 'center', alignItems: 'center', marginLeft: 14, borderRadius: 4 }
})