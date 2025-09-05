import { supabase } from "../../../config/supabaseClient";

// Função para buscar dados do Supabase
export const fetchNotificacoes = async (idPlantio = null) => {
  try {
    let response; // Variável para armazenar a resposta

    if (idPlantio) {
      // Busca o item específico pelo ID
      response = await supabase
        .from('notificacao') // Nome da tabela
        .select('*')
        .eq('id_plantio', idPlantio);
    } else {
      // Busca todos os itens
      response = await supabase
        .from('notificacao') // Nome da tabela
        .select('*');
    }

    const { data, error } = response; // Desestrutura a resposta

    if (error) {
      throw error; // Lança erro se houver
    }

    return data;
  } catch (error) {
    
    throw error;
  }
};