import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Alert, TouchableOpacity, Text, ScrollView } from 'react-native';
import { getNotes, saveNotes } from '../utils/storage';

const colors = ['#FFF9A6', '#FFD3B6', '#A6E3FF', '#C3FDB8', '#FFB6C1'];
// Emojis de mood/humeur pour l'écriture
const emojis = ['😊', '😢', '😠', '🤔', '🎉']; 
const secretTypes = ['Public', 'Privé', 'Confidentiel', 'Secret']; // Types de secret

const AddNote = ({ route, navigation }) => {
  const noteToEdit = route.params?.note;
  const [title, setTitle] = useState(noteToEdit?.title || '');
  const [content, setContent] = useState(noteToEdit?.content || '');
  const [selectedEmoji, setSelectedEmoji] = useState(noteToEdit?.emoji || '');
  const [selectedSecretType, setSelectedSecretType] = useState(noteToEdit?.secretType || 'Public');

  // Function to format date as "DD/MM/YYYY HH:MM AM/PM"
  const formatDate = (date) => {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12;
    
    return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Erreur', 'Le titre et le contenu ne peuvent pas être vides.');
      return;
    }

    const notes = await getNotes();
    if (noteToEdit) {
      const updated = notes.map(n => 
        n.id === noteToEdit.id ? { 
          ...n, 
          title, 
          content, 
          emoji: selectedEmoji,
          secretType: selectedSecretType
        } : n
      );
      await saveNotes(updated);
    } else {
      const newNote = { 
        id: Date.now(), 
        title, 
        content, 
        date: formatDate(new Date()),
        emoji: selectedEmoji,
        secretType: selectedSecretType,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
      notes.push(newNote);
      await saveNotes(notes);
    }
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      {/* Titre */}
      <TextInput
        placeholder="Titre de la note"
        style={styles.input}
        multiline={true}
        value={title}
        onChangeText={setTitle}
      />

      {/* Contenu */}
      <TextInput
        placeholder="Contenu de la note"
        style={[styles.input, styles.contentInput]}
        multiline={true}
        value={content}
        onChangeText={setContent}
      />

      {/* Sélection d'emoji */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Choisir un emoji</Text>
        <View style={styles.emojisContainer}>
          {emojis.map((emoji, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.emojiButton,
                selectedEmoji === emoji && styles.selectedEmojiButton
              ]}
              onPress={() => setSelectedEmoji(emoji)}
            >
              <Text style={styles.emojiText}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {selectedEmoji ? (
          <Text style={styles.selectedText}>Emoji sélectionné: {selectedEmoji}</Text>
        ) : (
          <Text style={styles.hintText}>Aucun emoji sélectionné</Text>
        )}
      </View>

      {/* Type de secret */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Type de secret</Text>
        <View style={styles.secretTypesContainer}>
          {secretTypes.map((type, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.secretTypeButton,
                selectedSecretType === type && styles.selectedSecretTypeButton
              ]}
              onPress={() => setSelectedSecretType(type)}
            >
              <Text style={[
                styles.secretTypeText,
                selectedSecretType === type && styles.selectedSecretTypeText
              ]}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.selectedText}>
          Niveau: {selectedSecretType}
          {selectedSecretType === 'Public' && ' 🌐'}
          {selectedSecretType === 'Privé' && ' 🔒'}
          {selectedSecretType === 'Confidentiel' && ' 🚫'}
          {selectedSecretType === 'Secret' && ' 💎'}
        </Text>
      </View>

      {/* Bouton Enregistrer */}
      <View style={styles.saveButtonContainer}>
        <Button title="Enregistrer la note" color="#28a745" onPress={handleSave} />
      </View>

      {/* Bouton Annuler */}
      <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelButtonText}>Annuler</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 15, 
    backgroundColor: '#8F3AEB' 
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  contentInput: {
    height: 120,
    textAlignVertical: 'top',
  },
  section: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  emojisContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  emojiButton: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#f0f0f0',
    minWidth: 50,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedEmojiButton: {
    backgroundColor: '#FFD700',
    borderColor: '#FFA500',
    transform: [{ scale: 1.1 }],
  },
  emojiText: {
    fontSize: 20,
  },
  secretTypesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  secretTypeButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#dee2e6',
    minWidth: '48%',
    alignItems: 'center',
  },
  selectedSecretTypeButton: {
    backgroundColor: '#6c5ce7',
    borderColor: '#5b4fcf',
  },
  secretTypeText: {
    fontSize: 14,
    color: '#495057',
    fontWeight: '500',
  },
  selectedSecretTypeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  selectedText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  hintText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  saveButtonContainer: {
    marginBottom: 10,
  },
  cancelButton: {
    padding: 15,
    borderRadius: 10,
    backgroundColor: '#6c757d',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default AddNote;