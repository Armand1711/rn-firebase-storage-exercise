import { StyleSheet, Text, TextInput, TouchableOpacity, View, Image } from 'react-native'
import React, { useState } from 'react'
import * as ImagePicker from 'expo-image-picker'

const AddScreen = () => {
  const [title, setTitle] = useState<string>('')
  const [image, setImage] = useState<string | null>(null)

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert('Permission to access gallery is required!');
      return;
    }
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImage(result.assets[0].uri);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.inputField}
        placeholder="Memory Title"
        onChangeText={setTitle}
        defaultValue={title}
      />

      <TouchableOpacity style={styles.uploadButton} onPress={pickImage}>
        <Text style={styles.uploadButtonText}>Upload Image</Text>
      </TouchableOpacity>

      {image && (
        <Image source={{ uri: image }} style={styles.imagePreview} />
      )}

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add Memory</Text>
      </TouchableOpacity>
    </View>
  )
}

export default AddScreen

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  inputField: {
    borderWidth: 2,
    borderColor: 'black',
    marginTop: 15,
    padding: 10
  },
  uploadButton: {
    backgroundColor: "#0080FF",
    padding: 12,
    marginTop: 20,
    borderRadius: 5,
    alignItems: 'center'
  },
  uploadButtonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  imagePreview: {
    width: '100%',
    height: 200,
    marginTop: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc'
  },
  button: {
    backgroundColor: "green",
    textAlign: 'center',
    padding: 15,
    marginTop: 30
  },
  buttonText: {
    textAlign: 'center',
    color: 'white'
  },
})