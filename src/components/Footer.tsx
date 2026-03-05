import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Heart className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl text-slate-900">HealthAI</span>
            </div>
            <p className="text-slate-500 max-w-sm">
              Empowering communities with AI-driven public health awareness and disease prevention guidance.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li><a href="#" className="hover:text-blue-600">Home</a></li>
              <li><a href="#" className="hover:text-blue-600">AI Chatbot</a></li>
              <li><a href="#" className="hover:text-blue-600">Disease Info</a></li>
              <li><a href="#" className="hover:text-blue-600">Symptom Checker</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 mb-4">Contact</h4>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li>support@healthai.edu</li>
              <li>+1 (555) 000-0000</li>
              <li>College Mini Project - AI & ML</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-slate-200 text-center text-slate-400 text-xs">
          &copy; {new Date().getFullYear()} HealthAI Project. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
