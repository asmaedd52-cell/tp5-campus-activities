
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActivite() {

    const { id } = useLocalSearchParams();
    const router = useRouter();

    const activite = activites.find((a) => a.ID === id);

    if (!activite) {
        return (
            <View style={styles.page}>
                <Text>Activité introuvable</Text>

                <Pressable onPress={() => router.replace('/(tabs)/activites')}>
                    <Text>Retour</Text>
                </Pressable>
            </View>
        );
    }

    return (
        <View style={styles.page}>
            <Text style={styles.titre}>{activite.Nom}</Text>

            <Text>Catégorie : {activite.Categorie}</Text>
            <Text>Lieu : {activite.Lieu}</Text>
            <Text>Description : {activite.Description}</Text>
            <Text>Capacité : {activite.Capacité}</Text>
            <Text>Inscrits : {activite.Inscrits}</Text>
            <Text>Places restantes : {activite.Restantes}</Text>

            <Text>
                Statut : {activite.Restantes === 0 ? 'Complet' : 'Disponible'}
            </Text>

            <Pressable onPress={() => {
                if (router.canGoBack()) {
                    router.back();
                } else {
                    router.replace('/(tabs)/activites');
                }
            }}>
                <Text style={styles.retour}>Retour</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    page: {
        flex: 1,
        padding: 20,
        gap: 12,
    },
    titre: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    retour: {
        color: 'blue',
        marginTop: 15,
    },
});
