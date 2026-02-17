import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, ScrollView, RefreshControl } from 'react-native';
import * as Location from 'expo-location';
import { fetchWeather, WeatherData } from '../services/weatherApi';
import { WeatherCard } from '../components/WeatherCard';
import { MapPin } from 'lucide-react-native';

const CurrentWeatherScreen = () => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const loadWeather = async () => {
        try {
            setLoading(true);
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                setLoading(false);
                return;
            }

            const location = await Location.getCurrentPositionAsync({});
            const data = await fetchWeather(location.coords.latitude, location.coords.longitude);
            setWeather(data);
            setErrorMsg(null);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to fetch weather data. Please check your connection.');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadWeather();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        loadWeather();
    };

    if (loading && !refreshing) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#3B82F6" />
                <Text style={styles.loadingText}>Fetching your weather...</Text>
            </View>
        );
    }

    if (errorMsg) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>{errorMsg}</Text>
                <Text style={styles.subErrorText}>Please enable location services in settings.</Text>
            </View>
        );
    }

    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.scrollContent}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        >
            <View style={styles.header}>
                <MapPin size={24} color="#3B82F6" />
                <Text style={styles.title}>Current Location</Text>
            </View>

            {weather && (
                <WeatherCard
                    cityName="Your Location"
                    temperature={weather.temperature}
                    weatherCode={weather.weatherCode}
                    windSpeed={weather.windSpeed}
                    humidity={weather.humidity}
                />
            )}

            <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>Last Update</Text>
                <Text style={styles.infoText}>{new Date(weather?.time || '').toLocaleString()}</Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    scrollContent: {
        padding: 24,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#F8FAFC',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
        marginTop: 40,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1E293B',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: '#64748B',
        fontWeight: '500',
    },
    errorText: {
        fontSize: 18,
        color: '#EF4444',
        fontWeight: '700',
        textAlign: 'center',
    },
    subErrorText: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 8,
        textAlign: 'center',
    },
    infoBox: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 20,
        marginTop: 12,
    },
    infoTitle: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '600',
        marginBottom: 4,
    },
    infoText: {
        fontSize: 16,
        color: '#1E293B',
        fontWeight: '500',
    },
});

export default CurrentWeatherScreen;
