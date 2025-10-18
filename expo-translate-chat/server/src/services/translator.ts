import axios from 'axios';

const TRANSLATION_API_URL = 'https://api.example.com/translate'; // Replace with actual translation API URL
const API_KEY = 'your_api_key'; // Replace with your actual API key

export const translateText = async (text: string, targetLanguage: string): Promise<string> => {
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

        return response.data.translatedText; // Adjust based on the actual API response structure
    } catch (error) {
        console.error('Error translating text:', error);
        throw new Error('Translation failed');
    }
};