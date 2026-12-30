"use client";
import { motion } from "framer-motion";
import { ExternalLink, Github, TrendingUp, Plane, Heart, Search, Bot, Newspaper, Activity } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "DeepTrace",
      subtitle: "AI Image Provenance Detection",
      description:
        "Multi-generator AI image detector supporting Stable Diffusion, Midjourney, DALL·E 3, Flux, and more. Features Grad-CAM visual explainability to highlight decision regions, served via a production-grade async FastAPI + Celery + Docker architecture.",
      icon: <Search size={24} className="text-[#00e5c8]" />,
      tags: ["Python", "PyTorch", "FastAPI", "Celery", "Docker", "Grad-CAM", "Computer Vision"],
      github: "https://github.com/MusaIslamFahad/deeptrace",
      live: "https://deeptrace-image.vercel.app/",
      badge: "Live Demo ↗",
      featured: true,
      glow: "hover:shadow-[0_0_40px_rgba(0,229,200,0.2)]",
      border: "hover:border-[#00e5c8]/50",
      accentColor: "text-[#00e5c8]",
      accentBg: "bg-[#00e5c8]/10",
    },
    {
      title: "LungCANet",
      subtitle: "Explainable Lung Cancer CT Classification",
      description:
        "Multi-scale convolutional attention network trained from scratch to classify lung CT slices as Benign, Malignant or Normal. 98.17% accuracy on a held-out 109-image test set, with Grad-CAM explainability.",
      icon: <Activity size={24} className="text-[#00e5c8]" />,
      tags: ["Python", "PyTorch", "CBAM", "Grad-CAM", "Computer Vision", "Medical Imaging"],
      github: "",
      live: "",
      badge: null,
      featured: false,
      glow: "hover:shadow-[0_0_40px_rgba(0,229,200,0.15)]",
      border: "hover:border-[#00e5c8]/40",
      accentColor: "text-[#00e5c8]",
      accentBg: "bg-[#00e5c8]/10",
    },
    {
      title: "LangGraph Customer Support Agent",
      subtitle: "Stateful Multi-Agent System",
      description:
        "Intelligent stateful agent that classifies queries, analyzes sentiment, routes to specialist sub-agents, and auto-escalates when needed. Built with conditional graph-based routing and fully tested with pytest.",
      icon: <Bot size={24} className="text-[#f5a623]" />,
      tags: ["Python", "LangChain", "LangGraph", "OpenAI", "pytest"],
      github: "https://github.com/MusaIslamFahad/langgraph-customer-support-agent",
      live: "",
      badge: null,
      featured: false,
      glow: "hover:shadow-[0_0_40px_rgba(245,166,35,0.15)]",
      border: "hover:border-[#f5a623]/40",
      accentColor: "text-[#f5a623]",
      accentBg: "bg-[#f5a623]/10",
    },
    {
      title: "NewsSense AI",
      subtitle: "Full-Stack NLP News Understanding",
      description:
        "Classifies headlines into 10 categories, detects sentiment, and extracts named entities in ~2–3 seconds with 3 transformer models running in parallel. Zero-shot classification with BART, animated confidence visualization, and deployed live on Vercel.",
      icon: <Newspaper size={24} className="text-purple-400" />,
      tags: ["Python", "Hugging Face", "BART", "Next.js", "FastAPI", "Vercel", "NLP"],
      github: "https://github.com/MusaIslamFahad/newssense-ai",
      live: "https://newssenseai.vercel.app/",
      badge: "Live Demo ↗",
      featured: false,
      glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]",
      border: "hover:border-purple-500/40",
      accentColor: "text-purple-400",
      accentBg: "bg-purple-500/10",
    },
    {
      title: "WTI Oil Price Forecasting",
      subtitle: "End-to-End Time Series ML Project",
      description:
        "56-year WTI crude oil price analysis with geopolitical feature engineering, structural break detection, and multi-model forecasting using ARIMA, Prophet, and LSTM with walk-forward validation. Interactive Streamlit dashboard with live deployment.",
      icon: <TrendingUp size={24} className="text-emerald-400" />,
      tags: ["Python", "Pandas", "Statsmodels", "Prophet", "TensorFlow/Keras", "ARIMA", "LSTM", "Streamlit", "Plotly"],
      github: "https://github.com/MusaIslamFahad/wti-oil-price-forecasting",
      live: "https://musaislamfahad-oil-dashboard.streamlit.app/",
      badge: "Live Dashboard ↗",
      featured: false,
      glow: "hover:shadow-[0_0_40px_rgba(52,211,153,0.15)]",
      border: "hover:border-emerald-500/40",
      accentColor: "text-emerald-400",
      accentBg: "bg-emerald-500/10",
    },
    {
      title: "AI Travel Guide",
      subtitle: "Desktop AI Travel Assistant",
      description:
        "GPT-4o-mini powered desktop app for exploring cities worldwide with interactive Folium maps and real-time Wikipedia image integration. Features threaded AI responses and full light/dark theme support.",
      icon: <Plane size={24} className="text-blue-400" />,
      tags: ["Python", "OpenAI GPT-4o-mini", "Tkinter", "Folium", "Geopy", "Wikipedia API"],
      github: "https://github.com/MusaIslamFahad/ai-travel-guide",
      live: "",
      badge: null,
      featured: false,
      glow: "hover:shadow-[0_0_40px_rgba(96,165,250,0.15)]",
      border: "hover:border-blue-500/40",
      accentColor: "text-blue-400",
      accentBg: "bg-blue-500/10",
    },
    {
      title: "Sleep Disorder Prediction",
      subtitle: "Explainable ML Classification",
      description:
        "Predicts Insomnia, Sleep Apnea, or None from health & lifestyle data achieving 97.33% test accuracy. Full SHAP explainability, stratified cross-validation, and hyperparameter tuning across multiple classifiers.",
      icon: <Heart size={24} className="text-rose-400" />,
      tags: ["Python", "Scikit-learn", "SHAP", "Pandas", "Matplotlib", "Seaborn", "Random Forest", "SVM"],
      github: "https://github.com/MusaIslamFahad/sleep-disorder-prediction",
      live: "",
      badge: null,
      featured: false,
      glow: "hover:shadow-[0_0_40px_rgba(251,113,133,0.15)]",
      border: "hover:border-rose-500/40",
      accentColor: "text-rose-400",
      accentBg: "bg-rose-500/10",
    },
  ];

  return (
    <section id="projects" className="py-24 relative z-10 bg-gradient-to-b from-transparent via-[#050c12]/50 to-transparent">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-right mb-16 flex flex-col items-end"
        >
          <p className="text-xs font-mono text-[#00e5c8]/60 uppercase tracking-[0.4em] mb-3">05 / Projects</p>
          <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ fontFamily: "var(--font-display)" }}>
            FEATURED <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00e5c8] to-[#f5a623]">PROJECTS</span>
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-[#00e5c8] to-[#f5a623] rounded-full" />
        </motion.div>

        {/* Featured project — full width row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className={`glass rounded-2xl p-7 border border-white/8 transition-all duration-500 flex flex-col bg-[#050c12]/40 mb-8 ${projects[0].border} ${projects[0].glow}`}
        >
          <div className="flex justify-between items-start mb-6">
            <div className={`p-3 ${projects[0].accentBg} glass rounded-xl inline-block border border-white/10`}>
              {projects[0].icon}
            </div>
            <div className="flex gap-3 items-center">
              {projects[0].live && (
                <a href={projects[0].live} target="_blank" rel="noopener noreferrer"
                  className={`text-xs font-mono ${projects[0].accentColor} border border-current/30 px-3 py-1.5 rounded-full hover:bg-current/10 transition-colors`}>
                  {projects[0].badge}
                </a>
              )}
              <a href={projects[0].github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
              {projects[0].live && (
                <a href={projects[0].live} target="_blank" rel="noopener noreferrer" className={`${projects[0].accentColor} hover:opacity-70 transition-opacity`}>
                  <ExternalLink size={20} />
                </a>
              )}
            </div>
          </div>
          <div className="mb-4">
            <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>{projects[0].title}</h3>
            <p className={`text-xs font-mono ${projects[0].accentColor}/70 uppercase tracking-widest`}>{projects[0].subtitle}</p>
          </div>
          <p className="text-gray-400 mb-6 leading-relaxed text-sm font-mono">{projects[0].description}</p>
          <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-white/5">
            {projects[0].tags.map((tag, i) => (
              <span key={i} className="text-xs font-mono text-gray-400 bg-white/4 px-2.5 py-1 rounded-md border border-white/8">{tag}</span>
            ))}
          </div>
        </motion.div>

        {/* Remaining projects in 3-col grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(1).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`glass rounded-2xl p-7 border border-white/8 transition-all duration-500 flex flex-col h-full bg-[#050c12]/40 ${project.border} ${project.glow}`}
            >
              <div className="flex justify-between items-start mb-6">
                <div className={`p-3 ${project.accentBg} glass rounded-xl inline-block border border-white/10`}>
                  {project.icon}
                </div>
                <div className="flex gap-3 items-center">
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer"
                      className={`text-xs font-mono ${project.accentColor} border border-current/30 px-3 py-1.5 rounded-full hover:bg-current/10 transition-colors`}>
                      {project.badge}
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                      <Github size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${project.accentColor} hover:opacity-70 transition-opacity`}>
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              <div className="mb-4">
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-display)" }}>{project.title}</h3>
                <p className={`text-xs font-mono ${project.accentColor}/70 uppercase tracking-widest`}>{project.subtitle}</p>
              </div>
              <p className="text-gray-400 mb-6 flex-grow leading-relaxed text-sm font-mono">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-white/5">
                {project.tags.map((tag, i) => (
                  <span key={i} className="text-xs font-mono text-gray-400 bg-white/4 px-2.5 py-1 rounded-md border border-white/8">{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/MusaIslamFahad"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#00e5c8]/30 text-[#00e5c8] rounded-full hover:bg-[#00e5c8]/10 transition-all glass font-mono text-sm uppercase tracking-widest"
          >
            <Github size={18} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
