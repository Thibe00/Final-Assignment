import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { doc, collection, addDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';

const BookingScreen = ({ route, navigation }) => {
  const { hotel } = route.params;
  const { user } = useAuth();
  
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState(1);
  const [loading, setLoading] = useState(false);

  const calculateTotal = () => {
    if (!checkInDate || !checkOutDate) return hotel.price;
    
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    
    return nights > 0 ? nights * hotel.price * rooms : hotel.price * rooms;
  };

  const validateBooking = () => {
    if (!checkInDate || !checkOutDate) {
      Alert.alert('Error', 'Please select check-in and check-out dates');
      return false;
    }

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkIn < today) {
      Alert.alert('Error', 'Check-in date cannot be in the past');
      return false;
    }

    if (checkOut <= checkIn) {
      Alert.alert('Error', 'Check-out date must be after check-in date');
      return false;
    }

    return true;
  };

  const handleConfirmBooking = async () => {
    if (!validateBooking()) return;

    setLoading(true);
    try {
      const bookingData = {
        hotelId: hotel.id,
        hotelName: hotel.name,
        userId: user.uid,
        checkInDate,
        checkOutDate,
        rooms,
        guests,
        totalPrice: calculateTotal(),
        status: 'confirmed',
        createdAt: new Date(),
      };

      await addDoc(collection(db, 'bookings'), bookingData);

      Alert.alert(
        'Booking Confirmed!',
        `Your booking at ${hotel.name} has been confirmed. Total: $${calculateTotal()}`,
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Explore')
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to confirm booking. Please try again.');
    }
    setLoading(false);
  };

  const showDatePicker = (type) => {
    // In a real app, you would use a proper date picker component
    Alert.alert(
      'Select Date',
      `Choose ${type} date`,
      [
        { text: 'Tomorrow', onPress: () => {
          const date = new Date();
          date.setDate(date.getDate() + 1);
          if (type === 'check-in') setCheckInDate(date.toISOString().split('T')[0]);
          else setCheckOutDate(date.toISOString().split('T')[0]);
        }},
        { text: 'Next Week', onPress: () => {
          const date = new Date();
          date.setDate(date.getDate() + 7);
          if (type === 'check-in') setCheckInDate(date.toISOString().split('T')[0]);
          else setCheckOutDate(date.toISOString().split('T')[0]);
        }},
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.hotelName}>{hotel.name}</Text>
        <Text style={styles.location}>{hotel.location}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Booking Details</Text>
        
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Check-in Date</Text>
          <TouchableOpacity 
            style={styles.dateInput}
            onPress={() => showDatePicker('check-in')}
          >
            <Text style={checkInDate ? styles.dateText : styles.placeholderText}>
              {checkInDate || 'Select check-in date'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Check-out Date</Text>
          <TouchableOpacity 
            style={styles.dateInput}
            onPress={() => showDatePicker('check-out')}
          >
            <Text style={checkOutDate ? styles.dateText : styles.placeholderText}>
              {checkOutDate || 'Select check-out date'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Rooms</Text>
          <View style={styles.counterContainer}>
            <TouchableOpacity 
              style={styles.counterButton}
              onPress={() => setRooms(Math.max(1, rooms - 1))}
            >
              <Text style={styles.counterText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{rooms}</Text>
            <TouchableOpacity 
              style={styles.counterButton}
              onPress={() => setRooms(rooms + 1)}
            >
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Guests</Text>
          <View style={styles.counterContainer}>
            <TouchableOpacity 
              style={styles.counterButton}
              onPress={() => setGuests(Math.max(1, guests - 1))}
            >
              <Text style={styles.counterText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.counterValue}>{guests}</Text>
            <TouchableOpacity 
              style={styles.counterButton}
              onPress={() => setGuests(guests + 1)}
            >
              <Text style={styles.counterText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Price Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>${hotel.price} x {rooms} room(s)</Text>
          <Text style={styles.summaryText}>${hotel.price * rooms}</Text>
        </View>
        {checkInDate && checkOutDate && (
          <View style={styles.summaryRow}>
            <Text style={styles.summaryText}>
              {Math.ceil((new Date(checkOutDate) - new Date(checkInDate)) / (1000 * 60 * 60 * 24))} nights
            </Text>
            <Text style={styles.summaryText}>${calculateTotal()}</Text>
          </View>
        )}
        <View style={[styles.summaryRow, styles.totalRow]}>
          <Text style={styles.totalText}>Total</Text>
          <Text style={styles.totalText}>${calculateTotal()}</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.confirmButton, loading && styles.buttonDisabled]}
        onPress={handleConfirmBooking}
        disabled={loading}
      >
        <Text style={styles.confirmButtonText}>
          {loading ? 'Confirming...' : 'Confirm Booking'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  hotelName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  location: {
    fontSize: 16,
    color: '#666',
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  dateInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 10,
  },
  dateText: {
    fontSize: 16,
    color: '#333',
  },
  placeholderText: {
    fontSize: 16,
    color: '#999',
  },
  counterContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 10,
  },
  counterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  counterValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  summary: {
    padding: 20,
    backgroundColor: '#f8f8f8',
    margin: 20,
    borderRadius: 10,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 16,
    color: '#666',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    paddingTop: 10,
    marginTop: 5,
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  confirmButton: {
    backgroundColor: '#FF385C',
    margin: 20,
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default BookingScreen;