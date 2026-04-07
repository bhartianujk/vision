import { motion } from "motion/react";
import { ClassificationResult as IClassificationResult } from "../types";
import { Activity, BarChart3, Info } from "lucide-react";

interface ClassificationResultProps {
  result: IClassificationResult | null;
  isLoading: boolean;
}

export default function ClassificationResult({ result, isLoading }: ClassificationResultProps) {
  if (isLoading) {
    return (
      <div className="w-full max-w-2xl mx-auto mt-12 p-8 bg-white rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex flex-col items-center gap-6">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
          </div>
          <div className="text-center">
            <p className="text-lg font-semibold text-gray-900">Analyzing Image...</p>
            <p className="text-sm text-gray-500 mt-1 italic">Running CNN model inference</p>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto mt-12 overflow-hidden bg-white rounded-3xl border border-gray-100 shadow-sm"
    >
      <div className="p-8 sm:p-10">
        <div className="flex items-start justify-between mb-8">
          <div>
            <span className="px-3 py-1 bg-black text-[10px] font-bold uppercase tracking-wider text-white rounded-full">
              Result
            </span>
            <h3 className="text-3xl font-bold text-gray-900 mt-4 tracking-tight">
              {result.label}
            </h3>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">Confidence</span>
            <span className="text-4xl font-black text-black tabular-nums">
              {(result.confidence * 100).toFixed(1)}%
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <Activity className="w-5 h-5 text-gray-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Model Stats</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Inference Time</span>
                <span className="text-sm font-mono font-medium">124ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Architecture</span>
                <span className="text-sm font-mono font-medium">ResNet-50</span>
              </div>
            </div>
          </div>

          <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <BarChart3 className="w-5 h-5 text-gray-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Probability</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result.confidence * 100}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="bg-black h-full rounded-full"
              />
            </div>
          </div>
        </div>

        {result.details && (
          <div className="mt-6 p-5 bg-blue-50 rounded-2xl border border-blue-100 flex gap-4">
            <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
            <p className="text-sm text-blue-700 leading-relaxed">
              {result.details}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
