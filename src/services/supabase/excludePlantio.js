import { supabase } from "../../config/supabaseClient"

export default async function excludePlantio(id) {
    const response = await supabase
        .from('plantio')
        .delete()
        .eq('id', id)

}