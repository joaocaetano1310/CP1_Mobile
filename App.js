import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import { SafeAreaView } from 'react-native';
import { View } from 'react-native';
import { Text } from 'react-native';
import { TextInput } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { StyleSheet } from 'react-native';
import { ScrollView } from 'react-native';
import { Alert } from 'react-native';

export default function App() {
  const [nome, setNome] = useState('');
  const [curso, setCurso] = useState('');
  const [disciplina, setDisciplina] = useState('');
  const [descricao, setDescricao] = useState('');

  const [cadastroEnviado, setCadastroEnviado] = useState(null);

  useEffect(() => {
    console.log('App iniciado com sucesso.');
  }, []);

  function handleEnviar() {
    if (
      nome.trim() === '' ||
      curso.trim() === '' ||
      disciplina.trim() === '' ||
      descricao.trim() === ''
    ) {
      Alert.alert('Atenção', 'Preencha todos os campos antes de enviar.');
      return;
    }

    setCadastroEnviado({
      nome,
      curso,
      disciplina,
      descricao,
    });
  }

  function handleLimpar() {
    setNome('');
    setCurso('');
    setDisciplina('');
    setDescricao('');
    setCadastroEnviado(null);
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>FIAP - CP1 Mobile</Text>
        <Text style={styles.subtitulo}>Formulário de Cadastro</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Nome</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu nome..."
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.label}>Curso</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu curso..."
            value={curso}
            onChangeText={setCurso}
          />

          <Text style={styles.label}>Disciplina</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite a disciplina..."
            value={disciplina}
            onChangeText={setDisciplina}
          />

          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={[styles.input, styles.inputDescricao]}
            placeholder="Escreva uma breve apresentação sobre você..."
            value={descricao}
            onChangeText={setDescricao}
            multiline
            numberOfLines={4}
          />

          <TouchableOpacity style={styles.botao} onPress={handleEnviar}>
            <Text style={styles.textoBotao}>Enviar cadastro</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.botaoSecundario} onPress={handleLimpar}>
            <Text style={styles.textoBotaoSecundario}>Limpar</Text>
          </TouchableOpacity>
        </View>

        {cadastroEnviado && (
          <View style={styles.cardResultado}>
            <Text style={styles.resultadoTitulo}>Dados cadastrados</Text>

            <View style={styles.linhaResultado}>
              <Text style={styles.chave}>Nome:</Text>
              <Text style={styles.valor}>{cadastroEnviado.nome}</Text>
            </View>

            <View style={styles.linhaResultado}>
              <Text style={styles.chave}>Curso:</Text>
              <Text style={styles.valor}>{cadastroEnviado.curso}</Text>
            </View>

            <View style={styles.linhaResultado}>
              <Text style={styles.chave}>Disciplina:</Text>
              <Text style={styles.valor}>{cadastroEnviado.disciplina}</Text>
            </View>

            <View style={styles.linhaDescricao}>
              <Text style={styles.chave}>Descrição:</Text>
              <Text style={styles.valor}>{cadastroEnviado.descricao}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#282829',
  },
  content: {
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF0055',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: '#FF0055',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#282829',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 6,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    backgroundColor: '#f9fafb',
  },
  inputDescricao: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  botao: {
    backgroundColor: '#FF0055',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botaoSecundario: {
    borderWidth: 1,
    borderColor: '#FF0055',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  textoBotaoSecundario: {
    color: '#FF0055',
    fontSize: 16,
    fontWeight: '600',
  },
  cardResultado: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  resultadoTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FF0055',
    marginBottom: 14,
  },
  linhaResultado: {
    marginBottom: 10,
  },
  linhaDescricao: {
    marginTop: 4,
  },
  chave: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 3,
  },
  valor: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 22,
  },
});