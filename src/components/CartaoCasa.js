import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Badge, Cartao } from '@/components/ui';
import { espaco, fonte, raio, useTema } from '@/theme';

export default function CartaoCasa({ casa, onPress }) {
  const { cores } = useTema();
  const vagas = Math.max(0, casa.capacidade - casa.ocupacao);

  let textoVaga;
  let tom;
  if (vagas === 0) {
    textoVaga = 'Lotada';
    tom = 'perigo';
  } else if (vagas === 1) {
    textoVaga = 'Última vaga';
    tom = 'alerta';
  } else if (vagas === 2) {
    textoVaga = 'Últimas 2 vagas';
    tom = 'alerta';
  } else if (vagas === 3) {
    textoVaga = 'Últimas 3 vagas';
    tom = 'alerta';
  } else {
    textoVaga = `${vagas} vagas`;
    tom = 'sucesso';
  }

  const rotuloAcessivel =
    `${casa.nome}. ${casa.bairro}, ${casa.cidade}. ` +
    `${casa.aceita}. ${textoVaga}`;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={rotuloAcessivel}
      accessibilityHint="Abrir os detalhes da casa"
      style={({ pressed }) => [estilos.pressable, pressed && estilos.apertado]}
    >
      <Cartao style={estilos.cartao}>
        {casa.foto ? (
          <Image
            source={{ uri: casa.foto }}
            style={estilos.imagem}
            accessibilityRole="image"
            accessibilityLabel={`Foto de ${casa.nome}`}
          />
        ) : (
          <View
            style={[estilos.semFoto, { backgroundColor: cores.borda }]}
            accessibilityRole="image"
            accessibilityLabel={`Casa ${casa.nome}, sem foto`}
          >
            <Ionicons name="paw" size={30} color={cores.textoSuave} />
          </View>
        )}

        <View style={estilos.conteudo}>
          <Text style={[estilos.nome, { color: cores.texto }]} numberOfLines={2}>
            {casa.nome}
          </Text>
          <View style={estilos.linha}>
            <Ionicons name="location-outline" size={18} color={cores.primaria} />
            <Text style={[estilos.texto, { color: cores.textoSuave }]} numberOfLines={2}>
              {casa.bairro}, {casa.cidade}
            </Text>
          </View>
          <View style={estilos.linha}>
            <Ionicons name="paw-outline" size={18} color={cores.primaria} />
            <Text style={[estilos.texto, { color: cores.texto }]}>{casa.aceita}</Text>
          </View>
          <Badge texto={textoVaga} tom={tom} />
        </View>
      </Cartao>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  pressable: { flex: 1 },
  apertado: { opacity: 0.75 },
  cartao: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: 112,
  },
  imagem: {
    width: 72,
    height: 72,
    borderRadius: raio.sm,
  },
  semFoto: {
    width: 72,
    height: 72,
    borderRadius: raio.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  conteudo: {
    flex: 1,
    minWidth: 0,
    gap: espaco.xs,
  },
  nome: {
    fontSize: fonte.subtitulo,
    fontWeight: 'bold',
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.xs,
  },
  texto: {
    flex: 1,
    fontSize: fonte.pequena,
  },
});
