export interface SocketData {
    userId: string;
    message: string;
    language: string;
}

export interface TranslationRequest {
    text: string;
    targetLanguage: string;
    sourceLanguage: string;
}