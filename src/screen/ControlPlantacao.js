import React, { useEffect, useState } from 'react';
import { Text, View, Alert, Modal, SafeAreaView, ScrollView } from 'react-native';
import { Card, IconButton } from 'react-native-paper';
import { fetchUserRows } from '../services/supabase/fetchPlantio';
import { useTheme } from '@ui-kitten/components';
import commonStyles from '../styles/commonStyles';
import createStyles from '../styles/HomeStyle';

const ControlPlantacao = ({ navigation }) => {
  const [plantios, setPlantios] = useState([]);
  const [modalExcVisible, setModalExcVisible] = useState(false);
  const [selectedPlantio, setSelectedPlantio] = useState(null);
  const theme = useTheme();
  const styles = createStyles(theme);

  const fetchPlantios = async () => {
    try {
      const data = await fetchUserRows();
      if (data && data.length > 0) {
        setPlantios(data);
      } else {
        setPlantios([]);
        Alert.alert('Aviso', 'Nenhuma plantação encontrada.');
      }
    } catch (error) {
      setPlantios([]);
      Alert.alert('Erro', 'Erro ao buscar plantações: ' + error.message);
      console.error('Erro ao buscar plantações:', error);
    }
  };

  const handleExclude = async (id) => {
    try {
      setModalExcVisible(false);
      fetchPlantios();
    } catch (error) {
      Alert.alert('Erro', 'Erro ao excluir plantação: ' + error.message);
      console.error('Erro ao excluir plantação:', error);
    }
  };

  useEffect(() => {
    fetchPlantios();
  }, []);

  return (
    <SafeAreaView style={commonStyles.containerBody}>
      <View style={styles.containerCima}>
        <Text style={{ color: 'white', fontSize: 24 }}>
          Controle de Plantações
        </Text>
      </View>

      <View style={[styles.container, { padding: 10, borderTopLeftRadius: 20, borderTopRightRadius: 20 }]}>
        <ScrollView>
          {plantios.length > 0 ? (
            plantios.map((plantio) => (
              <Card
                key={plantio.id}
                onPress={() => navigation.navigate('viewPlantio', { itemId: plantio.id })}
                style={{ backgroundColor: theme['background-basic-color-1'], borderRadius: 10, marginBottom: 10 }}
              >
                <Card.Title
                  title={<Text style={{ color: theme['text-basic-color'] }}>{plantio.nome_plantio}</Text>}
                  subtitle={<Text style={{ color: theme['text-basic-color'] }}>Tipo: {plantio.tipo_plantio} Alertas: 0</Text>}
                  left={() => (
                    <IconButton
                      icon="leaf"
                      iconColor="#25634c"
                      size={30}
                    />
                  )}
                  right={() => (
                    <View style={{ flexDirection: 'row' }}>
                      <IconButton
                        icon="dots-vertical"
                        iconColor={theme['text-basic-color']}
                        onPress={() => navigation.navigate('controlPlantacao2', { itemId: plantio.id })}
                      />
                    </View>
                  )}
                />
              </Card>
            ))
          ) : (
            <Text style={{ color: theme['text-basic-color'] }}>Nenhuma plantação encontrada.</Text>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default ControlPlantacao;
