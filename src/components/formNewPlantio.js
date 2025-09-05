import React, { useEffect } from "react";
import { TextInput, Text } from "react-native-paper";
import { Layout, Datepicker, Select, SelectItem } from "@ui-kitten/components";
import Geolocation from "@react-native-community/geolocation";
import { handleChange } from "./handleChange";

export const NewPlantioForm1 = ({ form, styles, theme, InputTheme, setForm }) => {
  const tipos = [
    "Milho", 
    "Soja", 
    "Trigo", 
    "Arroz", 
    "Cana-de-Açúcar", 
    "Café", 
    "Algodão", 
    "Hortaliças", 
    "Frutas"
  ];

  return (
    <>
      <TextInput
        label={<Text style={{ color: theme["text-hint-color"] }}>Nome Plantio</Text>}
        value={form.nomePlantio}
        onChangeText={(text) => handleChange("nomePlantio", text, setForm, form)}
        style={styles.input}
        underlineColor={theme["text-hint-color"]}
        theme={InputTheme}
        textColor={theme["text-basic-color"]}
      />
      <Layout style={{ backgroundColor: "transparent" }}>
        <Select
          label={<Text style={{ color: theme["text-hint-color"] }}>Tipo de Plantio</Text>}
          selectedIndex={
            form.tipoPlantio ? tipos.indexOf(form.tipoPlantio) : null
          }
          onSelect={(index) => {
            const tipoSelecionado = tipos[index.row];
            handleChange("tipoPlantio", tipoSelecionado, setForm, form);
          }}
        >
          {tipos.map((tipo, idx) => (
            <SelectItem title={tipo} key={idx} />
          ))}
        </Select>
      </Layout>
      <Layout style={{ backgroundColor: "transparent" }}>
        <Datepicker
          label="Data Plantio"
          date={form.dataPlantio}
          onSelect={(nextDate) => handleChange("dataPlantio", nextDate, setForm, form)}
        />
      </Layout>
    </>
  );
};

export const NewPlantioForm2 = ({ form, styles, theme, InputTheme, setForm }) => {
  useEffect(() => {
    if (!form?.lat || !form?.lon) {
      const getLocation = async () => {
        try {
          Geolocation.getCurrentPosition(
            (position) => {
              const { latitude, longitude } = position.coords;
              setForm((prevForm) => ({
                ...prevForm,
                lat: latitude.toString(),
                lon: longitude.toString(),
              }));
            },
            (error) => {
              console.error("Erro ao obter localização:", error);
            },
            {
              enableHighAccuracy: false,
              timeout: 120000,
              maximumAge: 10000,
            }
          );
        } catch (error) {
          console.error("Erro ao obter localização:", error);
        }
      };
      getLocation();
    }
  }, [form.lat, form.lon, setForm]);

  return (
    <>
      <TextInput
        label={<Text style={{ color: theme["text-hint-color"] }}>Latitude</Text>}
        value={form.lat || ""}
        onChangeText={(text) => handleChange("lat", text, setForm, form)}
        style={styles.input}
        underlineColor={theme["text-hint-color"]}
        theme={InputTheme}
        textColor={theme["text-basic-color"]}
      />
      <TextInput
        label={<Text style={{ color: theme["text-hint-color"] }}>Longitude</Text>}
        value={form.lon || ""}
        onChangeText={(text) => handleChange("lon", text, setForm, form)}
        style={styles.input}
        underlineColor={theme["text-hint-color"]}
        theme={InputTheme}
        textColor={theme["text-basic-color"]}
      />
      <TextInput
        label={<Text style={{ color: theme["text-hint-color"] }}>Raio (Km)</Text>}
        value={form.raio || ""}
        onChangeText={(text) => handleChange("raio", text, setForm, form)}
        style={styles.input}
        underlineColor={theme["text-hint-color"]}
        theme={InputTheme}
        textColor={theme["text-basic-color"]}
      />
    </>
  );
};
