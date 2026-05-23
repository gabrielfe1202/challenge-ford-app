import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import {
  getCars,
  getCarByName,
  getSimilarCars,
  checkApiHealth,
} from '../services/carService';

export default function HomeScreen({
  navigation,
}) {
  const [busca, setBusca] = useState('');
  const [carros, setCarros] = useState([]);
  const [loading, setLoading] =
    useState(false);

  const [apiStatus, setApiStatus] =
    useState('...');

  useEffect(() => {
    carregarCarros();
    verificarApi();
  }, []);

  async function verificarApi() {
    const health =
      await checkApiHealth();

    setApiStatus(health.status);
  }

  async function carregarCarros() {
    try {
      setLoading(true);

      const response = await getCars();

      setCarros(response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function pesquisar() {
    try {
      setLoading(true);

      if (!busca.trim()) {
        await carregarCarros();
        return;
      }

      const carro =
        await getCarByName(busca);

      if (!carro) {
        setCarros([]);
        return;
      }

      const similares =
        await getSimilarCars(
          carro.categoria,
          carro.id
        );

      setCarros([
        carro,
        ...similares,
      ]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  function renderItem({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate(
            'Detalhes',
            {
              carro: item,
            }
          )
        }
      >
        <Image
          source={{
            uri: item.imagem,
          }}
          style={styles.image}
        />

        <View style={styles.content}>
          <Text style={styles.name}>
            {item.nome}
          </Text>

          <Text style={styles.category}>
            {item.categoria}
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.info}>
              {item.ano}
            </Text>

            <Text style={styles.info}>
              {item.motor}
            </Text>
          </View>

          <Text style={styles.price}>
            {item.preco}
          </Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Buscar Carros
      </Text>

      <TextInput
        placeholder="Digite um modelo"
        value={busca}
        onChangeText={setBusca}
        style={styles.input}
        placeholderTextColor="#94A3B8"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={pesquisar}
      >
        <Text style={styles.buttonText}>
          Pesquisar
        </Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={{
            marginTop: 30,
          }}
        />
      ) : (
        <FlatList
          data={carros}
          keyExtractor={(item) =>
            item.id.toString()
          }
          renderItem={renderItem}
          showsVerticalScrollIndicator={
            false
          }
          contentContainerStyle={{
            paddingBottom: 40,
          }}
          ListEmptyComponent={
            <Text style={styles.emptyText}>
              Nenhum carro encontrado
            </Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    paddingTop: 60,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#0F172A',
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginRight: 8,
  },

  statusText: {
    color: '#64748B',
    fontSize: 14,
  },

  input: {
    height: 56,
    backgroundColor: '#FFF',
    borderRadius: 18,
    paddingHorizontal: 20,
    marginBottom: 15,
    fontSize: 16,
  },

  button: {
    height: 56,
    backgroundColor: '#2563EB',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 20,
  },

  image: {
    width: '100%',
    height: 220,
  },

  content: {
    padding: 20,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  category: {
    marginTop: 5,
    color: '#64748B',
    fontSize: 16,
  },

  infoRow: {
    flexDirection: 'row',
    marginTop: 12,
  },

  info: {
    marginRight: 15,
    color: '#334155',
    fontWeight: '600',
  },

  price: {
    marginTop: 15,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#64748B',
    fontSize: 16,
  },
});