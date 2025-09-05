import { supabase } from "../config/supabaseClient"

export const handleLogin = async (email, senha, setError, setLoading) => {
    setLoading(true);
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password: senha,
        });

        if (error) throw error;

        console.log('Login bem-sucedido:', data);
    } catch (error) {
        setError(error.message || 'Ocorreu um erro ao tentar fazer login.');
    } finally {
        setLoading(false);
    }
};

export const handleGoogleLogin = async (idToken, setError, setLoading) => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        token: idToken,
    });

    if (error) {
        setError(error.message || 'Erro ao fazer login com Google.');
    } else {
        console.log('Login com Google bem-sucedido');
    }
    setLoading(false);
};