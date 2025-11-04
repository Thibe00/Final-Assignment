import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput } from 'react-native';
import HotelCard from '../../components/HotelCard';

const ExploreScreen = ({ navigation }) => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');

  const sampleHotels = [
    {
      id: '1',
      name: 'Grand Plaza Hotel',
      location: 'New York, USA',
      rating: 4.5,
      price: 299,
      image: '🏨',
      description: 'Luxury hotel in the heart of Manhattan',
      amenities: ['WiFi', 'Pool', 'Spa', 'Gym']
    },
    {
      id: '2',
      name: 'Seaside Resort',
      location: 'Miami, USA',
      rating: 4.2,
      price: 199,
      image: '🌴',
      description: 'Beautiful beachfront resort with amazing views',
      amenities: ['WiFi', 'Pool', 'Beach', 'Restaurant']
    },
    {
      id: '3',
      name: 'Mountain Lodge',
      location: 'Swiss Alps',
      rating: 4.8,
      price: 399,
      image: '🏔️',
      description: 'Cozy lodge with stunning mountain views',
      amenities: ['WiFi', 'Fireplace', 'Spa', 'Restaurant']
    }
  ];

  useEffect(() => {
    setHotels(sampleHotels);
    setFilteredHotels(sampleHotels);
  }, []);

  useEffect(() => {
    filterAndSortHotels();
  }, [searchQuery, sortBy, hotels]);

  const filterAndSortHotels = () => {
    let filtered = hotels.filter(hotel =>
      hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hotel.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'rating':
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredHotels(filtered);
  };

  const handleHotelPress = (hotel) => {
    navigation.navigate('HotelDetails', { hotel });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Find Your Perfect Stay</Text>
      
      <TextInput
        style={styles.searchInput}
        placeholder="Search hotels or locations..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <View style={styles.filterContainer}>
        <Text style={styles.filterLabel}>Sort by:</Text>
        <TouchableOpacity 
          style={[styles.filterButton, sortBy === 'name' && styles.activeFilter]}
          onPress={() => setSortBy('name')}
        >
          <Text style={styles.filterText}>Name</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterButton, sortBy === 'price' && styles.activeFilter]}
          onPress={() => setSortBy('price')}
        >
          <Text style={styles.filterText}>Price</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.filterButton, sortBy === 'rating' && styles.activeFilter]}
          onPress={() => setSortBy('rating')}
        >
          <Text style={styles.filterText}>Rating</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredHotels}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HotelCard hotel={item} onPress={() => handleHotelPress(item)} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  filterLabel: {
    marginRight: 10,
    fontSize: 16,
    color: '#666',
  },
  filterButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    marginRight: 10,
  },
  activeFilter: {
    backgroundColor: '#FF385C',
  },
  filterText: {
    color: '#333',
    fontSize: 14,
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default ExploreScreen;