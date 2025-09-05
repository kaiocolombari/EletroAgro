import React, { useState, useRef, useEffect } from "react";
import { SafeAreaView, View, Keyboard, Animated, Text, ScrollView } from "react-native";
import { IconButton, Title, TextInput } from "react-native-paper";
import { useFocusEffect } from '@react-navigation/native';
import { IndexPath, Layout, Select, SelectItem, useTheme, Datepicker } from "@ui-kitten/components";
import ButtonCustom from "../components/Button";
import { editarPlantioSup } from "../services/supabase/editPlantio";
import fetchLocation from "../services/fetchLocation";
import { fetchUserRows } from '../services/supabase/fetchPlantio';
import formEditPlantio from "../components/formEditPlantio";
import { InputCreateTheme } from "../theme/ThemeContext";
import { supabase } from "../config/supabaseClient";
import commonStyles from "../styles/commonStyles";
import createStyles from "../styles/NewPlantioStyles";

export default function EditPlantio({ route, navigation }) {
  const { itemId } = route.params;
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(false);
  const marginAnim = useRef(new Animated.Value(40)).current;
  const borderAnim = useRef(new Animated.Value(40)).current;
  const theme = useTheme();
  const styles = createStyles(theme);
  const InputTheme = InputCreateTheme(theme);

  // Função para buscar os dados da plantação
  const fetchPlantios = async () => {
    try {
      const data = await fetchUserRows(itemId);
      setForm(data[0] || null);
    } catch (error) {
      setForm(null);
    }
  };

  // Efeito para buscar dados do usuário e plantações
  useFocusEffect(
    React.useCallback(() => {
      fetchPlantios();
    }, [])
  );

  // Efeito para buscar o usuário autenticado
  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) return;

      setForm((prevForm) => ({ ...prevForm, uidUser: user?.id }));
    };
    fetchUser();
  }, []);

  // Efeito para animar a visualização com o teclado
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener("keyboardDidShow", () => {
      Animated.timing(marginAnim, { toValue: 0, duration: 300, useNativeDriver: false }).start();
      Animated.timing(borderAnim, { toValue: 0, duration: 300, useNativeDriver: false }).start();
    });

    const keyboardDidHideListener = Keyboard.addListener("keyboardDidHide", () => {
      Animated.timing(marginAnim, { toValue: 40, duration: 300, useNativeDriver: false }).start();
      Animated.timing(borderAnim, { toValue: 40, duration: 300, useNativeDriver: false }).start();
    });

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, [marginAnim, borderAnim]);

  return (
    <SafeAreaView style={commonStyles.containerBody}>
      <Animated.View
        style={[
          styles.container,
          {
            marginTop: marginAnim.interpolate({
              inputRange: [0, 40],
              outputRange: ["0%", "40%"],
            }),
            borderTopLeftRadius: borderAnim,
            borderTopEndRadius: borderAnim,
          },
        ]}
      >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <IconButton icon="arrow-left-thin" size={30} iconColor={theme['text-basic-color']} onPress={(e) => navigation.goBack()} />
            <Title style={{ fontSize: 22, color: theme["text-basic-color"] }}>Editar Plantação</Title>
          </View>

          <View>
            {formEditPlantio(form, styles, theme, InputTheme, setForm)}
          </View>

          <ButtonCustom
            title="Salvar"
            onPress={async () => {
              setLoading(true);
              try {
                const coord = { coords: { latitude: form.lat, longitude: form.lon } }; // Simulação de coord
                const locationData = await fetchLocation(coord.coords.latitude, coord.coords.longitude);

                if (locationData && !locationData.error) {
                  const cidade = locationData.address.town || locationData.address.city_district || locationData.address.municipality || '';
                  const estado = locationData.address.state || '';

                  if (!cidade || !estado) throw new Error("Longitude e Latitude Inválida");

                  await editarPlantioSup({
                    ...form,
                    cidade: cidade,
                    uf: estado
                  });
                  navigation.navigate('Home');
                }
              } catch (error) {
              } finally {
                setLoading(false);
              }
            }}
            disabled={loading}
          />
      </Animated.View>
    </SafeAreaView>
  );
}