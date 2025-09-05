import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Alert, Pressable, Animated, Keyboard, SafeAreaView } from 'react-native';
import { Title, TextInput } from 'react-native-paper';
import { BackHandler } from 'react-native';
import ButtonCustom from '../components/Button';
import commonStyles from '../styles/commonStyles';
import createStyles from '../styles/LoginStyles';
import { SvgXml } from 'react-native-svg';
import { supabase } from '../config/supabaseClient';
import { InputCreateTheme } from '../theme/ThemeContext';
import { googleSvg } from '../assets/GoogleLogo';
import { handleLogin } from '../auth/Login';
import * as Google from 'expo-auth-session/providers/google';
import { useTheme } from '@ui-kitten/components';
import { handleChange } from '../components/handleChange';

const GOOGLE_CLIENT_ID = '101475991493-tffvv82nobrrq4sjct8hq2djd353p4vt.apps.googleusercontent.com';

const Login = ({ navigation }) => {
    // State para armazenar dados do formulário
    const [form, setForm] = useState({ email: "", senha: "" });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [text, setText] = useState(true); // Controle do visibility do campo senha

    // Referências para animações
    const marginAnim = useRef(new Animated.Value(40)).current;
    const borderAnim = useRef(new Animated.Value(40)).current;

    // Tema do UI Kitten
    const theme = useTheme();
    const styles = createStyles(theme);
    const InputTheme = InputCreateTheme(theme);

    // Configuração da autenticação do Google
    const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
        clientId: GOOGLE_CLIENT_ID,
        scopes: ['profile', 'email'],
        redirectUri: 'https://auth.expo.io/@ederh963/eletroagro',
    });

    useEffect(() => {
        if (response?.type === 'success') {
            const { id_token } = response.params;
            handleGoogleLogin(id_token, setError, setLoading);
        }
    }, [response]);

    useEffect(() => {
        // Manipulação do botão de voltar no dispositivo
        const backAction = () => {
            Alert.alert(
                "Sair do aplicativo",
                "Você tem certeza que deseja sair?",
                [
                    { text: "Cancelar", onPress: () => null, style: "cancel" },
                    { text: "OK", onPress: () => BackHandler.exitApp() },
                ]
            );
            return true;
        };

        BackHandler.addEventListener('hardwareBackPress', backAction);
        return () => BackHandler.removeEventListener('hardwareBackPress', backAction);
    }, []);

    useEffect(() => {
        // Animação ao abrir e fechar o teclado
        const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
            Animated.timing(marginAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: false,
            }).start();
            Animated.timing(borderAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: false,
            }).start();
        });

        const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
            Animated.timing(marginAnim, {
                toValue: 40,
                duration: 300,
                useNativeDriver: false,
            }).start();
            Animated.timing(borderAnim, {
                toValue: 40,
                duration: 300,
                useNativeDriver: false,
            }).start();
        });

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, [marginAnim]);

    const handleLoginSubmit = async () => {
        const { email, senha } = form;

        if (!email || !senha) {
            setError('Preencha todos os campos.');
            return;
        }

        try {
            await handleLogin(email, senha, setError, setLoading);
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <SafeAreaView style={commonStyles.containerBody}>
            <Animated.View style={[styles.container, {
                marginTop: marginAnim.interpolate({
                    inputRange: [0, 40],
                    outputRange: ["0%", "40%"],
                }),
                borderTopLeftRadius: borderAnim,
                borderTopEndRadius: borderAnim,
            }]}>
                <View style={styles.innerContainer}>
                    <Title style={styles.title}>LOGIN</Title>
                    <TextInput
                        label={<Text style={{color: theme['text-hint-color']}}>Email</Text>}
                        value={form.email}
                        onChangeText={text => handleChange("email", text, setForm, form)}
                        underlineColor={theme['text-hint-color']}
                        selectionColor={theme['color-primary-500']}
                        style={styles.input}
                        theme={InputTheme}
                        textColor={theme['text-basic-color']}
                    />
                    <TextInput
                        label={<Text style={{color: theme['text-hint-color']}}>Senha</Text>}
                        value={form.senha}
                        secureTextEntry={text}
                        onChangeText={text => handleChange("senha", text, setForm, form)}
                        style={styles.input}
                        underlineColor={theme['text-hint-color']}
                        theme={InputTheme}
                        textColor={theme['text-basic-color']}
                        right={
                            <TextInput.Icon
                                color={theme['text-hint-color']}
                                icon={text ? "eye-off" : "eye"}
                                onPress={() => setText(!text)}
                            />
                        }
                    />
                    {error && <Text style={commonStyles.error}>{error}</Text>}
                    <ButtonCustom
                        title="Login"
                        onPress={handleLoginSubmit}
                        disabled={loading}
                        style={styles.button}
                    />
                </View>

                <Pressable style={styles.divGoogle} onPress={() => promptAsync()}>
                    <Text style={styles.googleText}>Login com</Text>
                    <SvgXml xml={googleSvg} width={30} height={30} />
                </Pressable>
                <Pressable onPress={() => navigation.push('Cadastro')}>
                    <Text style={styles.registerText}>Não tem conta? Cadastre-se</Text>
                </Pressable>
            </Animated.View>
        </SafeAreaView>
    );
};

export default Login;
