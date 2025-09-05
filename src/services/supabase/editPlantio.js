import { supabase } from "../../config/supabaseClient";

export async function editarPlantioSup(Dados) {
    try {
        const { data, error } = await supabase
            .from('plantio')
            .update({
                cidade: Dados.cidade,
                uf: Dados.uf,
                tipo_plantio: Dados.tipo_plantio,
                nome_plantio: Dados.nome_plantio,
                data_plantio: Dados.data_plantio,
                raio: Dados.raio
            })
            .eq('id', Dados.id)
            .select()
    } catch (e) {
        console.log(e);
    }
}