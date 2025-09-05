import React, { useEffect, useState } from 'react';
import Notificacoes from '../screen/Notificacoes';
import { View } from 'react-native';
import { OneSignal } from 'react-native-onesignal';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ApplicationProvider, useTheme } from '@ui-kitten/components';
import Settings from '../screen/Settings';
import * as eva from '@eva-design/eva';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Importa AsyncStorage
import Icon from 'react-native-vector-icons/Ionicons';
import MaterialIcon from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Cadastro from '../screen/Cadastro';
import Login from '../screen/Login';
import EditPlantio from '../screen/EditPlantio';
import Home from '../screen/Home';
import NewPlantio from '../screen/NewPlantio';
import { supabase } from '../config/supabaseClient';
import Search from '../screen/Search';
import Inseto from '../screen/Inseto'; // Importando a tela Inseto
import ControlPlantacao from '../screen/ControlPlantacao'; // Nova tela ControlPlantação
import ControlPlantacao2 from '../screen/ControlPlantacao2';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const screenOptions = { headerShown: false };

const iconOptions = (name, IconComponent = Icon) => ({ color, size }) => (
  <IconComponent name={name} color={color} size={size} />
);

const HomeStack = () => (
  <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Home" component={Home} />
    <Stack.Screen name="editPlantio" component={EditPlantio} />
    <Stack.Screen name="controlPlantacao2" component={ControlPlantacao2} />
  </Stack.Navigator>
);

const SearchStack = () => (
  <Stack.Navigator initialRouteName="Search" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Search" component={Search} />
    <Stack.Screen name="editPlantio" component={EditPlantio} />
  </Stack.Navigator>
);

const AuthRoutes = () => (
  <Stack.Navigator initialRouteName="Login" screenOptions={screenOptions}>
    <Stack.Screen name="Cadastro" component={Cadastro} />
    <Stack.Screen name="Login" component={Login} />
  </Stack.Navigator>
);

const TabRoutes = ({ toggleTheme }) => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 55,
          backgroundColor: theme['background-basic-color-1'],
        },
        headerShown: false,
        tabBarActiveTintColor: '#25634c',
        tabBarInactiveTintColor: theme['text-hint-color'],
      }}
    >
      {[{
        name: 'Home', component: HomeStack, icon: iconOptions('home', MaterialCommunityIcons), BarName: 'home'
      },
      {
        name: 'Search', component: SearchStack, icon: iconOptions('search'), BarName: 'Search'
      },
      {
        name: 'Controle', component: ControlPlantacao, icon: iconOptions('leaf', MaterialCommunityIcons), BarName: 'Controle' // Nova rota Controle
      },
      {
        name: 'NewPlat', component: NewPlantio, BarName: '', icon: () => (
          <View style={{
            backgroundColor: '#25634c',
            padding: 10,
            borderRadius: 40,
            height: 60,
            width: 60,
            justifyContent: 'center',
            alignItems: 'center'
          }}>
            <Icon name="add-outline" color='white' size={40} />
          </View>
        )
      },
      {
        name: 'Notify', component: Notificacoes, icon: iconOptions('notifications-outline'), BarName: 'Notificações'
      },
      {
        name: 'Setting', component: () => <Settings toggleTheme={toggleTheme} />, icon: iconOptions('person', MaterialIcon), BarName: 'User'
      },
      {
        name: 'Inseto', component: Inseto, icon: iconOptions('bug', Icon), BarName: 'Inseto' // Nova rota para Inseto
      },
      ].map(({ name, component, icon, BarName }) => (
        <Tab.Screen key={name} name={name} component={component} options={{ tabBarIcon: icon, tabBarLabel: BarName }} />
      ))}
    </Tab.Navigator>
  );
};

export default function Routes() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(eva.light); // Estado para o tema do aplicativo

  // Carrega o tema salvo no AsyncStorage
  useEffect(() => {
    const loadTheme = async () => {
      const storedTheme = await AsyncStorage.getItem('@user_theme');
      if (storedTheme === 'dark') {
        setTheme(eva.dark); // Define o tema como dark
      } else {
        setTheme(eva.light); // Define o tema como light
      }
    };
    loadTheme();
  }, []);

  // Função para alternar o tema
  const toggleTheme = async () => {
    try {
      const temaAtual = await AsyncStorage.getItem('@user_theme');
      let novoTema;
      if (temaAtual === 'light') {
        novoTema = 'dark';
        await AsyncStorage.setItem('@user_theme', 'dark');
        setTheme(eva.dark);
      } else {
        novoTema = 'light';
        await AsyncStorage.setItem('@user_theme', 'light');
        setTheme(eva.light);
      }
    } catch (error) {
      // pass
    }
  };

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        const { data: fetchUser } = await supabase.auth.getUser();
        setUser(fetchUser);
      }
      setIsAuthenticated(!!data.session);
    };
  
    checkAuth();
  
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setIsAuthenticated(!!session);
      if (session) {
        setUser(session.user);
      } else {
        setUser(null);
      }
    });
  
    return () => {
      if (authListener && typeof authListener.unsubscribe === 'function') {
        authListener.unsubscribe();
      }
    };
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      OneSignal.initialize("47e68d97-87ec-4f3f-a478-fdc9d57be42f");

      if (user && user.user_metadata?.email) {
        OneSignal.User.addEmail(user.user_metadata.email);
      }

      OneSignal.Notifications.requestPermission(true);

      OneSignal.Notifications.addEventListener('click', (event) => {
        console.log('OneSignal: notification clicked:', event);
      });

      return () => {
        OneSignal.Notifications.removeEventListener('click');
      };
    }
  }, [isAuthenticated, user]);

  if (isAuthenticated === null) return null;

  return (
    <ApplicationProvider {...eva} theme={theme}>
      <NavigationContainer>
        {isAuthenticated ? <TabRoutes toggleTheme={toggleTheme} /> : <AuthRoutes />}
      </NavigationContainer>
    </ApplicationProvider>
  );
}
