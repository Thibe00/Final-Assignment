import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const HotelCard = ({ hotel, onPress }) => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    if (hasHalfStar) {
      stars.push('✨');
    }

    return stars.join('');
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Text style={styles.emoji}>{hotel.image}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.name}>{hotel.name}</Text>
        <Text style={styles.location}>{hotel.location}</Text>
        
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>{renderStars(hotel.rating)}</Text>
          <Text style={styles.ratingText}>({hotel.rating})</Text>
        </View>
        
        <Text style={styles.description}>{hotel.description}</Text>
        
        <View style={styles.amenities}>
          {hotel.amenities.slice(0, 3).map((amenity, index) => (
            <Text key={index} style={styles.amenity}>• {amenity}</Text>
          ))}
        </View>
        
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${hotel.price}</Text>
          <Text style={styles.night}>/night</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    marginRight: 15,
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 50,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  rating: {
    fontSize: 14,
    marginRight: 5,
  },
  ratingText: {
    fontSize: 14,
    color: '#666',
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 18,
  },
  amenities: {
    marginBottom: 10,
  },
  amenity: {
    fontSize: 12,
    color: '#888',
    lineHeight: 16,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF385C',
  },
  night: {
    fontSize: 14,
    color: '#666',
    marginLeft: 4,
  },
});

export default HotelCard;