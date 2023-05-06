import { StyleSheet, Text, View, Modal } from 'react-native'
import React, {useEffect, useState} from 'react'
import Header2 from '../../components/Header2'
import { Button, Switch } from 'react-native-elements'
import MSC from './MSC'
import { ScrollView } from 'react-native'
import { BORDER_RADIUS, BOX_BORDER_COLOR, SECONDARY_COLOR, STATIC_URL } from '../../constants/Constants'
import { color } from 'react-native-elements/dist/helpers'
import { apiCallPost } from '../../services/Services'
import { storagemmkv } from '../../constants/Constants'
import { toast } from '../../global/GlobalFunctions'
import { ActivityIndicator } from 'react-native'
import { useCallback } from 'react'
// import MultiSelectComponentC from '../../components/MultiSelectComponentC'


// const Spacer = () => (<View style={{}} />)
const SendMailModal = ({ item, onClose}) => {

    const [fedSwitch, setFedSwitch] = useState(false);
    const [unitSwitch, setUnitSwitch] = useState(false);
    const [grpSwitch, setGrpSwitch] = useState(false);
    const [cenSwitch, setCenSwitch] = useState(false);
    const [fedSelectedList, setFedSelectedList] = useState([]);
    const [unitSelectedList, setUnitSelectedList] = useState([]);
    const [grpSelectedList, setGrpSelectedList] = useState([]);
    const [cenSelectedList, setCenSelectedList] = useState([]);


    const [fedData, setFedData] = useState([]);
    const [unitData, setUnitData] = useState([]);
    const [grpData, setGrpData] = useState([]);
    const [cenData, setCenData] = useState([]);


    const [fedLoader, setFedLoader] = useState(false);
    const [unitLoader, setUnitLoader] = useState(false);
    const [grpLoader, setGrpLoader] = useState(false);
    const [sendMailLoader, setSendMailLoader] = useState(false);


    console.log('item prop', item);

    useEffect(() => {
      getFedList();
      getUnitList();
      getGroupList();
    },[]);


    const getFedList = async () => {
      try {
        setFedLoader(true);
        let homeFederationID = storagemmkv.getNumber('homeFederationID');
        let body = {
          filter : ` AND ID=${homeFederationID}`
        }
        let fedHRes = await apiCallPost('api/federation/get',body);
        // console.log('body hres',body);
        // console.log('res',fedHRes);
        if(fedHRes.code == 200){
          let idArray = [];
          let defaultSelectedID = [];
          let defaultCenSelectedID = [];
          fedHRes.CO_ORDINATOR ? idArray.push(fedHRes.data[0].CO_ORDINATOR) : null;
          fedHRes.CO_ORDINATOR2 ? idArray.push(fedHRes.data[0].CO_ORDINATOR2) : null;
          fedHRes.FEDERATION_OFFICER1 ? idArray.push(fedHRes.data[0].FEDERATION_OFFICER1) : null;
          fedHRes.FEDERATION_OFFICER2 ? idArray.push(fedHRes.data[0].FEDERATION_OFFICER2) : null;
          fedHRes.FEDERATION_OFFICER3 ? idArray.push(fedHRes.data[0].FEDERATION_OFFICER3) : null;
          fedHRes.FEDERATION_OFFICER4 ? idArray.push(fedHRes.data[0].FEDERATION_OFFICER4) : null;
          fedHRes.FEDERATION_OFFICER5 ? idArray.push(fedHRes.data[0].FEDERATION_OFFICER5) : null;

      
          if(fedHRes.data[0].CO_ORDINATOR){
            idArray.push(fedHRes.data[0].CO_ORDINATOR);
          }
          if(fedHRes.data[0].CENTRAL_COMMITTEE1){
            idArray.push(fedHRes.data[0].CENTRAL_COMMITTEE1);
            defaultCenSelectedID.push(fedHRes.data[0].CENTRAL_COMMITTEE1);
          }
          if(fedHRes.data[0].CENTRAL_COMMITTEE2){
            idArray.push(fedHRes.data[0].CENTRAL_COMMITTEE2);
            defaultCenSelectedID.push(fedHRes.data[0].CENTRAL_COMMITTEE2);
          }
          if(fedHRes.data[0].CENTRAL_COMMITTEE3){
            idArray.push(fedHRes.data[0].CENTRAL_COMMITTEE3);
            defaultCenSelectedID.push(fedHRes.data[0].CENTRAL_COMMITTEE3);
          }
          if(fedHRes.data[0].SPECIAL_COMMITTEE1){
            idArray.push(fedHRes.data[0].SPECIAL_COMMITTEE1);
            defaultCenSelectedID.push(fedHRes.data[0].SPECIAL_COMMITTEE1);
          }
          if(fedHRes.data[0].SPECIAL_COMMITTEE2){
            idArray.push(fedHRes.data[0].SPECIAL_COMMITTEE2);
            defaultCenSelectedID.push(fedHRes.data[0].SPECIAL_COMMITTEE2);
          }
          if(fedHRes.data[0].SPECIAL_COMMITTEE3){
            idArray.push(fedHRes.data[0].SPECIAL_COMMITTEE3);
            defaultCenSelectedID.push(fedHRes.data[0].SPECIAL_COMMITTEE3);
          }
          if(fedHRes.data[0].CO_ORDINATOR2){
            idArray.push(fedHRes.data[0].CO_ORDINATOR2);
          }
          if(fedHRes.data[0].CO_SECRETORY){
            idArray.push(fedHRes.data[0].CO_SECRETORY);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER1){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER1);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER2){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER2);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER3){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER3);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER4){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER4);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER5){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER5);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER6){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER6);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER7){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER7);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER8){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER8);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER9){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER9);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER10){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER10);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER11){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER11);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER12){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER12);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER13){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER13);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER14){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER14);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER15){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER15);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER16){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER16);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER17){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER17);
          }
          if(fedHRes.data[0].FEDERATION_OFFICER18){
            idArray.push(fedHRes.data[0].FEDERATION_OFFICER18);
          }
          if(fedHRes.data[0].IPP){
            idArray.push(fedHRes.data[0].IPP);
          }
          if(fedHRes.data[0].PRESIDENT){
            idArray.push(fedHRes.data[0].PRESIDENT);
            defaultSelectedID.push(fedHRes.data[0].PRESIDENT);
          }
          if(fedHRes.data[0].PRO1){
            idArray.push(fedHRes.data[0].PRO1);
          }
          if(fedHRes.data[0].PRO2){
            idArray.push(fedHRes.data[0].PRO2);
          }
          if(fedHRes.data[0].SECRETORY){
            idArray.push(fedHRes.data[0].SECRETORY);
            defaultSelectedID.push(fedHRes.data[0].SECRETORY);
          }
          if(fedHRes.data[0].SPECIAL_OFFICER1){
            idArray.push(fedHRes.data[0].SPECIAL_OFFICER1);
          }
          if(fedHRes.data[0].SPECIAL_OFFICER2){
            idArray.push(fedHRes.data[0].SPECIAL_OFFICER2);
          }
          if(fedHRes.data[0].SPECIAL_OFFICER3){
            idArray.push(fedHRes.data[0].SPECIAL_OFFICER3);
          }
          if(fedHRes.data[0].SPECIAL_OFFICER4){
            idArray.push(fedHRes.data[0].SPECIAL_OFFICER4);
          }
          if(fedHRes.data[0].TREASURER){
            idArray.push(fedHRes.data[0].TREASURER);
          }
          if(fedHRes.data[0].VP1){
            idArray.push(fedHRes.data[0].VP1);
          }
          if(fedHRes.data[0].VP2){
            idArray.push(fedHRes.data[0].VP2);
          }
          if(fedHRes.data[0].VP3){
            idArray.push(fedHRes.data[0].VP3);
          }

          // console.log('id Array', idArray);
          // console.log('ff',fedHRes.data[0].FEDERATION_OFFICER1);
          // console.log('id Array', idArray.join());

          let body = {
            filter: ` AND ID IN(${idArray.join()})`,
            sortKey: "NAME",
            sortValue: "asc",
          }
          let res = await apiCallPost('api/member/get', body);
          if(res.code == 200){


            // sort out fed list mem
            let fedListSorted = [];
            let cenListSorted = [];
            for (let i = 0; i < res.data.length; i++) {
              if (
                res.data[i].ID != fedHRes.data[0].CENTRAL_COMMITTEE1 &&
                res.data[i].ID != fedHRes.data[0].CENTRAL_COMMITTEE2 &&
                res.data[i].ID != fedHRes.data[0].CENTRAL_COMMITTEE3 &&
                res.data[i].ID != fedHRes.data[0].SPECIAL_COMMITTEE1 &&
                res.data[i].ID != fedHRes.data[0].SPECIAL_COMMITTEE2 &&
                res.data[i].ID != fedHRes.data[0].SPECIAL_COMMITTEE3 
              ) {
                fedListSorted.push(res.data[i]);
              } else {
                cenListSorted.push(res.data[i]);
              }
            }
            // console.log('fedListSorted', fedListSorted.length);
            // console.log('cenListSorted', cenListSorted.length);
            setFedData(fedListSorted);
            setFedSelectedList(defaultSelectedID);

            setCenData(cenListSorted);
            setCenSelectedList(defaultCenSelectedID);

            await  getAdminData();
          }
        }

      } catch (error) {
        console.error('getFedList error',error);
      }
    }

    const getAdminData = async () => {

      try {
        let res1 = await apiCallPost('api/member/get',{filter: ' AND ID=(SELECT EMPLOYEE_ID from view_employee_role_mapping where ROLE_ID=60)'})

        let arr = [];
        if(res1.code == 200){
          arr.push(res1.data[0]);
          // setCenData((prev) => ([...prev, res1.data]));
        }
        let res2 = await apiCallPost('api/member/get',{filter: ' AND ID=(SELECT EMPLOYEE_ID from view_employee_role_mapping where ROLE_ID=61)'})
  
        if(res2.code == 200){
          arr.push(res2.data[0]);
          // setCenData((prev) => ([...prev, res2.data]));
        }
        let res3 = await apiCallPost('api/member/get',{filter: ' AND ID=(SELECT EMPLOYEE_ID from view_employee_role_mapping where ROLE_ID=59)'})
  
        if(res3.code == 200){
          arr.push(res3.data[0]);
          // setCenData((prev) => ([...prev, res3.data]));
          // console.log('\n\naar3',arr);
          // console.log('aar3 length',arr.length);
          setCenData((prev) => ([...prev, ...arr]));
          let cenDefaulIdArray = arr.map((item) => item.ID);
          // setCenSelectedList((prev) => ([...prev, ...arr]));
          setCenSelectedList((prev) => ([...prev, ...cenDefaulIdArray]));
        }
      } catch (error) {
        console.error('getAdmin error',error);
      } finally{
        setFedLoader(false);
      }


    }


    const getUnitList = async () => {
      try {
        setUnitLoader(true);
        let unitHomeID = storagemmkv.getNumber('homeUnitID');
        let body = {
          filter: ` AND ID=${unitHomeID}`
        }

        let utHRes = await apiCallPost('api/unit/get',body);

        if(utHRes.code == 200){
          // toast('get successfully');

          let idArray = [];
          let defaultSelectedID = [];
          if(utHRes.data[0].DIRECTOR){
            idArray.push(utHRes.data[0].DIRECTOR);
            defaultSelectedID.push(utHRes.data[0].DIRECTOR);
          }
          if(utHRes.data[0].OFFICER1){
            idArray.push(utHRes.data[0].OFFICER1);
          }
          if(utHRes.data[0].OFFICER2){
            idArray.push(utHRes.data[0].OFFICER2);
          }
          if(utHRes.data[0].VP){
            idArray.push(utHRes.data[0].VP);
          }


          let body = {
            filter: ` AND ID IN(${idArray.join()})`,
            sortKey: "NAME",
            sortValue: "asc",
          }
          let res = await apiCallPost('api/member/get', body);
          // console.log('unit get res',res);
          if(res.code == 200){
            setUnitData(res.data);
            setUnitSelectedList(defaultSelectedID);
          }

        }

        
      } catch (error) {
        console.error('getUnitList error',error);
      } finally{
        setUnitLoader(false);
      }
    }

    const getGroupList = async () => {
      try {
setGrpLoader(true);
        let unitHomeID = storagemmkv.getNumber('homeGroupID');
        let body = {
          filter: ` AND ID=${unitHomeID}`
        }

        let utHRes = await apiCallPost('api/group/get',body);

        if(utHRes.code == 200){
          // toast('get successfully');

          let idArray = [];
          let defaultSelectedID = [];
          if(utHRes.data[0].DIRECTOR1){
            idArray.push(utHRes.data[0].DIRECTOR1);
          }
          if(utHRes.data[0].DIRECTOR2){
            idArray.push(utHRes.data[0].DIRECTOR2);
          }
          if(utHRes.data[0].DIRECTOR3){
            idArray.push(utHRes.data[0].DIRECTOR3);
          }
          if(utHRes.data[0].DIRECTOR4){
            idArray.push(utHRes.data[0].DIRECTOR4);
          }
          if(utHRes.data[0].DIRECTOR5){
            idArray.push(utHRes.data[0].DIRECTOR5);
          }
          if(utHRes.data[0].IPP){
            idArray.push(utHRes.data[0].IPP);
          }
          if(utHRes.data[0].PRESIDENT){
            idArray.push(utHRes.data[0].PRESIDENT);
            defaultSelectedID.push(utHRes.data[0].PRESIDENT);
          }
          if(utHRes.data[0].SECRETORY){
            idArray.push(utHRes.data[0].SECRETORY);
          }
          if(utHRes.data[0].VPE){
            idArray.push(utHRes.data[0].VPE);
          }
          if(utHRes.data[0].VPI){
            idArray.push(utHRes.data[0].VPI);
          }


          let body = {
            filter: ` AND ID IN(${idArray.join()})`,
            sortKey: "NAME",
            sortValue: "asc",
          }
          let res = await apiCallPost('api/member/get', body);
          // console.log('unit get res',res);
          if(res.code == 200){
            setGrpData(res.data);
            setGrpSelectedList(defaultSelectedID);
          }

        }

        
      } catch (error) {
        console.error('getUnitList error',error);
      } finally{
        setGrpLoader(false);
      }
    }
    

    const handleSendMail = async () => {
      try {
        setSendMailLoader(true);


        let body = {
          CIRCULAR_ID: item.ID,
          // CIRCULAR_LINK: "https://giantsdemo.uvtechsoft.com/circular-details;title=1",
          CIRCULAR_LINK: `${STATIC_URL}circular-details;title=${item.ID}`,
          COMMITTEE_BOD: cenSelectedList,
          FEDERATION_BOD: fedSelectedList,
          GROUP_BOD: grpSelectedList,
          UNIT_BOD: unitSelectedList,
        }

        let res = await apiCallPost('api/circular/sendCircularMail',body);

        console.log('body handle',body);
        console.log('handleSendMail res',res);
        if(res.code == 200){
          toast("E-Mail Send Successfully");
          setSendMailLoader(false);
          onClose();
        }else{
          toast(res.message);
          setSendMailLoader(false)
        }

        
      } catch (error) {
        console.error('handleSendMail',error);
        
      }
    }

    const handleFedSwitch = useCallback((value) => {
      console.log('value',value);
      if(value == false){
        setFedSwitch(value);
        setFedSelectedList([]);
        return;
      }
      setFedSwitch(value);

      let updatedList = fedData.map((item) => item.ID);

      setFedSelectedList(updatedList);



    },[fedData, fedSelectedList]);


    const handleCenSwitch =  useCallback((value) => {
      if(value == false){
        setCenSwitch(value);
        setCenSelectedList([]);
        return
      }

      let updatedList = cenData.map((item) => item.ID);

      setCenSwitch(value);
      setCenSelectedList(updatedList);

    },[cenData, cenSelectedList]);


    const handleGrpSwitch =  useCallback((value) => {
      if(value == false){
        setGrpSwitch(value);
        setGrpSelectedList([]);
        return
      }

      let updatedList = grpData.map((item) => item.ID);

      setGrpSwitch(value);
      setGrpSelectedList(updatedList);

    },[grpData, grpSelectedList]);


    const handleUnitSwitch =  useCallback((value) => {
      if(value == false){
        setUnitSwitch(value);
        setUnitSelectedList([]);
        return
      }

      let updatedList = unitData.map((item) => item.ID);

      setUnitSwitch(value);
      setUnitSelectedList(updatedList);

    },[unitData, grpSelectedList]);

  return (
    <Modal visible={true} onRequestClose={onClose}>
      <View style={{flex: 1}}>
        <Header2 title="Circular Email Send List" onBack={onClose} />

        <ScrollView style={{flex: 1}}>
          <View style={{flex: 1, padding: 10}}>
            <View style={styles.formInCon}>
              {/* Text Area */}
              <View style={{flexDirection: 'row'}}>
                <Text>Federation's BOD Members</Text>
                <View style={{flexDirection: 'row', paddingLeft: 10}}>
                  <Switch
                    value={fedSwitch}
                    // onValueChange={value => setFedSwitch(value)}
                    onValueChange={handleFedSwitch}
                  />
                  <Text style={styles.textLableStyle}>
                    {fedSwitch ? 'All' : ''}
                  </Text>
                </View>
              </View>
              {/* MultiSelect Box */}
              <View>
                {fedLoader ? <ActivityIndicator size={'small'} color={SECONDARY_COLOR} />  :  <MSC
                data={fedData}
                  selected={fedSelectedList}
                  setSelected={setFedSelectedList}
                />}


              </View>
            </View>

            <View style={styles.formInCon}>
              <View style={{flexDirection: 'row'}}>
                <Text>Unit's BOD Members</Text>
                <View style={{flexDirection: 'row', paddingLeft: 10}}>
                  <Switch
                    value={unitSwitch}
                    onValueChange={handleUnitSwitch}
                  />
                  <Text style={styles.textLableStyle}>
                    {unitSwitch ? 'All' : ''}
                  </Text>
                </View>
              </View>
              <View>
              {unitLoader ? <ActivityIndicator size={'small'} color={SECONDARY_COLOR} />  : <MSC
                data={unitData}
                  selected={unitSelectedList}
                  setSelected={setUnitSelectedList}
                />}
              </View>
            </View>

            <View style={styles.formInCon}>
              <View style={{flexDirection: 'row'}}>
                <Text>Group's BOD Members</Text>
                <View style={{flexDirection: 'row', paddingLeft: 10}}>
                  <Switch
                    value={grpSwitch}
                    onValueChange={handleGrpSwitch}
                  />
                  <Text style={styles.textLableStyle}>
                    {grpSwitch ? 'All' : ''}
                  </Text>
                </View>
              </View>
              <View>
                { grpLoader ? <ActivityIndicator size={'small'} color={SECONDARY_COLOR} /> :  <MSC
                data={grpData}
                  selected={grpSelectedList}
                  setSelected={setGrpSelectedList}
                />}
              </View>
            </View>

            <View style={styles.formInCon}>
              <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
                <Text>Central Committee, Special Committee Members</Text>
                <View style={{flexDirection: 'row', paddingLeft: 10}}>
                  <Switch
                    value={cenSwitch}
                    onValueChange={handleCenSwitch}
                    // onValueChange={value => setCenSwitch(value)}
                  />
                  <Text style={styles.textLableStyle}>
                    {cenSwitch ? 'All' : ''}
                  </Text>
                </View>
              </View>
              <View>
              { fedLoader ? <ActivityIndicator size={'small'} color={SECONDARY_COLOR} /> :   <MSC
                data={cenData}
                  selected={cenSelectedList}
                  setSelected={setCenSelectedList}
                />}
              </View>
            </View>
          </View>
        </ScrollView>

        <View
          style={{
            flexDirection: 'row',
            borderTopColor: BOX_BORDER_COLOR,
            borderTopWidth: 0.7,
          }}>
          <Button
            title="Cancel"
            onPress={onClose}
            type="outline"
            titleStyle={{ fontFamily: 'Poppins-Regular', fontSize: 12 , color: SECONDARY_COLOR }}
            containerStyle={{flex: 1,
              //  padding: 8
              }}
            buttonStyle={{borderWidth: 0.7, borderColor: SECONDARY_COLOR,borderRadius: BORDER_RADIUS, marginVertical: 8, marginHorizontal: 8, overflow: 'hidden' }}
          />
          <Button
            title="Send Mail"
            onPress={handleSendMail}
            loading={sendMailLoader}
            titleStyle={{ fontFamily: 'Poppins-Regular', fontSize: 12 , color: '#fff' }}
            buttonStyle={{
              backgroundColor: SECONDARY_COLOR,
              borderRadius: BORDER_RADIUS,
              color: 'green',
              fontSize: 20
            }}
            containerStyle={{
              flex: 1,
              padding: 8,
              // width: 200,
              // marginHorizontal: 50,
              // marginVertical: 10,
            }}
          />
        </View>
      </View>
    </Modal>
  );
}

export default SendMailModal

const styles = StyleSheet.create({
    textLableStyle: {
        fontFamily: 'Poppins-Medium',
        fontSize: 15,
        color: '#2E2E2E',
      },
      formInCon: {
        marginBottom: 20
      }
})