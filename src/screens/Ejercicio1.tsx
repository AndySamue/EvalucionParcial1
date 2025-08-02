import React, { useState } from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'

export const Ejercicio1 = () => {

    const numeros: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

    const pares = numeros.filter((pares) => pares % 2 === 0);
    const impares = numeros.filter((impares) => impares % 2 !== 0);
    const [mostrar, setMostrar] = useState(false);

    return (
        <View style={styles.container}>
            <Text>BIENEVENIDO</Text>
            <Text>Vector: {numeros.join(',')} </Text>
            <Button title="Clasificar" onPress={() => setMostrar(true)} />
            {mostrar && (
                <>
                    <Text>Números pares: {pares.join(', ')}</Text>
                    <Text>Números impares: {impares.join(', ')}</Text>
                </>
            )}

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})
