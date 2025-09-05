import React, { useEffect, useState, useRef } from 'react';
import { View, Text, ScrollView, Button, Animated, Easing } from 'react-native';
import { fetchUserRows } from '../services/supabase/fetchPlantio';
import { useTheme } from '@ui-kitten/components';
import { Card, IconButton, ProgressBar } from 'react-native-paper';
import createStyles from '../styles/createStyles';

const plantioCiclos = {
  Milho: 120,
  Soja: 150,
  Trigo: 100,
  Arroz: 120,
  "Cana-de-Açúcar": 300,
  Café: 365,
  Algodão: 180,
  Hortaliças: 60,
  Frutas: 180,
};

const ControlPlantacao2 = ({ route, navigation }) => {
  const { itemId } = route.params;
  const [plantio, setPlantio] = useState(null);
  const [progress, setProgress] = useState({
    irrigacao: 0,
    poda: 0,
    colheita: 0,
  });

  const rotation = useRef(new Animated.Value(0)).current;
  const theme = useTheme();
  const styles = createStyles(theme); 

  const fetchPlantioDetails = async () => {
    try {
      const data = await fetchUserRows(itemId);
      setPlantio(data[0]);
    } catch (error) {
      console.error('Erro ao buscar detalhes da plantação:', error);
    }
  };

  const calcularProgresso = () => {
    if (plantio) {
      const dataPlantio = new Date(plantio.data_plantio);
      const dataAtual = new Date();
      const diasPlantio = Math.floor((dataAtual - dataPlantio) / (1000 * 60 * 60 * 24));
      const cicloTotal = plantioCiclos[plantio.tipo_plantio] || 0;

      setProgress({
        irrigacao: Math.min(((diasPlantio % 7) / 7) * 100, 100),
        poda: Math.min(((diasPlantio % 30) / 30) * 100, 100),
        colheita: Math.min((diasPlantio / cicloTotal) * 100, 100),
      });
    }
  };

  useEffect(() => {
    fetchPlantioDetails();
  }, [itemId]);

  useEffect(() => {
    calcularProgresso();
  }, [plantio]);

  const iniciarAnimacao = () => {
    rotation.setValue(0); 
    Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
      { iterations: 1 }
    ).start();
  };

  const handleRefresh = () => {
    iniciarAnimacao();
    calcularProgresso(); 
  };

  if (!plantio) {
    return <Text style={{ color: theme['text-basic-color'], textAlign: 'center' }}>Carregando...</Text>;
  }

  const calcularProximaData = (intervaloDias) => {
    const dataPlantio = new Date(plantio.data_plantio);
    const dataAtual = new Date();
    const diasPlantio = Math.floor((dataAtual - dataPlantio) / (1000 * 60 * 60 * 24));
    const diasRestantes = intervaloDias - (diasPlantio % intervaloDias);
    const proximaData = new Date(dataAtual);
    proximaData.setDate(dataAtual.getDate() + diasRestantes);
    return proximaData.toLocaleDateString();
  };

  const renderControleAtividades = () => (
    <View>
      <Card style={styles.card}>
        <View style={styles.cardContent}>
          <IconButton icon="water" size={30} color={theme['color-primary-500']} />
          <Text style={styles.cardTitle}>Irrigação</Text>
          <Text style={styles.progressText}>{progress.irrigacao.toFixed(1)}%</Text>
        </View>
        <ProgressBar progress={progress.irrigacao / 100} color={theme['color-primary-500']} style={styles.progressBar} />
        <Text style={styles.dueDate}>Próxima irrigação: {calcularProximaData(7)}</Text>
      </Card>

      <Card style={styles.card}>
        <View style={styles.cardContent}>
          <IconButton icon="grass" size={30} color={theme['color-primary-500']} />
          <Text style={styles.cardTitle}>Poda</Text>
          <Text style={styles.progressText}>{progress.poda.toFixed(1)}%</Text>
        </View>
        <ProgressBar progress={progress.poda / 100} color={theme['color-primary-500']} style={styles.progressBar} />
        <Text style={styles.dueDate}>Próxima poda: {calcularProximaData(30)}</Text>
      </Card>

      <Card style={styles.card}>
        <View style={styles.cardContent}>
          <IconButton icon="sickle" size={30} color={theme['color-primary-500']} />
          <Text style={styles.cardTitle}>Colheita</Text>
          <Text style={styles.progressText}>{progress.colheita.toFixed(1)}%</Text>
        </View>
        <ProgressBar progress={progress.colheita / 100} color={theme['color-primary-500']} style={styles.progressBar} />
        <Text style={styles.dueDate}>Próxima colheita: {calcularProximaData(plantioCiclos[plantio.tipo_plantio] || 0)}</Text>
      </Card>
    </View>
  );

  return (
    <ScrollView style={{ backgroundColor: theme['background-basic-color-1'] }}>
      <View style={[styles.container, { padding: 20 }]}>
        <Text style={styles.header}>{plantio.nome_plantio}</Text>

        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Tipo de Plantio</Text>
          <Text style={styles.cardText}>{plantio.tipo_plantio}</Text>

          <Text style={styles.cardTitle}>Data de Plantio</Text>
          <Text style={styles.cardText}>{plantio.data_plantio}</Text>

          <Text style={styles.cardTitle}>Alertas</Text>
          <Text style={styles.cardText}>0</Text>

          {/* Botão de refresh */}
          <Animated.View
            style={{
              position: 'absolute',
              top: -15,
              right: -5,
              transform: [
                {
                  rotate: rotation.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '360deg'],
                  }),
                },
              ],
            }}
          >
            <IconButton
              icon="reload"
              size={24}
              color={theme['color-primary-500']}
              onPress={handleRefresh}
            />
          </Animated.View>
        </Card>

        <Text style={styles.sectionTitle}>Progresso das Atividades</Text>
        {renderControleAtividades()}

        <View style={styles.buttonContainer}>
          <Button
            title="Voltar"
            color={theme['color-primary-500']}
            onPress={() => navigation.goBack()}
          />
        </View>
      </View>
    </ScrollView>
  );
};

export default ControlPlantacao2;
