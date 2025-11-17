import { StyleSheet, Text, View, Button, Image, ScrollView, TextInput, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TelaCriar from './TelaCriar';
import TelaHome  from './TelaHome';
import TelaLogin from './TelaLogin';
import TelaFinal from './TelaFinal';

const Stack = createNativeStackNavigator();

export default function App() {
  return(
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={TelaLogin} />
        <Stack.Screen name="Home" component={TelaHome}/>
        <Stack.Screen name="Criar" component={TelaCriar}/>
        <Stack.Screen name="Final" component={TelaFinal}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

