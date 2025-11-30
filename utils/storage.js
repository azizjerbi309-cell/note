// utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

export const getNotes = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem('@notes');
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const saveNotes = async (notes) => {
  try {
    await AsyncStorage.setItem('@notes', JSON.stringify(notes));
  } catch (e) {
    console.error(e);
  }
};
