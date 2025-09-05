import React, { useEffect, useState } from 'react';
import { supabase } from '../config/supabaseClient';
import { Text, View, SafeAreaView, ScrollView } from 'react-native';
import { useTheme } from '@ui-kitten/components';
import { fetchNotificacoes } from '../services/supabase/notificacoes/read';
import IonIcon from 'react-native-vector-icons/Ionicons';
import createStyles from '../styles/NotificacaoStyle';
import { Card } from 'react-native-paper';

export default function Notificacoes({ navigation }) {
    const [user, setUser] = useState(null); // Definindo inicialmente como null
    const [notificacoes, setNotificacoes] = useState([]);

    // Tema do UI Kitten
    const theme = useTheme();
    const styles = createStyles(theme);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const { data: { user: fetchedUser }, error } = await supabase.auth.getUser();
                if (error) throw error;
                setUser(fetchedUser);
            } catch (error) {
            }
        };

        fetchUser();
    }, []);

    useEffect(() => {
        const getNotificacoes = async () => {
            try {
                if (!user) return;
                const fetchedNotificacoes = await fetchNotificacoes();
                setNotificacoes(fetchedNotificacoes);
            } catch (error) {
            }
        };

        if (user) getNotificacoes();
    }, [user]);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.containerHead}>
                <Text style={styles.title}>Notificações</Text>
            </View>
            <ScrollView style={styles.containerBody}>
                {notificacoes.length > 0 ? (
                    notificacoes.map((notificacao, index) => (
                        <Card key={index} style={{ marginBottom: 20, marginTop: 20 }}>
                            <Card.Content style={styles.cardBody}>
                                <IonIcon name="notifications" color={theme['text-hint-color']} size={30} />
                                <View style={styles.textContainer}>
                                    <Text style={styles.notificationTitle} variant="titleLarge">{notificacao.titulo}</Text>
                                    <Text style={styles.notificationBody} variant="bodyMedium">{notificacao.corpo}</Text>
                                </View>
                            </Card.Content>
                        </Card>
                    ))
                ) : (
                    <Text style={{fontSize: 14, color: theme['text-basic-color'], marginLeft: 10}}>Sem notificações disponíveis</Text>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}
