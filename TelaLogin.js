import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Image, ScrollView, TextInput, Alert, ImageBackground } from 'react-native';
import { useState, useEffect } from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { auth } from './firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import firebase from 'firebase/compat/app';

export default function TelaLogin(){
    const navigation = useNavigation();
    const [login, setLogin] = useState('');
    const [senha, setSenha] = useState('');

    //const { varUsuario} = route.params;

    
    const validarLogin = ()=> {
        signInWithEmailAndPassword(auth, login, senha)
        .then(userCredential => {
            const user = userCredential.user;
            console.log("Login: ", user.email);
            navigation.navigate("Home")
        })
        . catch(error => {
            alert("Erro no login: " + error.message)
        })
    }       
    
    return (
        <ImageBackground source={require('./assets/fundo.jpg')} style={styles.img}>
            <View style={styles.container}>
                <Image style={styles.logo} source={{uri:'https://static.vecteezy.com/system/resources/previews/018/930/415/non_2x/instagram-logo-instagram-icon-transparent-free-png.png '}}></Image>
                <Text style={styles.title}>Seja bem-vindo ao Instagram!</Text>
                <Text >Faça login ou casdastra-se.</Text>
                <Text>Login</Text>
                <TextInput style={styles.input} onChangeText={text=> setLogin(text)} placeholder='Insira seu email'></TextInput>
                <Text>Senha</Text>
                <TextInput style={styles.input} onChangeText={text=> setSenha(text)} secureTextEntry={true} placeholder='Insira sua senha'></TextInput>
                <Button onPress={()=> {validarLogin();}} color= '#ff457d' title="Entrar"></Button>
                <Button onPress={()=> {navigation.navigate("Criar")}} color= '#313cceff' style={{ marginTop: 10 }} title="Cadastre-se"></Button>
                <StatusBar style="auto" />
            </View>
        </ImageBackground>
    )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 40,
    backgroundColor: '#fff', 
    borderRadius: 24,
    elevation: 5,
  },
  img: {
    resizeMode: 'cover',
    width: '100%',
    height: '100%'
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#262626',
    marginBottom: 20,
    fontFamily: 'sans-serif',
    textAlign: 'center',
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#dbdbdb',
    backgroundColor: '#fafafa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    marginTop: 8,
  },
});