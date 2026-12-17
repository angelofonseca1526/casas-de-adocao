// Um servidor de mentira: guarda as casas na memória e responde com atraso, como uma API de verdade.
// Quem usa estas funções é o CasasProvider (src/data/CasasContext.js); as telas usam o useCasas().
//
//   carregarCasas()   devolve uma Promise com a lista de casas, depois de "simulacao.atraso" milissegundos
//   salvarCasa(dados) guarda uma casa nova e devolve a casa com o id que ela ganhou
//   removerCasa(id)   remove a casa da lista
//
// No app mobile, a lista fica no AsyncStorage. No navegador, fica em localStorage.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { casas as casasIniciais } from './casas';

// Para testar as telas de espera, de erro e de lista vazia (E39), troque os valores e salve:
export const simulacao = {
  atraso: 800, // quanto o servidor demora para responder, em milissegundos
  falhas: 0, // quantas buscas seguidas dão erro: com 1, a primeira falha e a segunda funciona
  vazio: false, // true: o servidor responde com a lista vazia
};

// os campos que a casa nova ganha quando o formulário não manda
const CASA_EM_BRANCO = {
  nome: '',
  bairro: '',
  cidade: '',
  endereco: '',
  responsavel: '',
  telefone: '',
  aceita: 'Cães e gatos',
  capacidade: 0,
  ocupacao: 0,
  visitas: '',
  descricao: '',
  foto: '',
};

let casasGuardadas = [...casasIniciais];
let proximoId = casasIniciais.length + 1;
let falhasQueFaltam = simulacao.falhas;
let casasInicializadas = false;
let inicializacaoCasas;

const CHAVE_CASAS = 'casas-de-adocao:casas';

async function lerCasasSalvas() {
  if (Platform.OS === 'web') {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem(CHAVE_CASAS);
    } catch (problema) {
      throw new Error(`Não foi possível ler as casas salvas neste navegador: ${problema.message}`);
    }
  }

  try {
    return await AsyncStorage.getItem(CHAVE_CASAS);
  } catch (problema) {
    throw new Error(`Não foi possível ler as casas salvas neste aparelho: ${problema.message}`);
  }
}

function interpretarCasasSalvas(dadosSalvos) {
  let casasSalvas;
  try {
    casasSalvas = JSON.parse(dadosSalvos);
  } catch (problema) {
    throw new Error(`Não foi possível carregar as casas salvas: ${problema.message}`);
  }

  if (!Array.isArray(casasSalvas)) {
    throw new Error('Não foi possível carregar as casas salvas: a lista tem um formato inválido.');
  }

  const ids = casasSalvas.map((casa) => casa && casa.id);
  if (
    casasSalvas.some((casa) => !casa || !Number.isInteger(casa.id)) ||
    new Set(ids).size !== ids.length
  ) {
    throw new Error('Não foi possível carregar as casas salvas: a lista tem um formato inválido.');
  }

  return casasSalvas;
}

async function inicializarCasas() {
  if (casasInicializadas) return;

  if (!inicializacaoCasas) {
    inicializacaoCasas = (async () => {
      const dadosSalvos = await lerCasasSalvas();
      if (dadosSalvos !== null) {
        casasGuardadas = interpretarCasasSalvas(dadosSalvos);
      }

      proximoId = Math.max(0, ...casasGuardadas.map((casa) => casa.id)) + 1;
      casasInicializadas = true;
    })();
  }

  try {
    await inicializacaoCasas;
  } catch (problema) {
    inicializacaoCasas = null;
    throw problema;
  }
}

async function persistirCasas(casas) {
  const dados = JSON.stringify(casas);

  if (Platform.OS === 'web') {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(CHAVE_CASAS, dados);
    } catch (problema) {
      throw new Error(`Não foi possível salvar as casas neste navegador: ${problema.message}`);
    }
    return;
  }

  try {
    await AsyncStorage.setItem(CHAVE_CASAS, dados);
  } catch (problema) {
    throw new Error(`Não foi possível salvar as casas neste aparelho: ${problema.message}`);
  }
}

function esperar(milissegundos) {
  return new Promise((resolve) => setTimeout(resolve, milissegundos));
}

export async function carregarCasas() {
  await esperar(simulacao.atraso);
  await inicializarCasas();
  if (falhasQueFaltam > 0) {
    falhasQueFaltam = falhasQueFaltam - 1;
    throw new Error('Não foi possível falar com o servidor. Confira a internet e tente de novo.');
  }
  if (simulacao.vazio) return [];
  return [...casasGuardadas];
}

export async function salvarCasa(dados) {
  await inicializarCasas();
  const nova = { ...CASA_EM_BRANCO, ...dados, id: proximoId };
  const novasCasas = [nova, ...casasGuardadas];
  await persistirCasas(novasCasas);
  casasGuardadas = novasCasas;
  proximoId = proximoId + 1;
  return nova;
}

export async function removerCasa(id) {
  await inicializarCasas();
  const casasRestantes = casasGuardadas.filter((casa) => casa.id !== id);
  if (casasRestantes.length === casasGuardadas.length) return false;
  await persistirCasas(casasRestantes);
  casasGuardadas = casasRestantes;
  return true;
}
