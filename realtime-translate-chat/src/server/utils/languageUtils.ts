export function detectLanguage(text: string): string {
    // Simple language detection logic (placeholder)
    const languages = ['en', 'es', 'fr', 'de', 'zh'];
    const detectedLanguage = languages.find(lang => text.includes(lang)) || 'en';
    return detectedLanguage;
}

export function validateLanguage(lang: string): boolean {
    const supportedLanguages = ['en', 'es', 'fr', 'de', 'zh'];
    return supportedLanguages.includes(lang);
}