import { StyleSheet, Text, View } from 'react-native';

export default function(){
    return(
        <View style={styles.page}> 
            <Text style={styles.propos}>À propos</Text>
            <Text style={styles.fsa}>FSA</Text>
            <Text style={styles.module}>module IAIL S5</Text>
            <Text style={styles.locale}>Toutes les données sont locales.</Text>
            </View>
    );
}
const styles=StyleSheet.create({
    page:{flex:1,padding:24,gap:14},
    propos:{fontSize:23,color:'#071a36'},
    fsa:{fontSize:16,color:'#518be2'},
    module:{fontSize:16,color:'#226cda'},
    locale:{fontSize:1,color:'#226cda'},
}
);
