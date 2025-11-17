import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Image, ScrollView, TextInput, Alert, ImageBackground } from 'react-native';
import { useState, useEffect, useRef } from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {CameraView, useCameraPermissions, CameraType} from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';

export default function TelaHome() {
  const navigation = useNavigation();

  const [permission, requestPermission] = useCameraPermissions();
  const [foto, setFoto] = useState(null);
  const cameraRef = useRef(null);
  const [storagePermission, reqStoragePermission] = MediaLibrary.usePermissions()

  useEffect(() => {
    if (!storagePermission?.granted) {
      reqStoragePermission();
    }
  }, []);

  const salvarNaGaleria = async() =>{
    try{
      //if (storagePermission.status === 'granted')
      //{
      //if (await requestMediaLibraryPermission()) {
        const img = await MediaLibrary.createAssetAsync(foto);
        Alert.alert("Foto armazenada com sucesso.");
      //}
      //}
      //else
      //{
      //  Alert.alert("É necessário autorizar para salvar na biblioteca.");
      //}
    }
    catch(error){
      Alert.alert("Sua foto não pode ser salva. " + error);
    }
  }

   const requestMediaLibraryPermission = async () => {
        const { status } = await MediaLibrary.requestPermissionsAsync();
        if (status !== 'granted') {
            alert('Sorry, we need media library permissions to make this work!');
            return false;
        }
        return true;
    };

  const tirarFoto = async() => {
    if (cameraRef.current){
      const fotoCapturada = await cameraRef.current.takePictureAsync();
      setFoto(fotoCapturada.uri);
    }
  }

   if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View>
        <Text>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images', 'videos'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

     if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  };

  return(
    <ImageBackground source={require('./assets/fundo.jpg')} style={styles.img}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Quase lá!</Text>
          <Text style={styles.text}>Agora tire uma foto frontal para sua Foto de Perfil</Text>

          {!foto?(
          <>
            <CameraView facing='front' ref={cameraRef} style ={styles.camera}/>
            <Button color= '#ff457d' title='Tirar foto' onPress={tirarFoto} style={{marginTop: 10}}/>
          </>):(
          <>
            <Image source={{uri:foto}} style = {styles.camera}/>
            <Button title='Tirar foto novamente' onPress={()=>setFoto(null)} style={{margimTop: 10}}/>
          </>
        )
        }
        <Button color= '#903bb8ff' onPress={() => salvarNaGaleria()} title='Salvar Foto'></Button>
        <Button color= '#313cceff' onPress={() => pickImage()} title='Importar Foto'></Button>

        <Text style={styles.text2}>Após escolher sua foto de perfil, clique em "Próximo" para finalizar seu perfil!</Text>
        <Button color='#f1661bff' onPress={()=> {navigation.navigate("Final")}} title='Próximo'></Button>
        </View>
        
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    fontFamily: 'Arial',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 60,
    alignItems: 'center',
    paddingVertical: 30,
    elevation: 5,
  },
  img: {
    resizeMode: 'cover',
    width: '100%',
    height: '100%'
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#E1306C', 
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    color: '#262626', 
    marginBottom: 16,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#405DE6', 
    marginTop: 10,
  },

   imagem:{
    width: 500,
    height: 300,
  },

  camera:{
    width: 280,
    height: 250,
    borderRadius: 400,
    marginBottom: 20,
  }, 

  title2: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 50,
    marginTop: 50,
    color: '#E1306C', 
    textAlign: 'center',
  },
});