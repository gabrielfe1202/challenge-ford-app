import React from 'react';

import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

export default function DetailsScreen({
  route,
}) {
  const { carro } = route.params;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={{ uri: carro.imagem }}
        style={styles.image}
      />

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>
              {carro.nome}
            </Text>

            <Text style={styles.category}>
              {carro.categoria}
            </Text>
          </View>

          <View style={styles.priceBadge}>
            <Text style={styles.priceText}>
              {carro.preco ||
                'R$ --'}
            </Text>
          </View>
        </View>

        <View style={styles.specsGrid}>
          <View style={styles.specCard}>
            <Text style={styles.specLabel}>
              Marca
            </Text>

            <Text style={styles.specValue}>
              {carro.marca ||
                'Não informado'}
            </Text>
          </View>

          <View style={styles.specCard}>
            <Text style={styles.specLabel}>
              Modelo
            </Text>

            <Text style={styles.specValue}>
              {carro.modelo ||
                'Não informado'}
            </Text>
          </View>

          <View style={styles.specCard}>
            <Text style={styles.specLabel}>
              Ano
            </Text>

            <Text style={styles.specValue}>
              {carro.ano ||
                'Não informado'}
            </Text>
          </View>

          <View style={styles.specCard}>
            <Text style={styles.specLabel}>
              Motor
            </Text>

            <Text style={styles.specValue}>
              {carro.motor ||
                'Não informado'}
            </Text>
          </View>

          <View style={styles.specCard}>
            <Text style={styles.specLabel}>
              Combustível
            </Text>

            <Text style={styles.specValue}>
              {carro.combustivel ||
                'Não informado'}
            </Text>
          </View>

          <View style={styles.specCard}>
            <Text style={styles.specLabel}>
              Categoria
            </Text>

            <Text style={styles.specValue}>
              {carro.categoria ||
                'Não informado'}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Descrição
        </Text>

        <Text style={styles.description}>
          O {carro.nome} é um veículo moderno,
          confortável e tecnológico,
          desenvolvido para entregar ótimo
          desempenho, segurança e economia.
          Conta com motorização eficiente,
          excelente dirigibilidade e recursos
          avançados para o dia a dia.
        </Text>

        <Text style={styles.sectionTitle}>
          Especificações Técnicas
        </Text>

        <View style={styles.detailList}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>
              Potência
            </Text>

            <Text style={styles.detailValue}>
              {carro.potencia ||
                '180 cv'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>
              Torque
            </Text>

            <Text style={styles.detailValue}>
              {carro.torque ||
                '27 kgfm'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>
              Câmbio
            </Text>

            <Text style={styles.detailValue}>
              {carro.cambio ||
                'Automático'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>
              Tração
            </Text>

            <Text style={styles.detailValue}>
              {carro.tracao ||
                'Dianteira'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>
              Consumo Médio
            </Text>

            <Text style={styles.detailValue}>
              {carro.consumo ||
                '12 km/l'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>
              Velocidade Máxima
            </Text>

            <Text style={styles.detailValue}>
              {carro.velocidadeMaxima ||
                '210 km/h'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>
              0 a 100 km/h
            </Text>

            <Text style={styles.detailValue}>
              {carro.aceleracao ||
                '8.5s'}
            </Text>
          </View>

          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>
              Portas
            </Text>

            <Text style={styles.detailValue}>
              {carro.portas || '4'}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>
          Itens de Série
        </Text>

        <View style={styles.featuresContainer}>
          {[
            'Central multimídia',
            'Ar-condicionado digital',
            'Banco em couro',
            'Câmera de ré',
            'Piloto automático',
            'Sensores de estacionamento',
            'Apple CarPlay',
            'Android Auto',
          ].map((item) => (
            <View
              key={item}
              style={styles.featureTag}
            >
              <Text
                style={styles.featureText}
              >
                {item}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  image: {
    width: '100%',
    height: 320,
  },

  content: {
    backgroundColor: '#FFFFFF',
    marginTop: -35,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    padding: 25,
    paddingBottom: 40,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  category: {
    color: '#64748B',
    fontSize: 18,
    marginTop: 6,
  },

  priceBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },

  priceText: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 16,
  },

  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 30,
  },

  specCard: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,
  },

  specLabel: {
    color: '#64748B',
    fontSize: 14,
  },

  specValue: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  sectionTitle: {
    marginTop: 35,
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  description: {
    marginTop: 15,
    fontSize: 16,
    color: '#475569',
    lineHeight: 28,
  },

  detailList: {
    marginTop: 20,
  },

  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },

  detailLabel: {
    color: '#64748B',
    fontSize: 16,
  },

  detailValue: {
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 16,
  },

  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 20,
  },

  featureTag: {
    backgroundColor: '#E0E7FF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    marginRight: 10,
    marginBottom: 10,
  },

  featureText: {
    color: '#3730A3',
    fontWeight: '600',
  },

  buyButton: {
    height: 62,
    backgroundColor: '#2563EB',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },

  buyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});