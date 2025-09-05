import React, { useState, useEffect, useRef, useCallback } from "react";
import { SafeAreaView, View, Animated, Alert } from "react-native";
import { Title, IconButton } from "react-native-paper";
import { useFocusEffect } from "@react-navigation/native";
import { NewPlantioForm1, NewPlantioForm2 } from "../components/formNewPlantio";
import { useTheme } from "@ui-kitten/components";
import createPlantio from "../services/supabase/createPlantio";
import ButtonCustom from "../components/Button";
import { InputCreateTheme } from "../theme/ThemeContext";
import { supabase } from "../config/supabaseClient";
import commonStyles from "../styles/commonStyles";
import createStyles from "../styles/NewPlantioStyles";
import axios from "axios";
import Geolocation from "@react-native-community/geolocation";

export default function NewPlantio({ navigation }) {
  const [form, setForm] = useState({
    tipoPlantio: "", // Agora armazena diretamente o valor (e.g., "Milho")
    dataPlantio: new Date(),
    nomePlantio: "",
    uidUser: "",
    lat: "",
    lon: "",
    uf: "",
    cidade: "",
    raio: "",
  });

  const [loading, setLoading] = useState(false);
  const [steps, setSteps] = useState(1);
  const marginAnim = useRef(new Animated.Value(40)).current;
  const borderAnim = useRef(new Animated.Value(40)).current;
  const theme = useTheme();
  const styles = createStyles(theme);
  const InputTheme = InputCreateTheme(theme);

  useFocusEffect(
    useCallback(() => {
      setForm({
        tipoPlantio: "",
        dataPlantio: new Date(),
        nomePlantio: "",
        uidUser: "",
        lat: "",
        lon: "",
        uf: "",
        cidade: "",
        raio: "",
      });
      setSteps(1);
    }, [])
  );

  useEffect(() => {
    const getCoordinates = async () => {
      try {
        Geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            setForm((prevForm) => ({
              ...prevForm,
              lat: latitude.toString(),
              lon: longitude.toString(),
            }));

            const response = await axios.get(
              `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
              {
                headers: {
                  "User-Agent": "eletroagro1/1.0 (agroeletro94@gmail.com)",
                },
              }
            );

            if (response.data?.address) {
              const { city, state } = response.data.address;
              setForm((prevForm) => ({
                ...prevForm,
                cidade: city || "",
                uf: state || "",
              }));
            } else {
              console.error("Erro ao obter endereço: dados de endereço ausentes.");
              Alert.alert("Erro", "Não foi possível obter informações do endereço.");
            }
          },
          (error) => {
            console.error("Erro ao obter localização:", error);
            Alert.alert("Erro", "Não foi possível obter a localização.");
          },
          {
            enableHighAccuracy: false,
            timeout: 30000,
            maximumAge: 10000,
          }
        );
      } catch (error) {
        console.error("Erro ao obter coordenadas:", error);
        Alert.alert("Erro", "Não foi possível obter a localização.");
      }
    };

    getCoordinates();
  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          setForm((prevForm) => ({
            ...prevForm,
            uidUser: user.id,
          }));
        }

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
          (event, session) => {
            if (session?.user) {
              setForm((prevForm) => ({
                ...prevForm,
                uidUser: session.user.id,
              }));
            }
          }
        );

        return () => subscription?.unsubscribe();
      } catch (error) {
        console.error("Erro ao obter informações do usuário:", error);
      }
    };

    fetchUser();
  }, []);

  const handlePress = async () => {
    try {
      setLoading(true);
      console.log(steps);

      if (steps === 1) {
        if (!form.nomePlantio || !form.tipoPlantio || !form.dataPlantio) {
          Alert.alert("Erro", "Preencha todos os campos obrigatórios.");
          setLoading(false);
          return;
        }

        setSteps(2);
        setLoading(false);
      } else {
        const { tipoPlantio, ...formData } = form;

        if (!tipoPlantio) {
          Alert.alert("Erro", "Campo tipoPlantio é obrigatório.");
          setLoading(false);
          return;
        }

        console.log("Dados para inserção no Supabase:", {
          ...formData,
          tipoPlantio,
        });

        const respostDeCriacao = await createPlantio({
          ...formData,
          tipoPlantio,
        });

        if (respostDeCriacao == false) {
          Alert.alert("Erro", "Preencha todos os campos obrigatórios.");
          setLoading(false);
          return;
        }

        Alert.alert("Sucesso", "Plantio criado com sucesso!");
        navigation.navigate("Home");
      }
    } catch (error) {
      console.error("Erro ao criar plantio:", error);
      Alert.alert("Erro", error.message || "Erro ao criar plantio.");
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => {
    return steps === 1 
      ? <NewPlantioForm1 form={form} styles={styles} theme={theme} InputTheme={InputTheme} setForm={setForm} />
      : <NewPlantioForm2 form={form} styles={styles} theme={theme} InputTheme={InputTheme} setForm={setForm} />;
  };

  return (
    <SafeAreaView style={commonStyles.containerBody}>
      <Animated.View
        style={[styles.container, {
          marginTop: marginAnim.interpolate({
            inputRange: [0, 40],
            outputRange: ["0%", "40%"],
          }),
          borderTopLeftRadius: borderAnim,
          borderTopEndRadius: borderAnim,
        }]}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {steps === 2 && (
            <IconButton
              icon="arrow-left-thin"
              size={30}
              iconColor={theme["text-basic-color"]}
              onPress={() => setSteps(1)}
            />
          )}
          <Title style={styles.title}>Nova Plantação</Title>
        </View>

        <View>
          {renderForm()}
        </View>

        <ButtonCustom
          title={steps === 1 ? "Continuar" : "Criar"}
          onPress={handlePress}
          disabled={loading}
        />
      </Animated.View>
    </SafeAreaView>
  );
}
