// src/screens/Cadastro.js
import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Text, Alert, Animated, Keyboard, Pressable, BackHandler } from 'react-native';
import { TextInput, Title } from 'react-native-paper';
import { handleRegister } from '../auth/Cadastro';
import { useTheme } from '@ui-kitten/components';
import ButtonCustom from '../components/Button';
import commonStyles from '../styles/commonStyles';
import { supabase } from '../config/supabaseClient';
import { InputCreateTheme } from '../theme/ThemeContext';
import { handleChange } from '../components/handleChange';
import createStyles from '../styles/CadastroStyles';

// Função principal do componente Cadastro
export default function Cadastro({ navigation }) {
    // State para armazenar os dados do formulário
    const [form, setForm] = useState({
        nome: "",
        email: "",
        senha: "",
        confirm_senha: "",
    });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);
    const [text, setText] = useState(true); // Controle do visibility do campo senha

    // Referências para animações
    const marginAnim = useRef(new Animated.Value(30)).current;
    const borderAnim = useRef(new Animated.Value(30)).current;

    // Tema do UI Kitten
    const theme = useTheme();
    const styles = createStyles(theme);
    const InputTheme = InputCreateTheme(theme);

    // Configuração do comportamento do botão de voltar no dispositivo
    useEffect(() => {
        const backAction = () => {
            if (Number(step) === 1) {
                Alert.alert(
                    "Sair do aplicativo",
                    "Você tem certeza que deseja sair?",
                    [
                        { text: "Cancelar", onPress: () => null, style: "cancel" },
                        { text: "OK", onPress: () => BackHandler.exitApp() },
                    ]
                );
            } else {
                setError(null);
                setStep(1);
            }
            return true;
        };

        BackHandler.addEventListener('hardwareBackPress', backAction);

        return () => BackHandler.removeEventListener('hardwareBackPress', backAction);
    }, [navigation, step]);

    // Animação ao abrir e fechar o teclado
    useEffect(() => {
        const keyboardDidShowListener = Keyboard.addListener(
            'keyboardDidShow',
            () => {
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
            }
        );

        const keyboardDidHideListener = Keyboard.addListener(
            'keyboardDidHide',
            () => {
                Animated.timing(marginAnim, {
                    toValue: 30,
                    duration: 300,
                    useNativeDriver: false,
                }).start();
                Animated.timing(borderAnim, {
                    toValue: 30,
                    duration: 300,
                    useNativeDriver: false,
                }).start();
            }
        );

        return () => {
            keyboardDidShowListener.remove();
            keyboardDidHideListener.remove();
        };
    }, [marginAnim]);

    return (
        <View style={commonStyles.containerBody}>
            <Animated.View style={[styles.container, {
                marginTop: marginAnim.interpolate({
                    inputRange: [0, 30],
                    outputRange: ["0%", "30%"],
                }),
                borderTopLeftRadius: borderAnim,
                borderTopEndRadius: borderAnim,
            }]}>
                <View>
                    <Title style={styles.title}>CADASTRO</Title>

                    <TextInput
                        label={<Text style={{color: theme['text-hint-color']}}>Nome</Text>}
                        value={form.nome}
                        onChangeText={text => handleChange("nome", text, setForm, form)}
                        style={styles.input}
                        underlineColor={theme['text-hint-color']}
                        selectionColor={theme['color-primary-500']}
                        theme={InputTheme}
                        textColor={theme['text-basic-color']}
                    />
                    <TextInput
                        label={<Text style={{color: theme['text-hint-color']}}>Email</Text>}
                        value={form.email}
                        onChangeText={text => handleChange("email", text, setForm, form)}
                        style={styles.input}
                        underlineColor={theme['text-hint-color']}
                        selectionColor={theme['color-primary-500']}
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
                        selectionColor={theme['color-primary-500']}
                        right={
                            <TextInput.Icon
                                icon={text ? "eye-off" : "eye"}
                                onPress={() => setText(!text)}
                                color={theme['text-hint-color']}
                            />
                        }
                        theme={InputTheme}
                        textColor={theme['text-basic-color']}
                    />
                    <TextInput
                        label={<Text style={{color: theme['text-hint-color']}}>Confirmar Senha</Text>}
                        value={form.confirm_senha}
                        secureTextEntry={text}
                        onChangeText={text => handleChange("confirm_senha", text, setForm, form)}
                        style={styles.input}
                        underlineColor={theme['text-hint-color']}
                        selectionColor={theme['color-primary-500']}
                        theme={InputTheme}
                        textColor={theme['text-basic-color']}
                    />
                    {error && <Text style={commonStyles.error}>{error}</Text>}
                    <ButtonCustom
                        title="Cadastrar"
                        onPress={() => handleRegister(setLoading, setError, form)}
                        disabled={loading}
                        style={styles.button}
                    />
                </View>
                <View style={styles.divTexto}>
                    <Pressable onPress={() => navigation.push('Login')}>
                        <Text style={styles.linkText}>Já tem cadastro? Clique aqui</Text>
                    </Pressable>
                </View>
            </Animated.View>
        </View>
    );
}

// Estilos para o componente
const styles = StyleSheet.create({


});
