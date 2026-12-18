import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { CarteActivite } from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function ListActivite() {

    const { categorie, disponibles } = useLocalSearchParams();

    const liste = activites.filter((a) => {
        return (
            (!categorie || a.Categorie === 'Atelier') &&
            (disponibles !== '1' || a.Restantes > 0)
        );
    });

    return (
        <View>
            <Text>Les activités du campus</Text>

            <FlatList
                data={liste}
                keyExtractor={(a) => a.ID}
                renderItem={({ item }) => <CarteActivite a={item} />}
                contentContainerStyle={styles.liste}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    liste: { paddingBottom: 22 },
});