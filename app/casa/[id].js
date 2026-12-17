import { useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, Stack, useLocalSearchParams, useRouter } from 'expo-router';
import {
  Botao,
  Cartao,
  EstadoVazio,
  LinhaInfo,
  Tela,
} from '@/components/ui';
import { useCasas } from '@/data/CasasContext';
import { espaco, fonte, raio, useTema } from '@/theme';

export default function DetalheCasa() {
  const { id } = useLocalSearchParams();
  const { casas, removerCasa } = useCasas();
  const { cores } = useTema();
  const router = useRouter();
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  const casa = casas.find((item) => item.id === Number(id));

  if (!casa) {
    return (
      <Tela rolar comCabecalho style={estilos.conteudo}>
        <EstadoVazio
          icone="paw-outline"
          titulo="Casa não encontrada"
          mensagem="Esta casa não está mais na lista."
        />
      </Tela>
    );
  }

  const vagas = Math.max(0, casa.capacidade - casa.ocupacao);
  const outrasCasas = casas.filter(
    (item) => item.id !== casa.id && item.cidade === casa.cidade
  );

  async function apagarCasa() {
    let removida;
    try {
      removida = await removerCasa(casa.id);
    } catch (problema) {
      Alert.alert('Não foi possível apagar', problema.message);
      setConfirmandoExclusao(false);
      return;
    }

    if (!removida) {
      Alert.alert('Não foi possível apagar', 'Esta casa não está mais na lista.');
      setConfirmandoExclusao(false);
      return;
    }

    router.replace('/');
  }

  return (
    <Tela rolar comCabecalho>
      <Stack.Screen options={{ title: casa.nome }} />
      {casa.foto ? (
        <Image
          source={{ uri: casa.foto }}
          style={estilos.foto}
          accessibilityRole="image"
          accessibilityLabel={`Foto de ${casa.nome}`}
        />
      ) : (
        <View
          style={[estilos.semFoto, { backgroundColor: cores.borda }]}
          accessible
          accessibilityRole="image"
          accessibilityLabel={`Casa ${casa.nome}, sem foto`}
        >
          <Ionicons name="paw" size={72} color={cores.textoSuave} />
        </View>
      )}

      <Text style={[estilos.nome, { color: cores.texto }]}>{casa.nome}</Text>
      <Text style={[estilos.descricao, { color: cores.textoSuave }]}>
        {casa.descricao || 'Casa de adoção cadastrada no aplicativo.'}
      </Text>

      <Cartao titulo="Vagas e visitas">
        <LinhaInfo icone="paw-outline" texto={casa.aceita} />
        <LinhaInfo icone="home-outline" texto={`${vagas} vagas livres`} />
        <LinhaInfo icone="calendar-outline" texto={casa.visitas} />
      </Cartao>

      <Cartao titulo="Endereço e contato">
        <LinhaInfo icone="location-outline" texto={casa.endereco} />
        <LinhaInfo icone="map-outline" texto={casa.bairro} />
        <LinhaInfo icone="business-outline" texto={casa.cidade} />
        <LinhaInfo icone="person-outline" texto={casa.responsavel} />
        <LinhaInfo icone="call-outline" texto={casa.telefone} />
      </Cartao>

      <Cartao titulo={`Outras casas em ${casa.cidade}`}>
        {outrasCasas.length === 0 ? (
          <Text style={[estilos.semOutras, { color: cores.textoSuave }]}>
            Não há outras casas desta cidade na lista.
          </Text>
        ) : (
          outrasCasas.map((outra) => (
            <Link key={outra.id} href={`/casa/${outra.id}`} asChild>
              <Pressable
                accessibilityRole="link"
                style={({ pressed }) => [
                  estilos.link,
                  { borderBottomColor: cores.borda },
                  pressed && estilos.apertado,
                ]}
              >
                <Ionicons name="paw-outline" size={20} color={cores.primaria} />
                <Text style={[estilos.linkTexto, { color: cores.primaria }]}>
                  {outra.nome}
                </Text>
              </Pressable>
            </Link>
          ))
        )}
      </Cartao>

      {confirmandoExclusao ? (
        <Cartao titulo="Confirmar exclusão">
          <Text style={[estilos.confirmacao, { color: cores.texto }]}>
            Apagar {casa.nome}? Esta ação não pode ser desfeita.
          </Text>
          <View style={estilos.acoesExclusao}>
            <Botao
              titulo="Cancelar"
              variante="secundaria"
              onPress={() => setConfirmandoExclusao(false)}
              style={estilos.botaoExclusao}
            />
            <Botao
              titulo="Apagar"
              icone="trash-outline"
              variante="perigo"
              onPress={apagarCasa}
              style={estilos.botaoExclusao}
            />
          </View>
        </Cartao>
      ) : (
        <Botao
          titulo="Apagar casa"
          icone="trash-outline"
          variante="perigo"
          onPress={() => setConfirmandoExclusao(true)}
        />
      )}
    </Tela>
  );
}

const estilos = StyleSheet.create({
  conteudo: {
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },
  foto: {
    width: '100%',
    height: 220,
    borderRadius: raio.lg,
  },
  semFoto: {
    width: '100%',
    height: 220,
    borderRadius: raio.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nome: {
    fontSize: fonte.titulo,
    fontWeight: 'bold',
  },
  descricao: {
    fontSize: fonte.corpo,
  },
  semOutras: {
    fontSize: fonte.corpo,
  },
  link: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.sm,
    borderBottomWidth: 1,
  },
  linkTexto: {
    flex: 1,
    fontSize: fonte.corpo,
    fontWeight: 'bold',
  },
  apertado: { opacity: 0.6 },
  confirmacao: {
    fontSize: fonte.corpo,
  },
  acoesExclusao: {
    flexDirection: 'row',
    gap: espaco.sm,
  },
  botaoExclusao: {
    flex: 1,
  },
});
