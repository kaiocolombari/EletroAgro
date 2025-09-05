import { supabase } from "../config/supabaseClient";
import AsyncStorage from '@react-native-async-storage/async-storage'; // Importa o AsyncStorage

export const handleRegister = async (setLoading, setError, form) => {
    setLoading(true);
    setError(null); // Limpa o erro antes de tentar registrar

    if (form.senha !== form.confirm_senha) {
        setLoading(false);
        setError("As senhas não coincidem");
        return;
    }

    try {
        // Faz o cadastro do usuário no Supabase
        const { data: { user }, error } = await supabase.auth.signUp({
            email: form.email,
            password: form.senha,
            options: {
                data: {
                    name: form.nome  // Adiciona o nome no user_metadata
                }
            }
        });

        if (error) {
            setError(error.message);
        } else if (user) {
            // Criar um perfil na tabela `profiles` do Supabase para armazenar o nome
            const { error: profileError } = await supabase
                .from('profiles')
                .insert([{ id: user.id, nome: form.nome, email: form.email }]);

            if (profileError) {
                setError(profileError.message);
                return;
            }

            // Armazena o tema padrão 'light' no AsyncStorage
            await AsyncStorage.setItem('@user_theme', 'light');
        }
    } catch (error) {
        setError(error.message);
    } finally {
        setLoading(false);
    }
};
