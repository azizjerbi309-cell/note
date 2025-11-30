import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const colors = ['#FFF9A6', '#FFD3B6', '#A6E3FF', '#C3FDB8', '#FFB6C1'];

const NoteItem = ({ note, onEdit, onDelete, index, navigation }) => {
  const backgroundColor = note.color || colors[index % colors.length];

  // Fonction pour cliquer sur la note - AVEC VÉRIFICATION
  const handleNotePress = () => {
    if (navigation) {
      navigation.navigate('ViewNote', { note });
    } else {
      console.warn('Navigation is not available');
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.container, { backgroundColor }]} 
      onPress={handleNotePress}
      activeOpacity={0.7}
    >
      
      {/* Emoji et Titre */}
      <View style={styles.header}>
        {note.emoji && (
          <Text style={styles.emoji}>{note.emoji}</Text>
        )}
        <Text style={styles.title}>{note.title}</Text>
      </View>

      {/* Type de secret */}
      {note.secretType && (
        <Text style={[
          styles.secretType,
          note.secretType === 'Secret' && styles.secretRed,
          note.secretType === 'Confidentiel' && styles.secretOrange,
          note.secretType === 'Privé' && styles.secretBlue,
          note.secretType === 'Public' && styles.secretGreen,
        ]}>
          {note.secretType}
        </Text>
      )}

      {/* DATE ONLY */}
      {note.date && (
        <Text style={styles.date}>{note.date}</Text>
      )}

      {/* Aperçu du contenu (premières lignes) */}
      <Text style={styles.contentPreview} numberOfLines={3}>
        {note.content}
      </Text>

      {/* Boutons Modifier/Supprimer */}
      <View style={styles.buttons}>
        <TouchableOpacity 
          style={[styles.button, styles.editButton]} 
          onPress={(e) => {
            e.stopPropagation(); // Empêcher le déclenchement du onPress de la note
            onEdit(note);
          }}
        >
          <Text style={styles.buttonText}>Modifier</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.button, styles.deleteButton]} 
          onPress={(e) => {
            e.stopPropagation(); // Empêcher le déclenchement du onPress de la note
            onDelete(note.id);
          }}
        >
          <Text style={styles.buttonText}>Supprimer</Text>
        </TouchableOpacity>
      </View>

    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderRadius: 20,
    margin: 10,
    minWidth: 150,
    maxWidth: 200,
    minHeight: 160,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  emoji: {
    fontSize: 16,
    marginRight: 6,
  },
  title: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#333',
    flex: 1,
  },
  secretType: {
    fontSize: 10,
    fontWeight: 'bold',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginBottom: 5,
    color: '#fff',
  },
  secretRed: {
    backgroundColor: '#dc3545',
  },
  secretOrange: {
    backgroundColor: '#fd7e14',
  },
  secretBlue: {
    backgroundColor: '#0d6efd',
  },
  secretGreen: {
    backgroundColor: '#198754',
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
  },
  contentPreview: { 
    fontSize: 14, 
    color: '#555', 
    marginBottom: 10,
    flex: 1,
    lineHeight: 18,
  },
  buttons: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  button: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 70,
  },
  editButton: { backgroundColor: '#1E90FF' },
  deleteButton: { backgroundColor: '#FF4C4C' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 14 },
});

export default NoteItem;