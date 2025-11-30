import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, TextInput, TouchableOpacity, Text } from 'react-native';
import NoteItem from '../components/NoteItem';
import { getNotes, saveNotes } from '../utils/storage';
import { Dimensions } from 'react-native';

const Home = ({ navigation }) => {
  const [notes, setNotes] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [filteredNotes, setFilteredNotes] = useState([]);
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => loadNotes());
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    if (!searchText.trim()) {
      setFilteredNotes(notes);
    } else {
      const filtered = notes.filter(note =>
        note.title.toLowerCase().includes(searchText.toLowerCase()) ||
        note.content.toLowerCase().includes(searchText.toLowerCase())
      );
      setFilteredNotes(filtered);
    }
  }, [searchText, notes]);

  // Fonction pour parser notre format de date "DD/MM/YYYY HH:MM AM/PM"
  const parseCustomDate = (dateString) => {
    if (!dateString) return new Date();
    
    // Si c'est déjà un timestamp ou Date object
    if (dateString instanceof Date) return dateString;
    if (typeof dateString === 'number') return new Date(dateString);
    
    try {
      // Format: "18/12/2024 14:30 PM"
      const parts = dateString.split(' ');
      if (parts.length < 3) return new Date(dateString);
      
      const [datePart, timePart, ampm] = parts;
      const [day, month, year] = datePart.split('/');
      const [hours, minutes] = timePart.split(':');
      
      let hour = parseInt(hours);
      // Ajuster pour AM/PM
      if (ampm === 'PM' && hour < 12) hour += 12;
      if (ampm === 'AM' && hour === 12) hour = 0;
      
      return new Date(year, month - 1, day, hour, minutes);
    } catch (error) {
      console.warn('Error parsing date:', dateString, error);
      return new Date(); // Fallback
    }
  };

  // Fonction de tri par date
  const sortNotesByDate = (notesArray, order) => {
    return [...notesArray].sort((a, b) => {
      try {
        const dateA = parseCustomDate(a.date);
        const dateB = parseCustomDate(b.date);
        return order === 'desc' ? dateB.getTime() - dateA.getTime() : dateA.getTime() - dateB.getTime();
      } catch (error) {
        console.warn('Error sorting notes:', error);
        return 0;
      }
    });
  };

  const loadNotes = async () => {
    const savedNotes = await getNotes();
    const sorted = sortNotesByDate(savedNotes, sortOrder);
    setNotes(sorted);
    setFilteredNotes(sorted);
  };

  // Toggle sort order
  const toggleSortOrder = () => {
    const newOrder = sortOrder === 'desc' ? 'asc' : 'desc';
    setSortOrder(newOrder);
    
    const sortedNotes = sortNotesByDate([...notes], newOrder);
    setNotes(sortedNotes);
    setFilteredNotes(sortedNotes);
  };

  const handleDelete = async (id) => {
    const filtered = notes.filter(note => note.id !== id);
    const sorted = sortNotesByDate(filtered, sortOrder);
    setNotes(sorted);
    setFilteredNotes(sorted);
    await saveNotes(filtered);
  };

  const handleEdit = (note) => {
    navigation.navigate('AddNote', { note });
  };

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <TextInput
        style={styles.searchInput}
        placeholder="Rechercher une note..."
        value={searchText}
        onChangeText={setSearchText}
      />

      {/* Sort Button */}
      <View style={styles.sortContainer}>
        <TouchableOpacity
          style={[styles.sortButton, sortOrder === 'desc' && styles.activeSortButton]}
          onPress={toggleSortOrder}
        >
          <Text style={[styles.sortButtonText, sortOrder === 'desc' && styles.activeSortButtonText]}>
            {sortOrder === 'desc' ? '▼ Plus récent' : '▲ Plus ancien'}
          </Text>
        </TouchableOpacity>
        
        <Text style={styles.sortIndicator}>
          {sortOrder === 'desc' ? 'Récent → Ancien' : 'Ancien → Récent'}
        </Text>
      </View>

      {/* Debug: Afficher les dates pour vérifier */}
      {/* <Text style={styles.debugText}>
        Premier note: {notes[0]?.date} - Dernier note: {notes[notes.length-1]?.date}
      </Text> */}

      {/* Sticky Notes */}
      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item, index }) => (
          <NoteItem 
            note={item} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
            index={index}
            navigation={navigation}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              {searchText ? 'Aucune note trouvée' : 'Aucune note'}
            </Text>
          </View>
        }
      />

      {/* Add Note Button fixed at bottom */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => navigation.navigate('AddNote')}
      >
        <Text style={styles.addButtonText}>Ajouter une note</Text>
      </TouchableOpacity>
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#f9f9f9' },
  searchInput: {
    height: 45,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginTop: 50,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  sortContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  sortButton: {
    backgroundColor: '#f0f0f0',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  activeSortButton: {
    backgroundColor: '#1E90FF',
    borderColor: '#1E90FF',
  },
  sortButtonText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 14,
  },
  activeSortButtonText: {
    color: '#fff',
  },
  sortIndicator: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
  },
  debugText: {
    fontSize: 10,
    color: 'red',
    textAlign: 'center',
    marginBottom: 5,
  },
  addButton: {
    backgroundColor: '#28a745',
    paddingVertical: 17,
    paddingHorizontal: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 19,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  },
});

export default Home;