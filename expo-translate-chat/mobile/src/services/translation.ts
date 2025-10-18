import axios from 'axios';

const TRANSLATION_API_URL = 'https://api.example.com/translate'; // Replace with your translation API URL
const API_KEY = 'your_api_key'; // Replace with your API key

export const translateMessage = async (text: string, targetLanguage: string): Promise<string> => {
    try {
        const response = await axios.post(TRANSLATION_API_URL, {
            text,
            targetLanguage,
        }, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json',
            },
        });

        return response.data.translatedText; // Adjust based on your API response structure
    } catch (error) {
        console.error('Translation error:', error);
        throw new Error('Translation failed');
    }
};

export const detectLanguage = async (text: string): Promise<string> => {
    try {
        const response = await axios.post(`${TRANSLATION_API_URL}/detect`, {
            text,
        }, {
            headers: {
                'Authorization': `Bearer ${API_KEY}`,
                'Content-Type': 'application/json',
            },
        });

        return response.data.language; // Adjust based on your API response structure
    } catch (error) {
        console.error('Language detection error:', error);
        throw new Error('Language detection failed');
    }
};