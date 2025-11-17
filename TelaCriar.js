import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Image, ScrollView, TextInput, Alert, ImageBackground } from 'react-native';
import { useState, useEffect } from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { auth } from './firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import firebase from 'firebase/compat/app';

export default function TelaCriar() {
    const navigation = useNavigation();

    const [nome, setNome] = useState('');
    const [login, setLogin] = useState('');
    const [telefone, setTelefone] = useState('');
    const [data, setData] = useState('');
    const [usuario, setUsuario] = useState('');
    const [senha, setSenha] = useState('');


    useEffect(() => {Alert.alert("Bem-vindo!", "Preencha seus dados para se cadastrar.");}, []);

    const criarLogin = ()=> {
      createUserWithEmailAndPassword(auth, login, senha)
      .then(userCredential => {
        const user = userCredential.user;
        console.log("Usuário criado: ", user.email);
        navigation.navigate("Login")
      })
      . catch(error => {
        alert("Erro no login: " + error.message)
      })
    }

    return (
      <ImageBackground source={require('./assets/fundo.jpg')} style={styles.img}>
        <View style={styles.container}>
            <Image style={styles.logo} source={{uri:'https://static.vecteezy.com/system/resources/previews/018/930/415/non_2x/instagram-logo-instagram-icon-transparent-free-png.png '}}></Image>

            <Text style={styles.title}>Instagram</Text>
            <Text>Insira seu nome completo:</Text>
            <TextInput style={styles.input} placeholder='Digite aqui... ' onChangeText={text=> setNome(text)}></TextInput>

            <Text>Insira seu email:</Text>
            <TextInput style={styles.input} placeholder='Digite aqui... ' onChangeText={text=> setLogin(text)}></TextInput>

            <Text>Insira seu telefone:</Text>
            <TextInput style={styles.input} placeholder='(XX) 9XXXX-XXXX: ' onChangeText={text=> setTelefone(text)}></TextInput>

            <Text>Insira sua data de nascimento:</Text>
            <TextInput style={styles.input} placeholder='(DD/MM/AAAA)' onChangeText={text=> setData(text)}></TextInput>

            <Text>Crie seu nome de usuário:</Text>
            <TextInput style={styles.input} placeholder='Digite aqui... ' onChangeText={text=> setUsuario(text)}></TextInput>

            <Text>Crie sua senha:</Text>
            <TextInput style={styles.input} placeholder='Digite aqui... ' onChangeText={text=> setSenha(text)} secureTextEntry={true}></TextInput>
            <Button color='#f15395ff' onPress={()=> {criarLogin();}}  title="Confirmar"></Button>

            <StatusBar style="auto" />
        </View>
      </ImageBackground>
    );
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