import React, { useState } from 'react'
import { TextInput, View, StyleSheet, Button } from 'react-native'


function App() {

  const [text, setText] = useState('')
  const textLength = text.length > 0

  const inputHandler = (e: any) => {
    setText(e)
    console.log(e)
  }

  const clearHandler = () => {
    setText('')
  }

  return (
    <>
      <View style={styles.container}>
        <TextInput onChangeText={inputHandler} value={text} style={styles.mainInput} />
        <Button onPress={clearHandler} disabled={textLength ? false: true} title='Clear' />
      </View>
    </>
  )
}

export default App



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center'
  },

  mainInput: {
    color: 'white',
    width: '80%',
    borderWidth: 1,
    borderColor: 'gray',
    marginBottom: 20
  }
})