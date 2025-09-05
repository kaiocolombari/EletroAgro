import React from 'react';
import { Button } from 'react-native-paper';
import {StyleSheet, View } from 'react-native';

export default function ButtonCustom({ title, onPress, disabled }) {
    return (
        <View style={styles.container}>
            <Button mode='elevated' loading={disabled} onPress={disabled ? () => {null} : onPress} buttonColor='#04301f' textColor='#ffffff' style={styles.button} labelStyle={styles.buttonText} >
                {title}
            </Button>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "80%",
        justifyContent: "flex-end"
    },
    button: {
        width: '45%',
        marginTop: 10,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
    },
});
