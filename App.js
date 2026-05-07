import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function App() {

  // =========================
  // DADOS INTERNOS
  // =========================
  let autor = 'Josi Meira';
  let data = '07/05/2026';

  const dados = [
    { id: '1', nome: 'João' },
    { id: '2', nome: 'Maria' },
    { id: '3', nome: 'Pedro' },
    { id: '4', nome: 'Ana' },
  ];

  // =========================
  // RECUPERA ID
  // =========================
  function recuperaId(item) {
    return item.id;
  }

  // =========================
  // MOSTRA ITEM
  // =========================
  function mostraItem({ item }) {
    return (
      <Text style={styles.itemTexto}>
        {item.nome}
      </Text>
    );
  }

  return (
    <View style={styles.container}>

      {/* CARD AZUL */}
      <View style={styles.card}>

        {/* TOPO */}
        <View style={styles.topo}>
          <Text style={styles.titulo}>
            COMPONENTE LISTA
          </Text>
        </View>

        {/* LISTA */}
        <View style={styles.listaArea}>

          <FlatList
            data={dados}
            keyExtractor={recuperaId}
            renderItem={mostraItem}
          />

        </View>

        {/* RODAPÉ */}
        <View style={styles.rodape}>
          <Text style={styles.rodapeTexto}>
            {autor}
          </Text>

          <Text style={styles.rodapeTexto}>
            {data}
          </Text>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: 20,
  },

  card: {
    width: 180,
    height: 390,
    backgroundColor: '#79C7E3',
    borderRadius: 6,
    padding: 10,
  },

  topo: {
    height: 110,
    backgroundColor: '#A7D3DC',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },

  titulo: {
    color: 'red',
    fontSize: 20,
  },

  listaArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
  },

  itemTexto: {
    fontSize: 16,
    marginBottom: 5,
    color: '#000',
  },

  rodape: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#A7D3DC',
    borderRadius: 4,
    padding: 8,
  },

  rodapeTexto: {
    fontSize: 12,
    color: '#000',
  },

});