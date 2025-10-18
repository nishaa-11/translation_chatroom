import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { AuthContextProvider } from './src/context/AuthContext';
import LoginScreen from './src/screens/LoginScreen';
import ChatScreen from './src/screens/ChatScreen';

const Stack = createStackNavigator();

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState(null);

  useEffect(() => {
    // Simulate a loading time for authentication
    setTimeout(() => {
      // Here you would typically check for user authentication
      const token = null; // Replace with actual token retrieval logic
      setUserToken(token);
      setIsLoading(false);
    }, 1000);
  }, []);

  if (isLoading) {
    return null; // You can return a loading spinner here
  }

  return (
    <AuthContextProvider>
      <NavigationContainer>
        <Stack.Navigator>
          {userToken == null ? (
            <Stack.Screen name="Login" component={LoginScreen} />
          ) : (
            <Stack.Screen name="Chat" component={ChatScreen} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AuthContextProvider>
  );
};

export default App;