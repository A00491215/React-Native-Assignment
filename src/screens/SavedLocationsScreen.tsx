import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, Alert, Screen } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Trash2, MapPin } from 'lucide-react-native';
import { getLocations, deleteLocation, SavedLocation } from '../services/database';
import { fetchWeather, WeatherData } from '../services/weatherApi';
import { WeatherCard } from '../components/WeatherCard';

interface WeatherWithLocation extends WeatherData {
    id: number;
    cityName: string;
}

const SavedLocationsScreen = () => {
    const [locations, setLocations] = useState<WeatherWithLocation[]>([]);
    const [loading, setLoading] = useState(true);

    const loadSavedWeatherData = async () => {
        try {
            setLoading(true);
            const saved = await getLocations();
            const weatherPromises = saved.map(async (loc) => {
                const weather = await fetchWeather(loc.latitude, loc.longitude);
                return {
                    ...weather,
                    id: loc.id,
                    cityName: loc.name,
                };
            });
            const data = await Promise.all(weatherPromises);
            setLocations(data);
        } catch (error) {
            console.error(error);
            Alert.alert('Error', 'Failed to load weather for saved locations.');
        } finally {
            setLoading(false);
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadSavedWeatherData();
        }, [])
    );

    const handleDelete = async (id: number, name: string) => {
        Alert.alert(
            'Remove Location',
            `Are you sure you want to remove ${name}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Remove',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteLocation(id);
                        loadSavedWeatherData();
                    }
                },
            ]
        );
    };

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#3B82F6" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Saved Locations</Text>
                <Text style={styles.count}>{locations.length}/5</Text>
            </View>

            {locations.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <MapPin size={48} color="#CBD5E1" />
                    <Text style={styles.emptyText}>No saved locations yet.</Text>
                    <Text style={styles.emptySubText}>Add cities from the Search screen.</Text>
                </View>
            ) : (
                <FlatList
                    data={locations}
                    keyExtractor={(item) => `${item.id}`}
                    renderItem={({ item }) => (
                        <View style={styles.cardWrapper}>
                            <WeatherCard
                                cityName={item.cityName}
                                temperature={item.temperature}
                                weatherCode={item.weatherCode}
                                windSpeed={item.windSpeed}
                                humidity={item.humidity}
                            />
                            <TouchableOpacity
                                style={styles.deleteBtn}
                                onPress={() => handleDelete(item.id, item.cityName)}
                            >
                                <Trash2 size={20} color="#EF4444" />
                                <Text style={styles.deleteText}>Remove</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
        padding: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginTop: 40,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1E293B',
    },
    count: {
        fontSize: 16,
        color: '#64748B',
        fontWeight: '600',
    },
    cardWrapper: {
        marginBottom: 20,
    },
    deleteBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        backgroundColor: '#FEE2E2',
        paddingVertical: 10,
        borderRadius: 12,
        marginTop: -8,
    },
    deleteText: {
        color: '#EF4444',
        fontSize: 14,
        fontWeight: '700',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -100,
    },
    emptyText: {
        fontSize: 20,
        fontWeight: '700',
        color: '#64748B',
        marginTop: 16,
    },
    emptySubText: {
        fontSize: 14,
        color: '#94A3B8',
        marginTop: 8,
    },
    listContent: {
        paddingBottom: 40,
    },
});

export default SavedLocationsScreen;
