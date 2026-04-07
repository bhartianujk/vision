import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Shield, Zap, Info, Cpu } from "lucide-react";
import Navbar from "./components/Navbar";
import ImageUpload from "./components/ImageUpload";
import ClassificationResult from "./components/ClassificationResult";
import { ClassificationResult as IClassificationResult, ApiResponse } from "./types";

export default function App() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<IClassificationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleClassify = async () => {
    if (!selectedImage) return;

    setIsLoading(true);
    setResult(null);
    setError(null);

    // Get the FastAPI URL from environment variables
    const apiUrl = (import.meta as any).env.VITE_FASTAPI_URL;

    // If no API URL is provided, we'll simulate a classification for demo purposes
    if (!apiUrl || apiUrl.includes("your-fastapi-app")) {
      console.warn("VITE_FASTAPI_URL not set. Simulating classification...");
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockResults = [
        { label: "Golden Retriever", confidence: 0.982, details: "A friendly and intelligent breed of dog, known for its golden coat." },
        { label: "Mountain Landscape", confidence: 0.945, details: "A scenic view of snow-capped peaks and alpine forests." },
        { label: "Modern Architecture", confidence: 0.879, details: "A minimalist building design with clean lines and glass facades." },
        { label: "Vintage Camera", confidence: 0.912, details: "A classic 35mm film camera with a manual lens." }
      ];
      
      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
      setResult(randomResult);
      setIsLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", selectedImage);

      const response = await fetch(apiUrl, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Classification failed: ${response.statusText}`);
      }

      const data: ApiResponse = await response.json();
      
      setResult({
        label: data.prediction || data.label || "Unknown",
        confidence: data.confidence || 0.0,
        details: data.details || "Classification completed successfully."
      });
    } catch (err) {
      console.error("Error during classification:", err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-black font-sans selection:bg-black selection:text-white">
      <Navbar />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/5 text-xs font-bold uppercase tracking-widest text-gray-600 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Powered by Advanced CNN
            </span>
            <h1 className="text-5xl sm:text-7xl font-black tracking-tight text-gray-900 mb-6 leading-[0.9]">
              INTELLIGENT <br />
              <span className="text-gray-400">IMAGE ANALYSIS.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-gray-500 font-medium leading-relaxed mb-10">
              Deploying state-of-the-art neural networks to classify your visual data with unparalleled precision and speed.
            </p>
          </motion.div>

          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="relative z-10"
          >
            <ImageUpload 
              onImageSelect={setSelectedImage} 
              selectedImage={selectedImage} 
            />

            <div className="mt-10 flex flex-col items-center gap-4">
              <button
                onClick={handleClassify}
                disabled={!selectedImage || isLoading}
                className={`group relative flex items-center gap-3 px-10 py-4 bg-black text-white rounded-full font-bold text-lg transition-all
                  ${(!selectedImage || isLoading) ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-800 hover:scale-105 active:scale-95 shadow-xl shadow-black/10"}
                `}
              >
                {isLoading ? "Processing..." : "Classify Image"}
                {!isLoading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
              </button>
              
              {!(import.meta as any).env.VITE_FASTAPI_URL && (
                <div className="flex items-center gap-2 text-amber-600 bg-amber-50 px-4 py-2 rounded-xl border border-amber-100">
                  <Info className="w-4 h-4" />
                  <span className="text-xs font-semibold">Demo Mode: Simulation active</span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl max-w-2xl mx-auto font-medium"
            >
              {error}
            </motion.div>
          )}

          {/* Result Section */}
          <ClassificationResult result={result} isLoading={isLoading} />
        </div>

        {/* Features Grid */}
        <div id="features" className="max-w-7xl mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6 text-black" />
            </div>
            <h4 className="text-xl font-bold mb-3">Real-time Inference</h4>
            <p className="text-gray-500 leading-relaxed">
              Optimized model weights ensure sub-second response times for every classification request.
            </p>
          </div>
          <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6 text-black" />
            </div>
            <h4 className="text-xl font-bold mb-3">Secure Processing</h4>
            <p className="text-gray-500 leading-relaxed">
              Your data is processed securely through encrypted endpoints and never stored without permission.
            </p>
          </div>
          <div className="p-8 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
              <Cpu className="w-6 h-6 text-black" />
            </div>
            <h4 className="text-xl font-bold mb-3">CNN Architecture</h4>
            <p className="text-gray-500 leading-relaxed">
              Leveraging deep convolutional layers to extract complex features and patterns from any image.
            </p>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-100 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-medium text-gray-400 uppercase tracking-widest">
            © 2026 VisionAI • Built for the Future of Vision
          </p>
        </div>
      </footer>
    </div>
  );
}
