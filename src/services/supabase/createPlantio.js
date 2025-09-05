import { supabase } from "../../config/supabaseClient";
import { Alert } from 'react-native';

const createPlantio = async (form) => {
  // Validação de campos obrigatórios
  if (
    !form.tipoPlantio ||
    !form.nomePlantio ||
    !form.dataPlantio ||
    !form.lat ||
    !form.lon ||
    !form.uf ||
    !form.cidade ||
    !form.raio ||
    !form.uidUser
  ) {
    Alert.alert("Por favor, preencha todos os campos obrigatórios.");
    return 0;
  }

  console.log('passei pela condicao')

  try {
    // Tentativa de inserção no Supabase
    const { data, error } = await supabase
      .from('plantio')
      .insert([
        {
          tipo_plantio: form.tipoPlantio,
          data_plantio: form.dataPlantio,
          uid_user: form.uidUser,
          cidade: form.cidade,
          nome_plantio: form.nomePlantio,
          uf: form.uf,
          lat: form.lat,
          lon: form.lon,
          raio: form.raio,
        }
      ]);

    // Logs para depuração
    console.log("Dados enviados para Supabase:", {
      tipo_plantio: form.tipoPlantio,
      data_plantio: form.dataPlantio,
      uid_user: form.uidUser,
      cidade: form.cidade,
      nome_plantio: form.nomePlantio,
      uf: form.uf,
      lat: form.lat,
      lon: form.lon,
      raio: form.raio,
    });

    if (error) {
      console.error("Erro ao inserir no Supabase:", error);
      Alert.alert("Erro", `Erro ao inserir plantio: ${error.message}`);
      return null; // Retorna null em caso de erro
    }

    Alert.alert("Sucesso", "Plantio inserido com sucesso!");
    return data; // Retorna os dados inseridos

  } catch (error) {
    console.error("Erro ao inserir plantio:", error);
    Alert.alert("Erro", `Erro ao inserir plantio: ${error.message}`);
    throw error; // Repassa o erro para possíveis tratamentos externos
  }
};

export default createPlantio;
