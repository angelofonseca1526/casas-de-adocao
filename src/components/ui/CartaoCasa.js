
import { Text, Image, StyleSheet } from 'react-native';
import { useTema } from '@/theme';
import Cartao from './Cartao';

export default function CartaoCasa({ casa }) {
  const { cores } = useTema();
  const vagas = casa.capacidade - casa.ocupacao;

  return (
    <Cartao>
      {casa.foto ? (
        <Image source={{ uri: casa.foto }} style={estilos.imagem} />
      ) : (
        <Text style={estilos.semFoto}>🐾</Text>
      )}

      <Text style={[estilos.titulo, { color: cores.texto }]}>
        {casa.nome}
      </Text>

      <Text style={{ color: cores.texto }}>
        📍 {casa.bairro}, {casa.cidade}
      </Text>

      <Text style={{ color: cores.texto }}>
        🐶 {casa.ocupacao}/{casa.capacidade} animais
      </Text>

      <Text style={{ color: cores.texto }}>
        🏠 {vagas} vagas disponíveis
      </Text>
    </Cartao>
  );
}

const estilos = StyleSheet.create({
  imagem: {
    width: '100%',
    height: 160,
    borderRadius: 12,
  },
  semFoto: {
    fontSize: 50,
    textAlign: 'center',
    padding: 30,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 10,
  },
});
