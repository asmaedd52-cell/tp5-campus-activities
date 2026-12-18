import { activites } from "@/data/activites";
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from "react-native";

const Total=activites.length;

const a=activites.filter((e)=>e.Restantes===0);
const ActivitesCompletes=a.length;
const AvecPlaces=activites.filter((e)=>e.Restantes>0).length;
const PlacesResatantes=activites.reduce((sum,e)=>sum+e.Restantes,0);

export default function Accueil(){
    const router=useRouter();
    return(
    <View style={styles.page}>
        <Text style={styles.titre}>CampusActivités</Text>
        <Text style={styles.soustitre}>{Total} activités,{ActivitesCompletes} complète,{AvecPlaces} avec des places et {PlacesResatantes} places restantes</Text>
        <View style={styles.contrainer}>
        <Pressable  onPress={()=>router.push('/activites')}>
        <Text style={styles.boutonn}>Toutes les activités</Text>
        </Pressable>
        <Pressable onPress={() => router.push('/activites?categorie=atelier&disponibles=1')}>
        <Text style={styles.bouton}>Ateliers disponibles</Text>
        </Pressable>
        </View>
    </View>
    )
}
const styles=StyleSheet.create({
    page:{padding:20,margin:20},
    titre:{fontSize:20,fontWeight:'bold'},
    contrainer:{margin:5},
    soustitre:{fontWeight:300,margin:5},
    bouton:{borderRadius:5,borderWidth:1,backgroundColor:'#5197c3',margin:2},
    boutonn:{borderRadius:5,borderWidth:1,backgroundColor:'#5197c3',margin:2},

})