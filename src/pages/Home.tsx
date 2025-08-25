import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Brain, 
  Lock, 
  Eye, 
  Atom,
  ChevronDown,
  Play,
  Star,
  CheckCircle
} from 'lucide-react';
import { QuantumParticles } from '../components/QuantumParticles';
import { FeatureCard } from '../components/FeatureCard';
import { ProcessStep } from '../components/ProcessStep';

export const Home: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const features = [
    {
      icon: Shield,
      title: "Quantum Security",
      description: "Information-theoretic security guaranteed by quantum mechanics principles",
      color: "from-cyan-400 to-blue-500"
    },
    {
      icon: Brain,
      title: "ML-Enhanced Detection",
      description: "Advanced machine learning algorithms for eavesdropping detection and optimization",
      color: "from-purple-400 to-violet-500"
    },
    {
      icon: Zap,
      title: "Real-time Simulation",
      description: "Interactive quantum key distribution protocols with live visualization",
      color: "from-orange-400 to-red-500"
    },
    {
      icon: Eye,
      title: "Attack Modeling",
      description: "Comprehensive security analysis with various attack scenarios",
      color: "from-green-400 to-emerald-500"
    }
  ];

  const processSteps = [
    {
      title: "Qubit Preparation",
      description: "Alice prepares quantum states using random bits and bases",
      icon: Atom,
      color: "cyan"
    },
    {
      title: "Quantum Transmission",
      description: "Qubits travel through quantum channel with potential eavesdropping",
      icon: Zap,
      color: "purple"
    },
    {
      title: "Measurement & Sifting",
      description: "Bob measures qubits and both parties compare bases",
      icon: Eye,
      color: "orange"
    },
    {
      title: "Error Correction",
      description: "Detect and correct errors using classical communication",
      icon: Shield,
      color: "green"
    },
    {
      title: "Privacy Amplification",
      description: "Generate final secure key using hash functions",
      icon: Lock,
      color: "blue"
    }
  ];

  return (
    <div ref={containerRef} className="relative">
      <QuantumParticles />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ y, opacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-orange-500/10" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8"
          >
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full px-6 py-3 border border-cyan-500/30 mb-8">
              <Star className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium text-cyan-400">Next-Generation Quantum Security</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="quantum-heading">Quantum Key Distribution</span>
              <br />
              <span className="text-white">with ML Enhancement</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-slate-300 max-w-4xl mx-auto mb-12 leading-relaxed">
              Experience the future of secure communication with our advanced QKD simulator. 
              Combining quantum mechanics with machine learning for unbreakable encryption.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16"
          >
            <Link to="/simulator">
              <button className="quantum-button text-lg px-8 py-4 flex items-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Start Simulation</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
            
            <Link to="/theory">
              <button className="quantum-button-secondary text-lg px-8 py-4 flex items-center space-x-2">
                <span>Learn Theory</span>
                <ChevronDown className="w-5 h-5" />
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="relative"
          >
            <div className="quantum-glass-strong p-8 rounded-3xl max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div>
                  <div className="text-3xl font-bold text-cyan-400 mb-2">99.9%</div>
                  <div className="text-slate-300">Security Level</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400 mb-2">5+</div>
                  <div className="text-slate-300">QKD Protocols</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-400 mb-2">Real-time</div>
                  <div className="text-slate-300">ML Detection</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center space-y-2 text-slate-400">
            <span className="text-sm">Scroll to explore</span>
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="quantum-heading">Revolutionary Features</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Our QKD simulator combines cutting-edge quantum physics with advanced machine learning 
              to deliver unprecedented security and performance insights.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Flow Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="quantum-heading">QKD Process Flow</span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Experience the complete quantum key distribution process from qubit preparation 
              to final secure key generation with real-time visualization.
            </p>
          </motion.div>

          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <ProcessStep {...step} index={index} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link to="/simulator">
              <button className="quantum-button text-lg px-8 py-4 flex items-center space-x-2 mx-auto">
                <span>Experience Interactive Simulation</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Why QKD Section */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl lg:text-5xl font-bold mb-8">
                <span className="quantum-heading">Why Quantum Security?</span>
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Information-Theoretic Security</h3>
                    <p className="text-slate-300">Unlike classical cryptography, QKD provides security guaranteed by the laws of physics, not computational complexity.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-violet-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Eavesdropping Detection</h3>
                    <p className="text-slate-300">Any attempt to intercept quantum keys is immediately detected due to the quantum no-cloning theorem.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Future-Proof Protection</h3>
                    <p className="text-slate-300">Quantum cryptography remains secure even against future quantum computers that could break classical encryption.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="quantum-glass-strong p-8 rounded-3xl">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4">Classical vs Quantum Security</h3>
                </div>
                
                <div className="space-y-6">
                  <div className="flex justify-between items-center p-4 bg-red-500/10 rounded-xl border border-red-500/20">
                    <span className="text-white font-medium">Classical RSA-2048</span>
                    <span className="text-red-400 text-sm">Vulnerable to quantum attacks</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
                    <span className="text-white font-medium">Post-Quantum Crypto</span>
                    <span className="text-yellow-400 text-sm">Computational assumptions</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-green-500/10 rounded-xl border border-green-500/20">
                    <span className="text-white font-medium">Quantum Key Distribution</span>
                    <span className="text-green-400 text-sm">Physics-based security</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="quantum-glass-strong p-12 rounded-3xl"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              <span className="quantum-heading">Ready to Explore?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Dive into the fascinating world of quantum cryptography and experience 
              the future of secure communication firsthand.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/simulator">
                <button className="quantum-button text-lg px-8 py-4 flex items-center space-x-2">
                  <Play className="w-5 h-5" />
                  <span>Start Simulation</span>
                </button>
              </Link>
              
              <Link to="/protocols">
                <button className="quantum-button-secondary text-lg px-8 py-4">
                  Explore Protocols
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};