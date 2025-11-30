// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoadingScreen from './screens/LoadingScreen';
import Home from './screens/Home';
import AddNote from './screens/AddNote';
import ViewNote from './screens/ViewNote';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Loading" component={LoadingScreen} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="ViewNote" component={ViewNote} />
        <Stack.Screen name="AddNote" component={AddNote} options={({ route }) => ({
          headerShown: true,
          title: route.params?.note ? 'Modifier Note' : 'Ajouter Note'
        })} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
