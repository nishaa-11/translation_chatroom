import axios from 'axios';

const TRANSLATION_API_URL = 'https://api.example.com/translate'; // Replace with actual translation API URL

export const translateMessage = async (message: string, targetLanguage: string): Promise<string> => {
    try {
        const response = await axios.post(TRANSLATION_API_URL, {
            text: message,
            target: targetLanguage,
        });
        return response.data.translatedText; // Adjust based on the actual API response structure
    } catch (error) {
        console.error('Error translating message:', error);
        throw new Error('Translation failed');
    }
};