import type { Activite } from '@/data/activites';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';

type Props = { a: Activite };

export function CarteActivite({ a }: Props) {
    return (
        <Link
            href={{ pathname: '/activites/[id]', params: { id: a.ID } }} asChild >
            <Pressable style={styles.carte}>
                <Text style={styles.titre}>{a.Nom}</Text>
                <Text>Catégorie : {a.Categorie}</Text>
                <Text>Places restantes : {a.Restantes}</Text>
                <Text>
                    Statut : {a.Restantes === 0 ? 'Complet' : 'Disponible'}
                </Text>
            </Pressable>
        </Link>
    );
}
const styles = StyleSheet.create({
    carte: { padding: 15,margin: 10,backgroundColor: '#eeeeee',borderRadius: 10},
    titre: {fontSize: 18,fontWeight: 'bold'},
});

