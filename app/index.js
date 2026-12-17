
import { StyleSheet, Text, View } from 'react-native';
import { Tela, BotaoIcone } from '@/components/ui';
import CartaoCasa from '@/components/ui/CartaoCasa';
import { casas } from '@/data/casas';
import { espaco, fonte, raio, useTema } from '@/theme';

export default function Inicio() {
  const { cores, escuro, alternarTema } = useTema();

  const totalCasas = casas.length;
  const totalAnimais = casas.reduce(
    (total, casa) => total + casa.ocupacao,
    0
  );
  const totalVagas = casas.reduce(
    (total, casa) => total + (casa.capacidade - casa.ocupacao),
    0
  );

  return (
    <Tela rolar>
      <View style={estilos.topo}>
        <View style={estilos.tituloArea}>
          <Text style={[estilos.titulo, { color: cores.primaria }]}>
            Casas de adoção 🐾
          </Text>
          <Text style={[estilos.subtitulo, { color: cores.textoSuave }]}>
            Encontre um lar cheio de amor!
          </Text>
        </View>

        <BotaoIcone
          icone={escuro ? 'sunny-outline' : 'moon-outline'}
          rotulo={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
          onPress={alternarTema}
        />
      </View>

      <View style={estilos.numeros}>
        {[
          { valor: totalCasas, rotulo: 'Casas' },
          { valor: totalAnimais, rotulo: 'Animais' },
          { valor: totalVagas, rotulo: 'Vagas' },
        ].map((item) => (
          <View
            key={item.rotulo}
            style={[
              estilos.numero,
              {
                backgroundColor: cores.superficie,
                borderColor: cores.borda,
              },
            ]}
          >
            <Text style={[estilos.valor, { color: cores.primaria }]}>
              {item.valor}
            </Text>
            <Text style={[estilos.rotulo, { color: cores.textoSuave }]}>
              {item.rotulo}
            </Text>
          </View>
        ))}
      </View>

      <Text style={[estilos.tituloLista, { color: cores.texto }]}>
        Casas disponíveis
      </Text>

      <View style={estilos.lista}>
        {casas.map((casa) => (
          <View key={casa.id} style={estilos.cartao}>
            <CartaoCasa casa={casa} />
          </View>
        ))}
      </View>
    </Tela>
  );
}

const estilos = StyleSheet.create({
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: espaco.sm,
  },
  tituloArea: {
    flex: 1,
  },
  titulo: {
    fontSize: fonte.titulo,
    fontWeight: 'bold',
  },
  subtitulo: {
    fontSize: fonte.pequena,
    marginTop: espaco.xs,
  },
  numeros: {
    flexDirection: 'row',
    gap: espaco.sm,
  },
  numero: {
    flex: 1,
    padding: espaco.md,
    borderRadius: raio.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  valor: {
    fontSize: fonte.destaque,
    fontWeight: 'bold',
  },
  rotulo: {
    fontSize: fonte.pequena,
    marginTop: espaco.xs,
  },
  tituloLista: {
    fontSize: fonte.subtitulo,
    fontWeight: 'bold',
  },
  lista: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: espaco.md,
  },
  cartao: {
    width: '48%',
  },
});
