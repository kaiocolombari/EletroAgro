import React, { useEffect, useState, useCallback } from 'react';
import { Text, View, Alert, BackHandler, SafeAreaView, ScrollView, Modal, Pressable, PermissionsAndroid } from 'react-native';
import { Card, Title, IconButton } from 'react-native-paper';
import fetchWeather from '../services/fetchWeather';
import excludePlantio from "../services/supabase/excludePlantio";
import IonIcon from 'react-native-vector-icons/Ionicons';
import { fetchUserRows } from '../services/supabase/fetchPlantio';
import { supabase } from '../config/supabaseClient';
import { useTheme } from '@ui-kitten/components';
import createStyles from '../styles/HomeStyle';
import commonStyles from '../styles/commonStyles';
import { useFocusEffect } from '@react-navigation/native';
import Geolocation from 'react-native-geolocation-service';
import Banner from "../components/BannerADS";
import Paywall from "../components/PayWall";

const Home = ({ navigation }) => {
  const [user, setUser] = useState(null);
  const [clima, setClima] = useState(null);
  const [plantios, setPlantios] = useState([]);
  const [modalExcVisible, setModalExcVisible] = useState(false);
  const [selectedPlantio, setSelectedPlantio] = useState(null);
  const [location, setLocation] = useState(null);
  const [isPaywallVisible, setPaywallVisible] = useState(true);

  const theme = useTheme();
  const styles = createStyles(theme);

  const requestLocationPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: "Permissão de Localização",
          message: "Este aplicativo precisa acessar sua localização.",
          buttonNeutral: "Pergunte-me depois",
          buttonNegative: "Cancelar",
          buttonPositive: "OK"
        }
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn("Erro ao solicitar permissão de localização:", err);
      return false;
    }
  };

  const getCurrentLocation = async () => {
    const permissionGranted = await requestLocationPermission();
    if (!permissionGranted) return;

    Geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        try {
          const weatherData = await fetchWeather(latitude, longitude);
          setClima(weatherData);
        } catch (error) {
          console.error("Erro obter dados climáticos:", error);
        }
      },
      (error) => {
        console.error("Erro ao obter localização:", error);
        Alert.alert("Erro de Localização", "Não foi possível obter sua localização.");
      },
      { 
        enableHighAccuracy: true, 
        timeout: 50000, 
        maximumAge: 10000 
      }
    );
  };

  const weatherDescriptions = {
    "clear sky": "Céu limpo",
    "few clouds": "Poucas nuvens",
    "scattered clouds": "Nuvens dispersas",
    "broken clouds": "Nuvens quebradas",
    "shower rain": "Chuva rápida",
    "rain": "Chuva",
    "thunderstorm": "Trovoada",
    "snow": "Neve",
    "mist": "Névoa",
    "overcast clouds": "Nublado",
    "moderate rain": "Chuva moderada",
    "heavy intensity rain": "Chuva intensa",
    "light rain": "Chuva fraca",
  };

  const translateWeatherDescription = (description) => {
    return weatherDescriptions[description.toLowerCase()] || description;
  };

  const fetchUser = async () => {
    try {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) throw error;
      setUser(user);
    } catch (error) {
      console.error("Erro ao obter usuário:", error);
    }
  };

  const fetchPlantios = async () => {
    try {
      const data = await fetchUserRows();
      if (data && data.length > 0) {
        setPlantios(data);
      } else {
        setPlantios([]);
        Alert.alert("Aviso", "Nenhuma plantação encontrada.");
      }
    } catch (error) {
      setPlantios([]);
      Alert.alert("Erro", "Erro ao buscar plantações: " + error.message);
      console.error("Erro ao buscar plantações:", error);
    }
  };

  const handleExclude = async (id) => {
    try {
      await excludePlantio(id);
      setModalExcVisible(false);
      fetchPlantios();
    } catch (error) {
      Alert.alert("Erro", "Erro ao excluir plantação: " + error.message);
      console.error("Erro ao excluir plantação:", error);
    }
  };

  const backAction = () => {
    Alert.alert("Sair do aplicativo", "Você tem certeza que deseja sair?", [
      { text: "Cancelar", style: "cancel" },
      { text: "OK", onPress: BackHandler.exitApp }
    ]);
    return true;
  };

  useEffect(() => {
    fetchUser();
    getCurrentLocation();

    BackHandler.addEventListener('hardwareBackPress', backAction);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', backAction);
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      fetchPlantios();
    }, [])
  );

  return (
    <SafeAreaView style={commonStyles.containerBody}>
      <View style={styles.containerCima}>
        <Paywall visible={isPaywallVisible} onClose={() => setPaywallVisible(false)} />

        <Text style={{ color: 'white', fontSize: 24 }}>
          {user ? `Seja Bem-Vindo, ${user.user_metadata?.name || 'Usuário'}` : 'Seja Bem-Vindo'}
        </Text>

        <View style={styles.cardInfo}>
          {[ 
            {
              title: `${Math.floor(clima?.main?.temp ?? 0)}ºC`,
              subtitle: translateWeatherDescription(clima?.weather?.[0]?.description ?? "Erro")
            },
            {
              title: (
                <>
                  <IonIcon name="warning" color="red" size={14} />
                  <Text style={{ color: theme['text-basic-color']}}>0</Text>
                </>
              ),
              subtitle: (
                <>
                  <IonIcon name="warning" color="yellow" size={14} />
                  <Text style={{ color: theme['text-basic-color'] }}>0</Text>
                </>
              )
            }
          ].map((info, idx) => (
            <Card.Title
              key={idx}
              title={<Text style={{ color: theme['text-basic-color'] }}>{info.title}</Text>}
              subtitle={<Text style={{ color: theme['text-basic-color'] }}>{info.subtitle}</Text>}
              style={{ backgroundColor: theme['background-basic-color-3'], width: "45%", borderRadius: 20 }}
            />
          ))}
        </View>
      </View>

      <View style={[styles.container, { padding: 10, borderTopLeftRadius: 20, borderTopRightRadius: 20 }]}>
        <Title style={{ marginBottom: 20, color: theme['text-basic-color'] }}>Suas Plantações</Title>
        <ScrollView>
          {plantios.length > 0 ? (
            plantios.map((plantio) => (
              <Card
                key={plantio.id}
                style={{ backgroundColor: theme['background-basic-color-1'], borderRadius: 10, marginBottom: 10 }}
              >
                <Card.Title
                  title={<Text style={{ color: theme['text-basic-color'] }}>{plantio.nome_plantio}</Text>}
                  subtitle={<Text style={{ color: theme['text-basic-color'] }}>Tipo: {plantio.tipo_plantio} Alertas: 0</Text>}
                  left={() => (<IonIcon name="leaf" color="#25634c" size={30} />)}
                  right={() => (
                    <View style={{ flexDirection: 'row' }}>
                      <IconButton
                        icon="pencil"
                        iconColor={theme['text-basic-color']}
                        onPress={() => navigation.navigate("editPlantio", { itemId: plantio.id })}
                      />
                      <IconButton
                        icon="delete"
                        iconColor={theme['text-basic-color']}
                        onPress={() => {
                          setSelectedPlantio(plantio);
                          setModalExcVisible(true);
                        }}
                      />
                    </View>
                  )}
                />
              </Card>
            ))
          ) : (
            <Text style={{ color: theme['text-basic-color'] }}>Nenhuma plantação encontrada.</Text>
          )}
        </ScrollView>
      </View>

      {/* Modal de Exclusão */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalExcVisible}
        onRequestClose={() => setModalExcVisible(false)}
      >
        <View style={styles.boxExcludePlantioCenter}>
          <View style={styles.boxExcludePlantio}>
            <Text style={{ color: theme['text-basic-color'], marginBottom: 20 }}>Você deseja excluir a plantação?</Text>
            <View style={{ flexDirection: "row" }}>
              <Pressable onPress={() => setModalExcVisible(false)}>
                <Text style={{ color: theme['color-danger'] }}>Cancelar</Text>
              </Pressable>
              <Pressable onPress={() => handleExclude(selectedPlantio.id)}>
                <Text style={{ color: theme['color-success'], marginLeft: 10 }}>Excluir</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Home;
