import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Heart, 
  Shield, 
  Zap, 
  Users, 
  ArrowRight, 
  MessageSquare, 
  Activity, 
  Search,
  CheckCircle2
} from "lucide-react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatInterface from "./components/ChatInterface";
import DiseaseInfoModule from "./components/DiseaseInfoModule";
import SymptomChecker from "./components/SymptomChecker";

export default function App() {
  const [currentPage, setCurrentPage] = useState<"landing" | "chat" | "diseases" | "symptoms">("landing");

  const renderPage = () => {
    switch (currentPage) {
      case "chat":
        return (
          <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">AI Health Assistant</h2>
              <p className="text-slate-600">Get instant answers to your health-related questions.</p>
            </div>
            <ChatInterface />
          </div>
        );
      case "diseases":
        return (
          <div className="max-w-5xl mx-auto py-12 px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Disease Information</h2>
              <p className="text-slate-600">Comprehensive guide to common diseases and prevention.</p>
            </div>
            <DiseaseInfoModule />
          </div>
        );
      case "symptoms":
        return (
          <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Symptom Checker</h2>
              <p className="text-slate-600">Analyze your symptoms with AI-driven insights.</p>
            </div>
            <SymptomChecker />
          </div>
        );
      default:
        return <LandingPage onStartChat={() => setCurrentPage("chat")} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      <main className="pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function LandingPage({ onStartChat }: { onStartChat: () => void }) {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
                <Zap className="w-3 h-3" />
                AI-Powered Healthcare
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Your Intelligent <span className="text-blue-600">Public Health</span> Companion
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-lg">
                Access instant disease awareness, preventive guidance, and symptom analysis driven by advanced artificial intelligence.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onStartChat}
                  className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2"
                >
                  Start AI Chat <ArrowRight className="w-5 h-5" />
                </button>
                <button className="bg-white text-slate-700 px-8 py-4 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 transition-all">
                  Learn More
                </button>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Free to use
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  AI-Powered
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  24/7 Support
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="relative"
            >
              <div className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl border border-blue-50">
                <img 
                  src="https://picsum.photos/seed/medical/800/600" 
                  alt="Medical Professional" 
                  className="rounded-2xl w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-100 rounded-full -z-10 blur-2xl" />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-blue-50 rounded-full -z-10 blur-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Core Features</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Our platform combines cutting-edge AI with public health expertise to provide reliable health information.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: MessageSquare,
              title: "AI Chatbot",
              desc: "Instant conversational interface for all your health-related queries and preventive guidance.",
              color: "bg-blue-50 text-blue-600"
            },
            {
              icon: Search,
              title: "Disease Database",
              desc: "Comprehensive information about common diseases, their symptoms, and effective prevention strategies.",
              color: "bg-emerald-50 text-emerald-600"
            },
            {
              icon: Activity,
              title: "Symptom Checker",
              desc: "Describe your symptoms and get AI-driven insights into potential conditions and next steps.",
              color: "bg-amber-50 text-amber-600"
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
            >
              <div className={`${feature.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-6`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: "Active Users", value: "10K+" },
              { label: "Diseases Covered", value: "500+" },
              { label: "AI Accuracy", value: "98%" },
              { label: "Response Time", value: "< 2s" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-blue-100 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-12 border border-blue-50 shadow-xl overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">About the Project</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  This application is a <strong>College Mini Project</strong> developed under the <strong>Artificial Intelligence & Machine Learning</strong> department.
                </p>
                <p>
                  Our goal is to bridge the gap between complex medical information and public awareness using the power of Large Language Models (LLMs).
                </p>
                <div className="flex items-center gap-4 mt-8">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <img 
                        key={i}
                        src={`https://i.pravatar.cc/100?img=${i+10}`} 
                        className="w-10 h-10 rounded-full border-2 border-white"
                        alt="User"
                      />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-slate-500">Trusted by students & researchers</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-blue-600" />
                Safety & Reliability
              </h4>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5" />
                  Powered by Google Gemini AI for accurate health awareness.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5" />
                  Strict safety protocols to avoid medical prescriptions.
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5" />
                  Always includes medical disclaimers for user safety.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to check your health?</h2>
        <p className="text-slate-600 mb-10">
          Join thousands of users who use HealthAI for daily health awareness and preventive guidance.
        </p>
        <button 
          onClick={onStartChat}
          className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-2xl shadow-blue-200"
        >
          Start Your AI Consultation
        </button>
      </section>
    </div>
  );
}
