import React from "react";
import { Search, Info, ShieldCheck, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import { DISEASES } from "../constants";
import * as Icons from "lucide-react";

export default function DiseaseInfoModule() {
  const [searchTerm, setSearchTerm] = React.useState("");

  const filteredDiseases = DISEASES.filter((d) =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search diseases (e.g., Flu, Diabetes)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredDiseases.map((disease) => {
          const IconComponent = (Icons as any)[disease.icon] || Icons.Activity;
          return (
            <motion.div
              key={disease.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-6 rounded-2xl border border-blue-50 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{disease.name}</h3>
                  <p className="text-sm text-slate-500 mb-4">{disease.description}</p>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-amber-600 mb-2">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Common Symptoms</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {disease.symptoms.map((s) => (
                          <span key={s} className="px-2 py-1 bg-amber-50 text-amber-700 text-[10px] font-medium rounded-md border border-amber-100">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 text-emerald-600 mb-2">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Prevention</span>
                      </div>
                      <ul className="text-xs text-slate-600 space-y-1">
                        {disease.prevention.map((p) => (
                          <li key={p} className="flex items-center gap-2">
                            <div className="w-1 h-1 bg-emerald-400 rounded-full" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      {filteredDiseases.length === 0 && (
        <div className="text-center py-12">
          <p className="text-slate-400 italic">No diseases found matching your search.</p>
        </div>
      )}
    </div>
  );
}
