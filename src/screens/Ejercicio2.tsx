import React from 'react'
import { StyleSheet, View } from 'react-native'

export const Ejercicio2 = () => {
    return (
        <View style={styles.container}>
            <View style={styles.box1}></View>
            <View style={styles.box2}></View>
            <View style={styles.box3}></View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        //Ejercicio 1
        //flex: 1,
        
        //Ejercicio2
        flex: 1,
        justifyContent: "center",
        
        backgroundColor: "#A6CDC6",
    },

    box1: {
        // Ejercicio 1
        // flex: 1,
        // top: 0,
        // right: 0,
        // position: "absolute",
        // width: 80,
        // height: 80,

        //  Ejercicio 2
        width: 80,
        height: 80,

        backgroundColor: "#FF9F00",
        borderWidth: 7,
        borderColor: "#143D60",
    },

    box2: {
        // Ejercicio 1
        // position: "absolute",
        // top: 80, 
        // bottom: 80, 
        // right: 0,
        // width: 80,
        // height: 80,

        //  Ejercicio 2
        width: 80,
        height: 80,

        backgroundColor: "#7ADAA5",
        borderWidth: 7,
        borderColor: "#239BA7",
    },

    box3: {
        // Ejercicio 1
        // flex: 1,
        // position: "absolute",
        // right: 0,
        // bottom: 0,

        //  Ejercicio 2
        width: 80,
        height: 80,


        backgroundColor: "#004030",
        borderWidth: 7,
        borderColor: "#FFA673",
    }
})
