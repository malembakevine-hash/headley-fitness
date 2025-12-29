
import React, { useState } from 'react';
import { geminiService } from '../geminiService';

export const ImageAnalyzer: React.FC = () => {
  const [file, setFile] = useState<string | null>(null);
  const [mimeType, setMimeType] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setMimeType(f.type);
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = (reader.result as string).split(',')[1];
        setFile(base64);
        setResult(null);
      };
      reader.readAsDataURL(f);
    }
  };

  const analyze = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const res = await geminiService.analyzeImage(file, mimeType, "Quel est cet équipement de fitness ou comment est la forme dans cet exercice ?");
      setResult(res);
    } catch (e) {
      setResult("Erreur lors de l'analyse de l'image.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface-dark p-6 rounded-2xl border border-surface-highlight">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">photo_camera</span>
        Intelligence Image
      </h3>
      <input type="file" accept="image/*" onChange={handleUpload} className="block w-full text-sm text-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20 mb-4" />
      {file && (
        <div className="space-y-4">
          <img src={`data:${mimeType};base64,${file}`} className="w-full h-40 object-cover rounded-lg border border-surface-highlight" />
          <button 
            onClick={analyze}
            disabled={loading}
            className="w-full py-2 bg-primary text-background-dark font-bold rounded-lg hover:opacity-90 disabled:opacity-50"
          >
            {loading ? 'Analyse en cours...' : 'Analyser la photo'}
          </button>
        </div>
      )}
      {result && <div className="mt-4 p-4 bg-background-dark rounded-lg text-sm text-gray-300 border border-primary/20">{result}</div>}
    </div>
  );
};

export const VideoAnalyzer: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const simulateVideoAnalysis = async () => {
    setLoading(true);
    try {
      const res = await geminiService.analyzeVideo([], "Fais comme si je venais de télécharger une vidéo de mes squats. Analyse ma profondeur et mon rythme.");
      setResult(res);
    } catch (e) {
      setResult("Erreur lors du traitement de la vidéo.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-surface-dark p-6 rounded-2xl border border-surface-highlight">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">videocam</span>
        Correction de Forme Vidéo
      </h3>
      <div className="border-2 border-dashed border-surface-highlight rounded-xl p-8 text-center text-text-secondary">
        <span className="material-symbols-outlined text-4xl mb-2">upload_file</span>
        <p className="text-sm">Téléchargez un court clip pour une analyse de forme par l'IA</p>
      </div>
      <button 
        onClick={simulateVideoAnalysis}
        disabled={loading}
        className="w-full mt-4 py-2 bg-surface-highlight text-white font-bold rounded-lg border border-primary/30 hover:bg-surface-highlight/80"
      >
        {loading ? 'Traitement du clip...' : 'Analyser le clip de forme'}
      </button>
      {result && <div className="mt-4 p-4 bg-background-dark rounded-lg text-sm text-gray-300 border border-primary/20">{result}</div>}
    </div>
  );
};
