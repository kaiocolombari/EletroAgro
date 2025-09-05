import { supabase } from "../../config/supabaseClient";

// Função para buscar dados do Supabase
export const fetchUserRows = async (id = null, search = null) => {
  try {
    let response; // Variável para armazenar a resposta

    if (id) {
      response = await supabase
        .from('plantio')
        .select('*')
        .eq('id', id);
    } else if (search) {
      response = await supabase
        .from('plantio') 
        .select('*')
        .ilike('nome_plantio', `%${search}%`);
    } else {
      response = await supabase
        .from('plantio') 
        .select('*');
    }

    const { data, error } = response;

    if (error) {
      console.error("Erro ao buscar dados:", error); 
      throw new Error(error.message || "Erro desconhecido ao buscar dados.");
    }

    return data; 
  } catch (error) {
    console.error("Erro na função fetchUserRows:", error);
    throw error; 
  }
};
