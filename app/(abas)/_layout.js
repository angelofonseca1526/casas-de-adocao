import { Tabs } from 'expo-router';
import { iconeDaAba, opcoesDasAbas } from '@/theme/navegacao';
import { useTema } from '@/theme';

export default function LayoutDasAbas() {
  const { cores } = useTema();

  return (
    <Tabs screenOptions={opcoesDasAbas(cores)}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Casas',
          tabBarIcon: iconeDaAba('paw-outline'),
        }}
      />
      <Tabs.Screen
        name="sobre"
        options={{
          title: 'Sobre',
          tabBarIcon: iconeDaAba('information-circle-outline'),
        }}
      />
    </Tabs>
  );
}
