import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Importar as telas
import LoginScreen from './src/screens/LoginScreen';

// Criar o "Stack" de navegação (pilha de telas)
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator 
          initialRouteName="Login"
          screenOptions={{
            headerShown: false // Esconde a barra de título padrão (vamos criar a nossa própria)
          }}
        >
          <Stack.Screen name="Login" component={LoginScreen} />
          {/* Futuramente adicionaremos: <Stack.Screen name="Dashboard" component={DashboardScreen} /> */}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}