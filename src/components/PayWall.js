import React, { useState, useRef, useEffect } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated } from 'react-native';
import { MaterialIcons, FontAwesome } from '@expo/vector-icons';

export default function Paywall({ visible, onClose }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const rotationY = useRef(new Animated.Value(0)).current;

  const startFlipRotation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(rotationY, { toValue: 1, duration: 1000, useNativeDriver: true }),
        Animated.timing(rotationY, { toValue: 0, duration: 1000, useNativeDriver: true }),
      ])
    ).start();
  };

  useEffect(() => {
    if (selectedPlan) {
      startFlipRotation();
    } else {
      rotationY.stopAnimation();
      rotationY.setValue(0);
    }
  }, [selectedPlan]);

  const plans = {
    Standard: {
      price: "Grátis",
      features: [
        { text: "Controle de plantação", available: true },
        { text: "Dados climáticos", available: true },
        { text: "Histórico de dados climáticos", available: false },
        { text: "Versão sem anúncios", available: false },
        { text: "Identificar insetos por foto", available: false },
        { text: "Alertas de mudanças climáticas", available: false },
        { text: "Recomendação de plantação", available: false },
        { text: "Ajuda com tempo de plantação, poda, etc.", available: false },
        { text: "Controle contra pragas", available: false },
      ],
    },
    Gold: {
      price: "R$ 49,99",
      features: [
        { text: "Controle de plantação", available: true },
        { text: "Dados climáticos", available: true },
        { text: "Histórico de dados climáticos", available: true },
        { text: "Versão sem anúncios", available: true },
        { text: "Identificar insetos por foto", available: true },
        { text: "Alertas de mudanças climáticas", available: true },
        { text: "Recomendação de plantação", available: false },
        { text: "Ajuda com tempo de plantação, poda, etc.", available: false },
        { text: "Controle contra pragas", available: false },
      ],
    },
    Platinum: {
      price: "R$ 99,99",
      features: [
        { text: "Controle de plantação", available: true },
        { text: "Dados climáticos", available: true },
        { text: "Histórico de dados climáticos", available: true },
        { text: "Versão sem anúncios", available: true },
        { text: "Identificar insetos por foto", available: true },
        { text: "Alertas de mudanças climáticas", available: true },
        { text: "Recomendação de plantação", available: true },
        { text: "Ajuda com tempo de plantação, poda, etc.", available: true },
        { text: "Controle contra pragas", available: true },
      ],
    },
  };

  const rotateYIcon = rotationY.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <TouchableOpacity style={styles.closeIcon} onPress={onClose}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Assine para desbloquear</Text>
          <Text style={styles.description}>
            Obtenha acesso a recursos exclusivos com nossa assinatura premium!
          </Text>

          <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.scrollContent}>
            {Object.keys(plans).map((plan) => (
              <TouchableOpacity
                key={plan}
                style={[
                  styles.planBox,
                  selectedPlan === plan && styles.selectedPlanBox,
                  plan === "Standard" && styles.standardPlanBox,
                ]}
                onPress={() => plan !== "Standard" && setSelectedPlan(plan)}
                disabled={plan === "Standard"}
              >
                <View style={styles.planHeader}>
                  <Text style={styles.planTitle}>{plan}</Text>
                  {plan === "Gold" && (
                    <Animated.View
                      style={{
                        transform: [{ rotateY: selectedPlan === "Gold" ? rotateYIcon : '0deg' }],
                      }}
                    >
                      <FontAwesome name="star" size={14} color="#FFD700" />
                    </Animated.View>
                  )}
                  {plan === "Platinum" && (
                    <Animated.View
                      style={{
                        transform: [{ rotateY: selectedPlan === "Platinum" ? rotateYIcon : '0deg' }],
                      }}
                    >
                      <FontAwesome name="diamond" size={14} color="#E5E4E2" />
                    </Animated.View>
                  )}
                </View>
                <Text style={styles.planPrice}>{plans[plan].price} {plan !== "Standard" && "/ mês"}</Text>

                <View style={styles.featuresList}>
                  {plans[plan].features.map((feature, index) => (
                    <View style={styles.feature} key={index}>
                      <MaterialIcons
                        name={feature.available ? "check-circle" : "cancel"}
                        size={13}
                        color={feature.available ? "green" : "red"}
                      />
                      <Text style={styles.featureText}>{feature.text}</Text>
                    </View>
                  ))}
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity
            style={styles.subscribeButton}
            onPress={() => alert(`Assinatura ${selectedPlan} selecionada`)}
            disabled={!selectedPlan}
          >
            <Text style={styles.subscribeButtonText}>Assine Agora</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    width: '80%',
    height: '80%',
    padding: 20,
    backgroundColor: 'white',
    borderRadius: 10,
    alignItems: 'center',
    position: 'relative',
  },
  closeIcon: {
    position: 'absolute',
    top: 10,
    right: 10,
  },
  closeText: {
    fontSize: 15,
    color: '#000',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
  },
  scrollContainer: {
    width: '100%',
    marginBottom: 20,
  },
  scrollContent: {
    alignItems: 'center',
  },
  planBox: {
    width: '100%',
    padding: 10,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 8,
    marginVertical: 5,
  },
  standardPlanBox: {
    backgroundColor: '#f0f0f0',
  },
  selectedPlanBox: {
    borderColor: '#000',
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  planTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    
  },
  planPrice: {
    fontSize: 14,
    marginBottom: 8,
  },
  featuresList: {
    marginTop: 8,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  featureText: {
    marginLeft: 5,
    fontSize: 12,
  },
  subscribeButton: {
    backgroundColor: '#6200ee',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  subscribeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
