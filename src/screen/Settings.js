import React from 'react';
import { SafeAreaView, View, Text } from 'react-native';
import { Card } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native'; // Navegação
import { useTheme } from '@ui-kitten/components';
import createStyles from '../styles/SettingStyle';
import { supabase } from '../config/supabaseClient';


export default function Settings({ toggleTheme }) {
    // Tema do UI Kitten
    const theme = useTheme();
    const styles = createStyles(theme);
    const navigation = useNavigation(); // Hook de navegação

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.containerHead}>
                <Text style={styles.title}>Configurações</Text>
            </View>
            <View style={styles.containerBody}>
                <Card style={styles.card} onPress={toggleTheme}>
                    <Card.Title title={<Text style={{ color: theme['text-basic-color'] }}>Alterar Tema</Text>} />
                </Card>
                <Card style={styles.card} onPress={() => {
                    // Implementar alteração de senha aqui
                }}>
                    <Card.Title title={<Text style={{ color: theme['text-basic-color'] }}>Alterar Senha</Text>} />
                </Card>
                <Card style={styles.card}>
                    <Card.Title title={<Text style={{ color: theme['text-basic-color'] }}>Alterar Plano</Text>} />
                </Card>
                {/* Novo card que leva à tela Inseto */}
                <Card style={styles.card} onPress={() => navigation.navigate('Inseto')}>
                    <Card.Title title={<Text style={{ color: theme['text-basic-color'] }}>Ir para Inseto</Text>} />
                </Card>
                <Card style={styles.card} onPress={() => supabase.auth?.signOut()}>
                    <Card.Title title={<Text style={{ color: 'red' }}>Sair</Text>} />
                </Card>
            </View>
        </SafeAreaView>
    );
}
