import { StyleSheet, Text, View, Button, Image, ScrollView, TextInput, Alert, ImageBackground, FlatList } from 'react-native';

export default function TelaFinal(){
    return(
        <ImageBackground source={require('./assets/fundo.jpg')} style={styles.img}>
              <View style={styles.container}>
                <View style={styles.card}>
                  <Text style={styles.title}>Agora sim!</Text>
                  <Text style={styles.text}>Perfil finalizado. Agora você pode desfrutar da nossa ferramenta a vontade!</Text>
                </View>
              </View>
        </ImageBackground>
    )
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