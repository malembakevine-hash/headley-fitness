
import { GoogleGenAI, GenerateContentResponse, Modality } from "@google/genai";

// Initialisation du client.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

const TEXT_MODEL = 'gemini-3-pro-preview';
const IMAGE_MODEL = 'gemini-2.5-flash-image';
const LIVE_MODEL = 'gemini-2.5-flash-native-audio-preview-09-2025';

export const geminiService = {
  async chat(message: string, history: { role: 'user' | 'model', text: string }[]): Promise<string> {
    const ai = getAI();
    const chatSession = ai.chats.create({
      model: TEXT_MODEL,
      config: {
        systemInstruction: "Vous êtes Headley, un coach fitness d'élite propulsé par l'IA. Vous êtes encourageant, scientifique et direct. Aidez les utilisateurs avec leurs questions sur le fitness, la nutrition et la récupération. Répondez toujours en français.",
      },
    });
    const response = await chatSession.sendMessage({ message });
    return response.text || "Je suis désolé, je n'ai pas pu traiter votre demande.";
  },

  async analyzeImage(fileBase64: string, mimeType: string, prompt: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: {
        parts: [
          { inlineData: { data: fileBase64, mimeType } },
          { text: prompt || "Analyse cette image pour obtenir des informations liées au fitness (équipement, forme, nutrition). Réponds en français." }
        ]
      },
    });
    return response.text || "Aucune analyse disponible.";
  },

  async analyzeVideo(frames: { data: string, mimeType: string }[], prompt: string): Promise<string> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: TEXT_MODEL,
      contents: {
        parts: [
          ...frames.map(f => ({ inlineData: { data: f.data, mimeType: f.mimeType } })),
          { text: prompt || "Analyse cette séquence vidéo pour corriger la forme ou compter les répétitions. Réponds en français." }
        ]
      },
    });
    return response.text || "Aucune analyse disponible.";
  },

  async generateMotivation(prompt: string): Promise<string | null> {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: IMAGE_MODEL,
      contents: {
        parts: [{ text: `Une affiche de motivation fitness cinématique et de haute qualité : ${prompt}. Esthétique sombre, minimaliste et puissante avec des accents verts.` }],
      },
      config: {
        imageConfig: { aspectRatio: "1:1" }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  },

  connectLive(callbacks: any) {
    const ai = getAI();
    return ai.live.connect({
      model: LIVE_MODEL,
      callbacks,
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
        },
        systemInstruction: 'Vous êtes Headley, un coach fitness IA en temps réel. Vous observez l\'utilisateur via sa caméra. Donnez des corrections de forme instantanées et de la motivation à haute énergie. Soyez bref et parlez en français.',
      },
    });
  }
};

export const audioUtils = {
  encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  },
  decode(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  },
  async decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  },
  createBlob(data: Float32Array): { data: string, mimeType: string } {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
      int16[i] = data[i] * 32768;
    }
    return {
      data: audioUtils.encode(new Uint8Array(int16.buffer)),
      mimeType: 'audio/pcm;rate=16000',
    };
  }
};
