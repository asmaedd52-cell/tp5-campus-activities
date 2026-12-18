import { Stack } from 'expo-router';
export default function RootLyout(){
  return(
    <Stack screenOptions={{headerTintColor:'#003796'}}>
      <Stack.Screen name="(tabs)" options={{headerShown:false}} />
      <Stack.Screen name="activites/[id]" options={{title: "Détail d'activité"}} />

    </Stack>
  );
}