import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Cloud, Sun, CloudRain, CloudLightning, CloudSnow, Wind, Droplets } from 'lucide-react-native';
import { getWeatherDescription } from '../services/weatherApi';

interface WeatherCardProps {
    cityName: string;
    temperature: number;
    weatherCode: number;
    windSpeed: number;
    humidity: number;
    onDelete?: () => void;
}

const WeatherIcon = ({ code, size = 48 }: { code: number, size?: number }) => {
    if (code === 0) return <Sun color="#FDB813" size={size} />;
    if (code <= 3) return <Cloud color="#94A3B8" size={size} />;
    if (code >= 51 && code <= 65) return <CloudRain color="#3B82F6" size={size} />;
    if (code >= 71 && code <= 75) return <CloudSnow color="#E2E8F0" size={size} />;
    if (code >= 80 && code <= 82) return <CloudRain color="#2563EB" size={size} />;
    if (code >= 95) return <CloudLightning color="#7C3AED" size={size} />;
    return <Cloud color="#64748B" size={size} />;
};

export const WeatherCard: React.FC<WeatherCardProps> = ({
    cityName,
    temperature,
    weatherCode,
    windSpeed,
    humidity
}) => {
    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.cityName}>{cityName}</Text>
                <WeatherIcon code={weatherCode} />
            </View>

            <View style={styles.mainInfo}>
                <Text style={styles.temp}>{Math.round(temperature)}°C</Text>
                <Text style={styles.desc}>{getWeatherDescription(weatherCode)}</Text>
            </View>

            <View style={styles.footer}>
                <View style={styles.stat}>
                    <Wind size={18} color="#64748B" />
                    <Text style={styles.statText}>{windSpeed} km/h</Text>
                </View>
                <View style={styles.stat}>
                    <Droplets size={18} color="#64748B" />
                    <Text style={styles.statText}>{humidity}%</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        elevation: 8,
        marginVertical: 12,
        width: '100%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    cityName: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1E293B',
    },
    mainInfo: {
        alignItems: 'center',
        marginBottom: 24,
    },
    temp: {
        fontSize: 64,
        fontWeight: '800',
        color: '#1E293B',
    },
    desc: {
        fontSize: 18,
        color: '#64748B',
        fontWeight: '500',
        marginTop: -8,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingTop: 16,
    },
    stat: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statText: {
        fontSize: 14,
        color: '#475569',
        fontWeight: '600',
    },
});
