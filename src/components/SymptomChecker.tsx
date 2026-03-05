import React, { useState } from "react";
import { Stethoscope, Send, Loader2, Info } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini on the frontend
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || "" });

const SYSTEM_INSTRUCTION = `You are a public health awareness assistant.
Provide general disease awareness and preventive guidance.
Do NOT provide prescriptions or medical diagnosis.
Always recommend consulting a doctor for serious symptoms.
Include a short disclaimer in every response.`;

export default function SymptomChecker() {
  const [symptoms, setSymptoms] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim() || isLoading) return;

    setIsLoading(true);
    setResult(null);

    try {
      const prompt = `I am experiencing the following symptoms: ${symptoms}. Please provide general health awareness information, potential causes, and preventive measures. Remember to include a medical disclaimer.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      setResult(response.text || "Unable to process symptoms at this time.");
    } catch (error) {
      console.error("Symptom checker error:", error);
      setResult("Unable to process symptoms at this time. Please consult a medical professional.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-xl border border-blue-50 overflow-hidden">
      <div className="bg-blue-600 p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-white/20 p-3 rounded-2xl">
            <Stethoscope className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">Symptom Checker</h2>
            <p className="text-blue-100 text-sm">AI-powered health guidance</p>
          </div>
        </div>
        <p className="text-blue-50 text-sm leading-relaxed">
          Describe what you're feeling, and our AI will provide general information about potential conditions and next steps.
        </p>
      </div>

      <div className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              How are you feeling?
            </label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g., I have a mild fever, dry cough, and I've been feeling very tired for two days..."
              className="w-full h-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading || !symptoms.trim()}
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing Symptoms...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Analyze Symptoms
              </>
            )}
          </button>
        </form>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-6 bg-blue-50 rounded-2xl border border-blue-100"
            >
              <div className="flex items-center gap-2 text-blue-700 mb-3">
                <Info className="w-5 h-5" />
                <h4 className="font-bold">AI Guidance</h4>
              </div>
              <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                {result}
              </div>
              <div className="mt-4 pt-4 border-t border-blue-200 text-[10px] text-blue-600 uppercase tracking-widest font-bold">
                Disclaimer: Not medical advice. Consult a doctor for diagnosis.
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
