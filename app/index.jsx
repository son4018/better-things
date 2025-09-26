import { View, Text, TextInput, StyleSheet } from 'react-native';
import Landingpage from './ladingpage.jsx'

const Home = () => {
    return (
        <View style={styles.container}>
            <Landingpage />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#FAFAFA'
    },
});

export default Home;