import React from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Award, 
  BookOpen, 
  Code,
  Brain,
  Atom,
  Users,
  Star
} from 'lucide-react';

const teamMembers = [
  {
    name: 'Dr. Alice Quantum',
    role: 'Lead Quantum Researcher',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'PhD in Quantum Physics from MIT. Pioneer in quantum cryptography with 50+ publications.',
    expertise: ['Quantum Mechanics', 'Cryptography', 'Protocol Design'],
    achievements: ['IEEE Fellow', 'Quantum Pioneer Award', '15 Years Experience'],
    social: {
      github: '#',
      linkedin: '#',
      email: 'alice@qkdsim.com'
    }
  },
  {
    name: 'Bob Chen',
    role: 'ML & Security Engineer',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Machine Learning expert specializing in quantum-classical hybrid systems and security.',
    expertise: ['Machine Learning', 'Security Analysis', 'Algorithm Design'],
    achievements: ['Google AI Resident', 'Top 1% Kaggle', '20+ ML Patents'],
    social: {
      github: '#',
      linkedin: '#',
      email: 'bob@qkdsim.com'
    }
  },
  {
    name: 'Charlie Rodriguez',
    role: 'Full-Stack Developer',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Expert in modern web technologies and quantum simulation interfaces.',
    expertise: ['React/TypeScript', 'WebGL', 'Quantum Visualization'],
    achievements: ['Open Source Contributor', 'Tech Lead at Meta', '10+ Years Dev'],
    social: {
      github: '#',
      linkedin: '#',
      email: 'charlie@qkdsim.com'
    }
  },
  {
    name: 'Dr. Eve Nakamura',
    role: 'Quantum Protocol Specialist',
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400',
    bio: 'Postdoc researcher focusing on advanced QKD protocols and security analysis.',
    expertise: ['Protocol Analysis', 'Security Proofs', 'Quantum Networks'],
    achievements: ['Nature Publications', 'Quantum Security Expert', 'PhD from Oxford'],
    social: {
      github: '#',
      linkedin: '#',
      email: 'eve@qkdsim.com'
    }
  }
];

const advisors = [
  {
    name: 'Prof. David Quantum',
    role: 'Academic Advisor',
    affiliation: 'Stanford University',
    expertise: 'Quantum Information Theory'
  },
  {
    name: 'Dr. Sarah Crypto',
    role: 'Industry Advisor',
    affiliation: 'IBM Quantum',
    expertise: 'Commercial QKD Systems'
  }
];

const stats = [
  { label: 'Team Members', value: '4', icon: Users },
  { label: 'Combined Experience', value: '50+', icon: Award },
  { label: 'Research Papers', value: '100+', icon: BookOpen },
  { label: 'GitHub Stars', value: '2.5k', icon: Star }
];

export const Team: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl lg:text-6xl font-bold mb-6">
            <span className="quantum-heading">Our Team</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Meet the brilliant minds behind the QKD Modern Simulation Platform. 
            Our interdisciplinary team combines quantum physics, machine learning, 
            and software engineering expertise.
          </p>
        </motion.div>

        {/* Team Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="quantum-card p-6 text-center"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-sm text-slate-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Core Team */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Core Team</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="quantum-card p-6 text-center group cursor-pointer"
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-cyan-400/30 group-hover:border-cyan-400/60 transition-colors"
                  />
                  <div className="absolute inset-0 w-24 h-24 rounded-full mx-auto bg-gradient-to-br from-cyan-400/20 to-purple-500/20 group-hover:from-cyan-400/30 group-hover:to-purple-500/30 transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-cyan-400 text-sm font-medium mb-4">{member.role}</p>
                <p className="text-slate-300 text-sm mb-6 leading-relaxed">{member.bio}</p>
                
                {/* Expertise Tags */}
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  {member.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-white/10 rounded-full text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                
                {/* Achievements */}
                <div className="space-y-2 mb-6">
                  {member.achievements.map((achievement) => (
                    <div key={achievement} className="flex items-center space-x-2 text-xs text-slate-400">
                      <Award className="w-3 h-3 text-yellow-400" />
                      <span>{achievement}</span>
                    </div>
                  ))}
                </div>
                
                {/* Social Links */}
                <div className="flex justify-center space-x-4">
                  <a
                    href={member.social.github}
                    className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <Github className="w-4 h-4 text-slate-300" />
                  </a>
                  <a
                    href={member.social.linkedin}
                    className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-slate-300" />
                  </a>
                  <a
                    href={`mailto:${member.social.email}`}
                    className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-slate-300" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Advisors */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-12">Advisory Board</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {advisors.map((advisor, index) => (
              <motion.div
                key={advisor.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="quantum-card p-6"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-violet-500 rounded-xl flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{advisor.name}</h3>
                    <p className="text-purple-400 text-sm">{advisor.role}</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                    <span className="text-slate-300">{advisor.affiliation}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Atom className="w-4 h-4 text-green-400" />
                    <span className="text-slate-300">{advisor.expertise}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="quantum-glass-strong p-12 rounded-2xl text-center"
        >
          <h2 className="text-3xl font-bold text-white mb-6">Our Mission</h2>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-8">
            We are dedicated to advancing quantum cryptography through innovative simulation tools, 
            cutting-edge research, and practical applications. Our goal is to make quantum security 
            accessible, understandable, and implementable for researchers, educators, and industry professionals.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Atom className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Innovation</h3>
              <p className="text-slate-300 text-sm">Pushing the boundaries of quantum simulation and visualization</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Education</h3>
              <p className="text-slate-300 text-sm">Making quantum cryptography accessible to everyone</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Code className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Open Source</h3>
              <p className="text-slate-300 text-sm">Contributing to the global quantum research community</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};