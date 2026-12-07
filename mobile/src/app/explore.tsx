
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  Pressable,
  TextInput,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../supabase';

// Define a estrutura dos dados de cada questão
type Questao = {
  num_qst: number;
  nome_tema: string;
  nome: string;
  ano_vest: number;
  enun_qst: string;
  enun_res: string;
  comentario: string;
};

// Tela responsável pela pesquisa e visualização das questões
export default function ExploreScreen() {

  // Armazena as questões e controla o carregamento e possíveis erros
  const [questoes, setQuestoes] = useState<Questao[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // Controla qual questão está aberta para exibir a resposta
  const [questaoAberta, setQuestaoAberta] = useState<number | null>(null);

  // Armazena os valores da pesquisa e dos filtros selecionados
  const [pesquisa, setPesquisa] = useState('');
  const [temaSelecionado, setTemaSelecionado] = useState('Todos');
  const [anoSelecionado, setAnoSelecionado] = useState('Todos');
  const [vestibularSelecionado, setVestibularSelecionado] = useState('Todos');

  // Executa a busca das questões quando a tela é carregada
  useEffect(() => {
    buscarQuestoes();
  }, []);

  // Função responsável por buscar as questões no Supabase
  async function buscarQuestoes() {
    try {
      setCarregando(true);
      setErro('');

      // Consulta a view buscatudo e organiza as questões pelo número
      const { data, error } = await supabase
        .from('buscatudo')
        .select('*')
        .order('num_qst', { ascending: true });

      // Verifica se ocorreu algum erro na consulta
      if (error) {
        throw error;
      }

      // Armazena os dados retornados pelo banco
      setQuestoes(data || []);
    } catch (error) {
      // Exibe a mensagem correspondente caso a consulta falhe
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível carregar as questões.'
      );
    } finally {
      // Finaliza o carregamento após a consulta
      setCarregando(false);
    }
  }

  // Cria a lista de temas disponíveis nas questões
  const temas = [
    'Todos',
    ...new Set(questoes.map(q => q.nome_tema).filter(Boolean)),
  ];

  // Cria a lista de anos disponíveis
  const anos = [
    'Todos',
    ...new Set(questoes.map(q => String(q.ano_vest)).filter(Boolean)),
  ];

  // Cria a lista de vestibulares disponíveis
  const vestibulares = [
    'Todos',
    ...new Set(questoes.map(q => q.nome).filter(Boolean)),
  ];

  // Filtra as questões conforme a pesquisa e as opções selecionadas
  const questoesFiltradas = questoes.filter(questao => {
    const texto = pesquisa.toLowerCase();

    // Verifica se o texto pesquisado aparece no vestibular ou enunciado
    const correspondePesquisa =
      questao.nome?.toLowerCase().includes(texto) ||
      questao.enun_qst?.toLowerCase().includes(texto);

    // Verifica se a questão corresponde ao tema selecionado
    const correspondeTema =
      temaSelecionado === 'Todos' ||
      questao.nome_tema === temaSelecionado;

    // Verifica se a questão corresponde ao ano selecionado
    const correspondeAno =
      anoSelecionado === 'Todos' ||
      String(questao.ano_vest) === anoSelecionado;

    // Verifica se a questão corresponde ao vestibular selecionado
    const correspondeVestibular =
      vestibularSelecionado === 'Todos' ||
      questao.nome === vestibularSelecionado;

    // Retorna somente as questões que atendem a todos os filtros
    return (
      correspondePesquisa &&
      correspondeTema &&
      correspondeAno &&
      correspondeVestibular
    );
  });

  // Limpa a pesquisa e retorna todos os filtros para o padrão
  function limparFiltros() {
    setPesquisa('');
    setTemaSelecionado('Todos');
    setAnoSelecionado('Todos');
    setVestibularSelecionado('Todos');
    setQuestaoAberta(null);
  }

  // Função reutilizável para exibir as opções de cada filtro
  function mostrarOpcoes(
    titulo: string,
    opcoes: string[],
    selecionado: string,
    selecionar: (valor: string) => void
  ) {
    return (
      <View style={styles.filterSection}>
        <Text style={styles.filterTitle}>{titulo}</Text>

        {/* Exibe as opções horizontalmente */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {opcoes.map((opcao, index) => (
            <Pressable
              key={`${opcao}-${index}`}
              style={[
                styles.filterButton,
                selecionado === opcao && styles.filterButtonActive,
              ]}
              onPress={() => selecionar(opcao)}
            >
              <Text
                style={[
                  styles.filterText,
                  selecionado === opcao && styles.filterTextActive,
                ]}
              >
                {opcao}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    );
  }

  return (
    // Área principal da tela, respeitando os limites do dispositivo
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.container}>

          {/* Identidade visual do aplicativo */}
          <Text style={styles.logo}>
            Bio<Text style={styles.logoGreen}>Vest</Text>
          </Text>

          <Text style={styles.title}>Explore as questões</Text>

          <Text style={styles.subtitle}>
            Pesquise e pratique seus conhecimentos de Biologia.
          </Text>

          {/* CAMPO DE PESQUISA */}
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>⌕</Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Pesquisar questões..."
              placeholderTextColor="#91A196"
              value={pesquisa}
              onChangeText={setPesquisa}
            />
          </View>

          {/* FILTROS DE PESQUISA */}

          {/* Filtro por tema */}
          {mostrarOpcoes(
            'Tema',
            temas,
            temaSelecionado,
            setTemaSelecionado
          )}

          {/* Filtro por ano */}
          {mostrarOpcoes(
            'Ano',
            anos,
            anoSelecionado,
            setAnoSelecionado
          )}

          {/* Filtro por vestibular */}
          {mostrarOpcoes(
            'Vestibular',
            vestibulares,
            vestibularSelecionado,
            setVestibularSelecionado
          )}

          {/* Botão para limpar todos os filtros */}
          <Pressable
            style={styles.clearButton}
            onPress={limparFiltros}
          >
            <Text style={styles.clearButtonText}>
              Limpar pesquisas e filtros
            </Text>
          </Pressable>

          {/* RESULTADOS DA PESQUISA */}
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsTitle}>
              Questões encontradas
            </Text>

            {/* Exibe a quantidade de questões encontradas */}
            <Text style={styles.resultsCount}>
              {questoesFiltradas.length} resultado(s)
            </Text>
          </View>

          {/* Indicador exibido enquanto as questões são carregadas */}
          {carregando && (
            <ActivityIndicator
              size="large"
              color="#1F6542"
              style={styles.loading}
            />
          )}

          {/* Mensagem de erro e botão para tentar novamente */}
          {erro !== '' && (
            <View>
              <Text style={styles.error}>{erro}</Text>

              <Pressable
                style={styles.button}
                onPress={buscarQuestoes}
              >
                <Text style={styles.buttonText}>
                  Tentar novamente
                </Text>
              </Pressable>
            </View>
          )}

          {/* Mensagem exibida quando nenhum resultado é encontrado */}
          {!carregando && !erro && questoesFiltradas.length === 0 && (
            <Text style={styles.empty}>
              Nenhuma questão encontrada.
            </Text>
          )}

          {/* LISTA DE QUESTÕES */}
          {!carregando && questoesFiltradas.map((questao, index) => (
            <View
              key={questao.num_qst ?? index}
              style={styles.card}
            >
              {/* Informações sobre o tema e o vestibular */}
              <View style={styles.info}>
                <Text style={styles.theme}>
                  {questao.nome_tema}
                </Text>

                <Text style={styles.exam}>
                  {questao.nome} • {questao.ano_vest}
                </Text>
              </View>

              {/* Exibe o enunciado da questão */}
              <Text style={styles.question}>
                {questao.enun_qst}
              </Text>

              {/* Botão para mostrar ou ocultar a resposta */}
              <Pressable
                style={styles.button}
                onPress={() =>
                  setQuestaoAberta(
                    questaoAberta === index ? null : index
                  )
                }
              >
                <Text style={styles.buttonText}>
                  {questaoAberta === index
                    ? 'Ocultar resposta'
                    : 'Ver resposta'}
                </Text>
              </Pressable>

              {/* Exibe a resposta e o comentário da questão selecionada */}
              {questaoAberta === index && (
                <View style={styles.answer}>
                  <Text style={styles.answerTitle}>
                    Resposta
                  </Text>

                  <Text style={styles.answerText}>
                    {questao.enun_res}
                  </Text>

                  <Text style={styles.answerTitle}>
                    Comentário
                  </Text>

                  <Text style={styles.answerText}>
                    {questao.comentario}
                  </Text>
                </View>
              )}
            </View>
          ))}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Estilização dos componentes da tela de exploração
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F9F5',
  },
  container: {
    padding: 22,
    paddingBottom: 35,
  },
  logo: {
    fontSize: 29,
    fontWeight: '900',
    color: '#183D2B',
    marginBottom: 25,
  },
  logoGreen: {
    color: '#36A66A',
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: '#183D2B',
  },
  subtitle: {
    fontSize: 13,
    color: '#829187',
    marginTop: 7,
    marginBottom: 23,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5EEE6',
    borderRadius: 13,
    paddingHorizontal: 14,
    marginBottom: 22,
  },
  searchIcon: {
    fontSize: 25,
    color: '#1F6542',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
    color: '#254B34',
    fontSize: 13,
  },
  filterSection: {
    marginBottom: 18,
  },
  filterTitle: {
    color: '#254B34',
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 10,
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE8DE',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    marginRight: 8,
  },
  filterButtonActive: {
    backgroundColor: '#1F6542',
    borderColor: '#1F6542',
  },
  filterText: {
    color: '#526B5A',
    fontSize: 12,
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
  },
  clearButton: {
    alignSelf: 'flex-start',
    marginBottom: 25,
    paddingVertical: 7,
  },
  clearButtonText: {
    color: '#1F6542',
    fontSize: 12,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  resultsHeader: {
    marginBottom: 15,
  },
  resultsTitle: {
    color: '#183D2B',
    fontSize: 19,
    fontWeight: '800',
  },
  resultsCount: {
    color: '#829187',
    fontSize: 12,
    marginTop: 5,
  },
  loading: {
    marginTop: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#E5EEE6',
  },
  info: {
    marginBottom: 15,
  },
  theme: {
    color: '#1F6542',
    fontWeight: '800',
    fontSize: 14,
  },
  exam: {
    color: '#829187',
    fontSize: 11,
    marginTop: 5,
  },
  question: {
    color: '#254B34',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 17,
  },
  button: {
    backgroundColor: '#1F6542',
    padding: 13,
    borderRadius: 11,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  answer: {
    backgroundColor: '#F0F7F1',
    padding: 14,
    borderRadius: 12,
    marginTop: 15,
  },
  answerTitle: {
    color: '#1F6542',
    fontWeight: '800',
    marginBottom: 7,
    marginTop: 8,
  },
  answerText: {
    color: '#43594A',
    fontSize: 13,
    lineHeight: 21,
  },
  error: {
    color: '#C0392B',
    marginTop: 20,
  },
  empty: {
    color: '#829187',
    textAlign: 'center',
    marginTop: 30,
  },
});
