
import { useState } from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Botao,
  BotaoIcone,
  Campo,
  Carregando,
  EstadoErro,
  EstadoVazio,
  Tela,
} from '@/components/ui';
import CartaoCasa from '@/components/CartaoCasa';
import { useCasas } from '@/data/CasasContext';
import { espaco, fonte, raio, useTema } from '@/theme';
import { paraBusca, resumoDasCasas } from '@/utils';

export default function Inicio() {
  const { cores, escuro, alternarTema } = useTema();
  const { casas, carregando, atualizando, erro, recarregar } = useCasas();
  const [busca, setBusca] = useState('');
  const router = useRouter();
  const { width } = useWindowDimensions();
  const duasColunas = width >= 700;
  const resumo = resumoDasCasas(casas);

  const termo = paraBusca(busca);
  const casasFiltradas = casas.filter((casa) =>
    [casa.nome, casa.bairro, casa.cidade].some((campo) =>
      paraBusca(campo).includes(termo)
    )
  );

  const cabecalho = (
    <View style={estilos.cabecalho}>
      <View style={estilos.topo}>
        <View style={estilos.tituloArea}>
          <Text style={[estilos.titulo, { color: cores.texto }]}>Casas de adoção</Text>
          <Text style={[estilos.subtitulo, { color: cores.textoSuave }]}>Adote perto de você</Text>
        </View>
        <BotaoIcone
          icone={escuro ? 'sunny-outline' : 'moon-outline'}
          rotulo={escuro ? 'Usar tema claro' : 'Usar tema escuro'}
          onPress={alternarTema}
        />
      </View>
      <View style={estilos.numeros}>
        {[
          { valor: resumo.casas, rotulo: 'casas' },
          { valor: resumo.cidades, rotulo: 'cidades' },
          { valor: resumo.vagas, rotulo: 'vagas' },
        ].map((item) => (
          <View
            key={item.rotulo}
            style={[
              estilos.numero,
              { backgroundColor: cores.superficie, borderColor: cores.borda },
            ]}
            accessible
            accessibilityLabel={`${item.valor} ${item.rotulo}`}
          >
            <Text style={[estilos.valor, { color: cores.primaria }]}>{item.valor}</Text>
            <Text style={[estilos.rotulo, { color: cores.textoSuave }]}>{item.rotulo}</Text>
          </View>
        ))}
      </View>
      <Botao
        titulo="Cadastrar casa"
        icone="add"
        onPress={() => router.push('/cadastro')}
      />
      <Campo
        rotulo="Buscar casa"
        icone="search-outline"
        placeholder="Nome, bairro ou cidade"
        value={busca}
        onChangeText={setBusca}
        returnKeyType="search"
      />
    </View>
  );

  return (
    <Tela>
      {carregando ? (
        <Carregando texto="Buscando as casas..." />
      ) : erro ? (
        <EstadoErro mensagem={erro} onTentarDeNovo={recarregar} />
      ) : (
        <FlatList
          style={estilos.flatList}
          data={casasFiltradas}
          key={duasColunas ? 'duas-colunas' : 'uma-coluna'}
          numColumns={duasColunas ? 2 : 1}
          keyExtractor={(casa) => String(casa.id)}
          ListHeaderComponent={cabecalho}
          refreshing={atualizando}
          onRefresh={recarregar}
          contentContainerStyle={estilos.listaConteudo}
          columnWrapperStyle={duasColunas ? estilos.colunas : undefined}
          renderItem={({ item }) => (
            <View style={[estilos.cartao, duasColunas && estilos.cartaoDuplo]}>
              <CartaoCasa
                casa={item}
                onPress={() => router.push(`/casa/${item.id}`)}
              />
            </View>
          )}
          ListEmptyComponent={
            <EstadoVazio
              titulo={termo ? 'Nenhuma casa encontrada' : 'Nenhuma casa cadastrada'}
              mensagem={
                termo
                  ? 'Tente outro nome, bairro ou cidade.'
                  : 'Cadastre a primeira casa de adoção.'
              }
              textoAcao={termo ? 'Limpar busca' : undefined}
              onAcao={termo ? () => setBusca('') : undefined}
            />
          }
        />
      )}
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
  cabecalho: { gap: espaco.md, paddingBottom: espaco.md },
  flatList: { flex: 1, width: '100%' },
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
  listaConteudo: { gap: espaco.md, paddingBottom: espaco.xl },
  colunas: { gap: espaco.md },
  cartao: { width: '100%' },
  cartaoDuplo: { width: '48.5%' },
});
