import axios from 'axios';

const FAKE_STORE_API = 'https://fakestoreapi.com';
const WEATHER_API_KEY = 'your-weather-api-key';
const WEATHER_API_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchRecommendedHotels = async () => {
  try {
    const response = await axios.get(`${FAKE_STORE_API}/products`);
    return response.data.slice(0, 5).map(product => ({
      id: product.id.toString(),
      name: product.title,
      location: product.category,
      rating: Math.floor(Math.random() * 2) + 3, // 3-5 stars
      price: Math.floor(product.price * 10), // Convert to realistic hotel prices
      image: '🏨',
      description: product.description,
    }));
  } catch (error) {
    console.log('Error fetching recommended hotels:', error);
    return [];
  }
};

export const fetchWeather = async (city) => {
  try {
    const response = await axios.get(
      `${WEATHER_API_URL}/weather?q=${city}&appid=${WEATHER_API_KEY}&units=metric`
    );
    return response.data;
  } catch (error) {
    console.log('Error fetching weather:', error);
    return null;
  }
};