import { Drawer } from 'expo-router/drawer';

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen 
        name="index" 
        options={{ title: 'Home' }} 
      />
      <Drawer.Screen 
        name="treino/index" 
        options={{ title: 'Treino' }} 
      />
    </Drawer>
  );
}
