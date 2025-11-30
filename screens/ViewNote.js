import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const ViewNote = ({ route, navigation }) => {
  const { note } = route.params;

  return (
    <View style={[styles.container, { backgroundColor: note.color || '#fff' }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>← Retour</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Emoji et Titre */}
        <View style={styles.titleContainer}>
          {note.emoji && (
            <Text style={styles.emoji}>{note.emoji}</Text>
          )}
          <Text style={styles.title}>{note.title}</Text>
        </View>

        {/* Date et Type de secret */}
        <View style={styles.metaContainer}>
          {note.date && (
            <Text style={styles.date}>📅 {note.date}</Text>
          )}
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
        </View>

        {/* Contenu */}
        <Text style={styles.contentText}>{note.content}</Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 50,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  emoji: {
    fontSize: 24,
    marginRight: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  metaContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  date: {
    fontSize: 14,
    color: '#666',
  },
  secretType: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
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
  contentText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
    textAlign: 'left',
  },
});

export default ViewNote;