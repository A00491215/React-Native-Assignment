import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ActivityIndicator, Alert, Keyboard } from 'react-native';
import { Search, Save, Check } from 'lucide-react-native';
import { searchCity, fetchWeather, WeatherData } from '../services/weatherApi';
import { addLocation, getLocationsCount } from '../services/database';
import { WeatherCard } from '../components/WeatherCard';

const SearchScreen = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedWeather, setSelectedWeather] = useState<WeatherData | null>(null);
    const [selectedCity, setSelectedCity] = useState<any>(null);
    const [savedCount, setSavedCount] = useState(0);

    useEffect(() => {
        updateSavedCount();
    }, []);

    const updateSavedCount = async () => {
        const count = await getLocationsCount();
        setSavedCount(count);
    };

    const handleSearch = async () => {
        if (query.trim().length < 2) return;
        setLoading(true);
        setSelectedWeather(null);
        Keyboard.dismiss();
        try {
            const cities = await searchCity(query);
            setResults(cities);
        } catch (error) {
            Alert.alert('Error', 'Failed to find locations.');
        } finally {
            setLoading(false);
        }
    };

    const handleSelectCity = async (city: any) => {
        setLoading(true);
        try {
            const weather = await fetchWeather(city.latitude, city.longitude);
            setSelectedWeather(weather);
            setSelectedCity(city);
            setResults([]);
        } catch (error) {
            Alert.alert('Error', 'Failed to fetch weather for selected city.');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!selectedCity || !selectedWeather) return;

        if (savedCount >= 5) {
            Alert.alert('Limit Reached', 'You can only save up to 5 locations. Please remove some first.');
            return;
        }

        const success = await addLocation(selectedCity.name, selectedCity.latitude, selectedCity.longitude);
        if (success) {
            Alert.alert('Success', `${selectedCity.name} has been saved!`);
            updateSavedCount();
        } else {
            Alert.alert('Error', 'City already saved or database error.');
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.searchHeader}>
                <Text style={styles.title}>Search City</Text>
                <View style={styles.searchBar}>
                    <TextInput
                        style={styles.input}
                        placeholder="Search for a city..."
                        value={query}
                        onChangeText={setQuery}
                        onSubmitEditing={handleSearch}
                    />
                    <TouchableOpacity onPress={handleSearch} style={styles.searchBtn}>
                        <Search size={24} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>
            </View>

            {loading && <ActivityIndicator size="large" color="#3B82F6" style={{ marginTop: 20 }} />}

            {!loading && results.length > 0 && (
                <FlatList
                    data={results}
                    keyExtractor={(item) => `${item.id}`}
                    renderItem={({ item }) => (
                        <TouchableOpacity style={styles.resultItem} onPress={() => handleSelectCity(item)}>
                            <Text style={styles.resultText}>{item.name}, {item.country}</Text>
                        </TouchableOpacity>
                    )}
                    style={styles.resultsList}
                />
            )}

            {!loading && selectedWeather && selectedCity && (
                <View style={styles.weatherContainer}>
                    <WeatherCard
                        cityName={selectedCity.name}
                        temperature={selectedWeather.temperature}
                        weatherCode={selectedWeather.weatherCode}
                        windSpeed={selectedWeather.windSpeed}
                        humidity={selectedWeather.humidity}
                    />

                    <TouchableOpacity
                        style={[styles.saveBtn, savedCount >= 5 && styles.disabledBtn]}
                        onPress={handleSave}
                        disabled={savedCount >= 5}
                    >
                        <Save size={20} color="#FFFFFF" />
                        <Text style={styles.saveBtnText}>
                            {savedCount >= 5 ? 'Storage Full (Max 5)' : 'Save Location'}
                        </Text>
                    </TouchableOpacity>
                </View>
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
    searchHeader: {
        marginTop: 40,
        marginBottom: 20,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1E293B',
        marginBottom: 16,
    },
    searchBar: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        paddingHorizontal: 16,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    input: {
        flex: 1,
        height: 50,
        fontSize: 16,
        color: '#1E293B',
    },
    searchBtn: {
        backgroundColor: '#3B82F6',
        padding: 8,
        borderRadius: 12,
    },
    resultsList: {
        marginTop: 10,
    },
    resultItem: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    resultText: {
        fontSize: 16,
        color: '#475569',
        fontWeight: '500',
    },
    weatherContainer: {
        marginTop: 20,
        alignItems: 'center',
    },
    saveBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: '#10B981',
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 16,
        marginTop: 20,
    },
    saveBtnText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    disabledBtn: {
        backgroundColor: '#94A3B8',
    },
});

export default SearchScreen;
