// src/utils/auth.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const handleGoogleLogin = async (idToken, navigation) => {
    try {
        const response = await fetch("http://192.168.0.2/api/auth/google-login", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token: idToken }),
        });
        const data = await response.json();
        if (data.status === 'success') {
            await AsyncStorage.setItem('sessionId', data.sessionId);
            navigation.push('Home');
        } else {
            throw new Error(data.message || "Erro ao fazer login com Google");
        }
    } catch (error) {
        throw new Error("Erro ao fazer login com Google");
    }
};

export const handleLogin = async (email, senha, navigation) => {
    try {
        const formData = new FormData();
        formData.append('email', email);
        formData.append('senha', senha);

        const response = await fetch("http://192.168.0.2/api/login", {
            method: "POST",
            body: formData
        });
        const data = await response.json();
        if (data.status === 'success') {
            await AsyncStorage.setItem('sessionId', data.sessionId);
            navigation.push('Home');
        } else {
            throw new Error(data.message || "Erro ao fazer login");
        }
    } catch (error) {
        throw new Error("Erro ao fazer login");
    }
};
