import { Theme } from './types';

export const themes: Theme[] = [
    {
        name: "Corporate Blue",
        description: "Professional and trustworthy.",
        colors: {
            primary: '#1E3A8A', // brand-blue-dark
            secondary: '#BFDBFE', // blue-200
            background: '#FFFFFF',
            text: '#1F2937', // gray-800
            textOnPrimary: '#FFFFFF',
            textOnSecondary: '#1E3A8A',
        }
    },
    {
        name: "Elegant Crimson",
        description: "Refined, classic, and luxurious.",
        colors: {
            primary: '#9F1239', // rose-800
            secondary: '#FFE4E6', // rose-100
            background: '#FFF7F5', // stone-50
            text: '#374151', // gray-700
            textOnPrimary: '#FFFFFF',
            textOnSecondary: '#9F1239'
        }
    },
    {
        name: "Eco Green",
        description: "Natural, fresh, and sustainable.",
        colors: {
            primary: '#166534', // green-800
            secondary: '#BBF7D0', // green-200
            background: '#F0FDF4', // green-50
            text: '#1F2937', // gray-800
            textOnPrimary: '#FFFFFF',
            textOnSecondary: '#14532D', // green-900
        }
    },
    {
        name: "Modern Dark",
        description: "Sleek, luxurious, and tech-focused.",
        colors: {
            primary: '#F97316', // brand-orange-light
            secondary: '#374151', // gray-700
            background: '#111827', // gray-900
            text: '#E5E7EB', // gray-200
            textOnPrimary: '#FFFFFF',
            textOnSecondary: '#F3F4F6', // gray-100
        }
    },
    {
        name: "Creative Vibrant",
        description: "Bold, energetic, and artistic.",
        colors: {
            primary: '#BE185D', // pink-700
            secondary: '#FCE7F3', // pink-100
            background: '#FFF1F2', // pink-50
            text: '#374151', // gray-700
            textOnPrimary: '#FFFFFF',
            textOnSecondary: '#9D174D' // pink-800
        }
    }
];