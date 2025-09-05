import React, { useEffect, useState } from "react";
import { SafeAreaView, View, FlatList, Text, Modal, Pressable } from "react-native";
import commonStyles from "../styles/commonStyles";
import IonIcon from 'react-native-vector-icons/Ionicons';
import { fetchUserRows } from "../services/supabase/fetchPlantio";
import { TextInput, Card, IconButton } from "react-native-paper";
import { InputCreateTheme } from "../theme/ThemeContext";
import { useTheme } from "@ui-kitten/components";

export default function Search({ navigation }) {
    const [search, setSearch] = useState('');
    const [modalExcVisible, setModalExcVisible] = useState(false);
    const [selectedPlantio, setSelectedPlantio] = useState();
    const [plantios, setPlantios] = useState([]);

    const theme = useTheme(); // Obter o tema aqui
    const InputTheme = InputCreateTheme(theme); // Criar o tema de entrada

    useEffect(() => {
        const getPlantio = async () => {
            try {
                const plantiosData = await fetchUserRows(null, search);
                setPlantios(plantiosData);
            } catch (error) {
                console.error(error); // Adicione um log para capturar erros
            }
        };

        getPlantio();
    }, [search]);

    const renderPlantio = ({ item }) => (
        <View style={styles.itemContainer}>
            <Text style={{ color: theme["text-basic-color"], fontSize: 16 }}>
                {item.nome_plantio}
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={[commonStyles.containerBody]}>
            <TextInput
                label={<Text style={{ color: theme["text-hint-color"] }}>Search</Text>}
                value={search}
                onChangeText={(text) => setSearch(text)}
                style={{ padding: 0, marginTop: 40, marginBottom: 10, backgroundColor: theme['background-basic-color-3'], borderRadius: 10 }}
                underlineColor='transparent'
                theme={{
                    colors: {
                        primary: 'transparent',
                        text: theme['text-basic-color'],
                        placeholder: 'transparent',
                    },
                }}
                textColor={theme["text-basic-color"]}
            />

            <View style={{ flex: 1, height: '100%', backgroundColor: theme['background-basic-color-3'], paddingTop: 15, paddingHorizontal: 10, borderTopLeftRadius: 10, borderTopRightRadius: 10 }}>
                {plantios.length > 0 ? (
                    plantios.map((plantio) => (
                        <Card key={plantio.id} style={{ backgroundColor: theme['background-basic-color-1'], borderRadius: 10, marginBottom: 10 }}>
                            <Card.Title
                                title={<Text style={{ color: theme['text-basic-color'] }}>{plantio.nome_plantio}</Text>}
                                subtitle={<Text style={{ color: theme['text-basic-color'] }}>Tipo: {plantio.tipo_plantio} Alertas: 0</Text>}
                                left={() => (<IonIcon name="leaf" color="#25634c" size={30} />)}
                                right={() => (
                                    <View style={{ flexDirection: 'row' }}>
                                        <IconButton icon="pencil" iconColor={theme['text-basic-color']} onPress={() => navigation.navigate("editPlantio", { itemId: plantio.id })} />
                                        <IconButton icon="delete" iconColor={theme['text-basic-color']} onPress={() => {
                                            setSelectedPlantio(plantio);
                                            setModalExcVisible(true);
                                        }} />
                                    </View>
                                )}
                            />
                        </Card>
                    ))
                ) : null}
            </View>
            {/* Modal de Exclusão */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalExcVisible}
                onRequestClose={() => setModalExcVisible(false)}>
                <View style={styles.boxExcludePlantioCenter}>
                    <View style={styles.boxExcludePlantio}>
                        <Text style={{ color: theme['text-basic-color'], marginBottom: 20 }}>Você deseja excluir a plantação?</Text>
                        <View style={{ flexDirection: "row" }}>
                            <Pressable onPress={() => setModalExcVisible(false)}>
                                <Text style={{ color: theme['text-basic-color'], marginRight: 10 }}>Cancelar</Text>
                            </Pressable>
                            <Pressable onPress={() => handleExclude(selectedPlantio?.id)}>
                                <Text style={{ color: theme['color-danger-400'] }}>Excluir</Text>
                            </Pressable>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}

const styles = {
    itemContainer: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ccc",
    },
    boxExcludePlantioCenter: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
    },
    boxExcludePlantio: {
        padding: 40,
        borderRadius: 20,
        shadowOffset: { width: -2, height: 4 },
        shadowColor: 'blue',
        shadowOpacity: 0.2,
        shadowRadius: 3,
    }
};
