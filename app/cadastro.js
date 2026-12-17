import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Botao, Campo, Opcoes, Tela } from '@/components/ui';
import { useCasas } from '@/data/CasasContext';
import { espaco } from '@/theme';

export default function Cadastro() {
  const router = useRouter();
  const { adicionarCasa } = useCasas();
  const [nome, setNome] = useState('');
  const [bairro, setBairro] = useState('');
  const [cidade, setCidade] = useState('');
  const [telefone, setTelefone] = useState('');
  const [aceita, setAceita] = useState('');
  const [capacidade, setCapacidade] = useState('');
  const [ocupacao, setOcupacao] = useState('');
  const [erros, setErros] = useState({});

  function validar() {
    const novosErros = {};
    if (nome.trim().length < 3) {
      novosErros.nome = 'Escreva o nome da casa, com pelo menos 3 letras';
    }
    if (!bairro.trim()) novosErros.bairro = 'Informe o bairro';
    if (!cidade.trim()) novosErros.cidade = 'Informe a cidade';
    if (telefone.replace(/\D/g, '').length < 10) {
      novosErros.telefone = 'Telefone com DDD, como 11 91234-5678';
    }
    if (!aceita) novosErros.aceita = 'Escolha quem a casa aceita';

    const capacidadeNumero = Number(capacidade);
    if (!/^\d+$/.test(capacidade) || capacidadeNumero < 1) {
      novosErros.capacidade = 'Quantos animais cabem: um número inteiro, a partir de 1';
    }

    const ocupacaoNumero = Number(ocupacao);
    if (!/^\d+$/.test(ocupacao) || ocupacaoNumero < 0) {
      novosErros.ocupacao = 'Informe um número inteiro igual ou maior que zero';
    } else if (/^\d+$/.test(capacidade) && ocupacaoNumero > capacidadeNumero) {
      novosErros.ocupacao = 'Não pode passar da capacidade';
    }

    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  async function cadastrar() {
    if (!validar()) return;

    try {
      await adicionarCasa({
        nome: nome.trim(),
        bairro: bairro.trim(),
        cidade: cidade.trim(),
        telefone: telefone.trim(),
        aceita,
        capacidade: Number(capacidade),
        ocupacao: Number(ocupacao),
      });

      Alert.alert('Casa cadastrada', `${nome.trim()} foi adicionada à lista.`);
      router.back();
    } catch (problema) {
      Alert.alert('Não foi possível cadastrar', problema.message);
    }
  }

  return (
    <Tela rolar comCabecalho style={estilos.formulario}>
      <Campo
        rotulo="Nome da casa"
        value={nome}
        onChangeText={setNome}
        autoCapitalize="words"
        erro={erros.nome}
      />
      <Campo
        rotulo="Bairro"
        value={bairro}
        onChangeText={setBairro}
        autoCapitalize="words"
        erro={erros.bairro}
      />
      <Campo
        rotulo="Cidade"
        value={cidade}
        onChangeText={setCidade}
        autoCapitalize="words"
        erro={erros.cidade}
      />
      <Campo
        rotulo="Telefone"
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="phone-pad"
        erro={erros.telefone}
      />
      <Opcoes
        rotulo="A casa aceita"
        opcoes={['Cães', 'Gatos', 'Cães e gatos']}
        valor={aceita}
        onMudar={setAceita}
        erro={erros.aceita}
      />
      <Campo
        rotulo="Capacidade"
        value={capacidade}
        onChangeText={setCapacidade}
        keyboardType="number-pad"
        erro={erros.capacidade}
      />
      <Campo
        rotulo="Animais lá hoje"
        value={ocupacao}
        onChangeText={setOcupacao}
        keyboardType="number-pad"
        erro={erros.ocupacao}
      />
      <View style={estilos.acoes}>
        <Botao titulo="Cadastrar casa" icone="add" onPress={cadastrar} />
      </View>
    </Tela>
  );
}

const estilos = StyleSheet.create({
  formulario: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
  },
  acoes: { marginTop: espaco.sm },
});
