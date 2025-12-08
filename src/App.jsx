import React, { useState, useEffect, useRef } from 'react';
import {
  Code,
  Zap,
  Trophy,
  Users,
  Terminal as TerminalIcon,
  ArrowRight,
  GitBranch,
  Cpu,
  Database,
  Globe,
  Shield,
  Boxes,
  Activity,
  Server,
  Lock,
  Workflow
} from 'lucide-react';
import backg from './backg.png';

export default function HackathonLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [terminalText, setTerminalText] = useState('');
  const [activeTab, setActiveTab] = useState(0);
  const [metrics, setMetrics] = useState([
    { value: 0, target: 5000, label: 'Developers' },
    { value: 0, target: 48, label: 'Hours' },
    { value: 0, target: 50, label: 'Prize ($K)' },
    { value: 0, target: 800, label: 'Projects' }
  ]);
  const canvasRef = useRef(null);

  const codeSnippets = [
    { text: '> npm install @hackforge/innovation', color: '#22c55e' },
    { text: '> git commit -m "Building the future"', color: '#3b82f6' },
    { text: '> docker run --name hackathon success', color: '#a855f7' },
    { text: '> python train_model.py --winners=you', color: '#f59e0b' }
  ];

  useEffect(() => {
    let rafId;
    let typeInterval;
    let counterInterval;
    let charIndex = 0;
    let currentSnippet = 0;

    const handleScroll = () => setScrollY(window.scrollY || window.pageYOffset);
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouse);

    // Canvas setup + animation
    const canvas = canvasRef.current;
    let ctx;
    let particles = [];

    const setupCanvas = () => {
      if (!canvas) return;
      ctx = canvas.getContext('2d');
      const DPR = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * DPR;
      canvas.height = window.innerHeight * DPR;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(DPR, DPR);

      particles = [];
      const count = Math.max(30, Math.floor(window.innerWidth / 40));
      for (let i = 0; i < 50; i++) {
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6,
          size: Math.random() * 2 + 0.5
        });
      }
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // draw particles (operating in CSS px since ctx scaled)
      ctx.fillStyle = 'rgba(59, 130, 246, 0.5)';

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = window.innerWidth;
        if (p.x > window.innerWidth) p.x = 0;
        if (p.y < 0) p.y = window.innerHeight;
        if (p.y > window.innerHeight) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // connect particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 * (1 - dist / 150)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    setupCanvas();
    animate();

    const handleResize = () => {
      setupCanvas();
    };
    window.addEventListener('resize', handleResize);

    // Terminal typing animation (better controlled)
    typeInterval = setInterval(() => {
      const snippet = codeSnippets[currentSnippet].text;
      if (charIndex < snippet.length) {
        charIndex++;
        setTerminalText(snippet.substring(0, charIndex));
      } else {
        // wait 1.2s then go to next snippet
        setTimeout(() => {
          charIndex = 0;
          currentSnippet = (currentSnippet + 1) % codeSnippets.length;
          setTerminalText('');
        }, 1200);
      }
    }, 60);

    // Counter animation
    counterInterval = setInterval(() => {
      setMetrics(prev =>
        prev.map(m => {
          if (m.value >= m.target) return { ...m, value: m.target };
          const increment = Math.max(1, Math.ceil(m.target / 60));
          return { ...m, value: Math.min(m.value + increment, m.target) };
        })
      );
    }, 40);

    // cleanup on unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouse);
      window.removeEventListener('resize', handleResize);
      clearInterval(typeInterval);
      clearInterval(counterInterval);
      cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const techStack = [
    { icon: Code, name: 'APIs & SDKs', detail: '50+ Integrations', color: 'from-blue-500 to-cyan-500' },
    { icon: Database, name: 'Cloud Infra', detail: '$10K Credits', color: 'from-purple-500 to-indigo-500' },
    { icon: Cpu, name: 'AI/ML Tools', detail: 'GPU Access', color: 'from-emerald-500 to-teal-500' },
    { icon: Shield, name: 'Security', detail: 'SOC2 Compliant', color: 'from-orange-500 to-red-500' }
  ];

  const tracks = [
    {
      name: 'Web3 & Blockchain',
      description: 'Decentralized applications and smart contracts',
      tech: ['Solidity', 'Ethereum', 'IPFS'],
      projects: 156,
      prize: '$15K',
      icon: Globe
    },
    {
      name: 'AI/ML Engineering',
      description: 'Machine learning models and intelligent systems',
      tech: ['TensorFlow', 'PyTorch', 'OpenAI'],
      projects: 203,
      prize: '$20K',
      icon: Cpu
    },
    {
      name: 'Cloud & DevOps',
      description: 'Scalable infrastructure and automation',
      tech: ['AWS', 'Kubernetes', 'Terraform'],
      projects: 124,
      prize: '$10K',
      icon: Server
    },
    {
      name: 'Developer Tools',
      description: 'Tools that make developers more productive',
      tech: ['CLI', 'VS Code', 'Git'],
      projects: 187,
      prize: '$5K',
      icon: TerminalIcon
    }
  ];

  const timeline = [
    { time: 'Day 1 - 09:00', event: 'Opening Ceremony', status: 'upcoming' },
    { time: 'Day 1 - 10:00', event: 'Hacking Begins', status: 'upcoming' },
    { time: 'Day 2 - 14:00', event: 'Mid-Point Check-in', status: 'upcoming' },
    { time: 'Day 3 - 09:00', event: 'Final Submissions', status: 'upcoming' }
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 relative overflow-hidden">
      {/* Animated Canvas Background */}
      <canvas ref={canvasRef} className="fixed inset-0 opacity-10 pointer-events-none" />

      {/* Tech Grid Background */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '30px 30px',
            transform: `translate(${scrollY * 0.1}px, ${scrollY * 0.1}px)`
          }}
        />
      </div>

      {/* Gradient Overlays */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-blue-50 via-transparent to-transparent opacity-60 pointer-events-none blur-3xl" />
      <div className="fixed bottom-0 left-0 w-[800px] h-[800px] bg-gradient-to-tr from-indigo-50 via-transparent to-transparent opacity-60 pointer-events-none blur-3xl" />

      {/* Cursor Trail */}
      <div
        className="fixed w-64 h-64 rounded-full pointer-events-none blur-3xl opacity-20 bg-gradient-to-r from-blue-400 to-indigo-400 transition-all duration-700"
        style={{
          left: mousePos.x - 128,
          top: mousePos.y - 128
        }}
      />

      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center group">
                <TerminalIcon className="w-6 h-6 text-white relative z-10" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-lg blur opacity-0 group-hover:opacity-75 transition-opacity" />
              </div>
              <div>
                <div className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <span>CodeCatalyst</span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded font-mono">LIVE</span>
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-1">
              {['About', 'Tracks', 'Prizes', 'FAQ'].map((item, i) => (
                <a
                  key={i}
                  href={`#${item.toLowerCase()}`}
                  className="relative px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            <button className="relative px-6 py-2.5 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-all border border-gray-900 overflow-hidden group">
              <span className="relative z-10 flex items-center space-x-2">
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative container mx-auto px-6 pt-10 pb-12"
        style={{
          backgroundImage: `url(${backg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <div className="space-y-8 relative z-10">
              <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-full backdrop-blur-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-gray-700 font-medium">Zidio Global Hackathon</span>
                <span className="text-sm text-gray-400">•</span>
                <span className="text-sm text-gray-600 font-mono">Feb 10-12, 2026</span>
              </div>

              <div className="space-y-6">
                <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
                  Code.
                  <br />
                  <span className="relative inline-block">
                    <span className="text-blue-600">Innovate.</span>
                    <div className="absolute -inset-2 bg-blue-100 -z-10 blur-xl opacity-50" />
                  </span>
                  <br />
                  Deploy.
                </h1>
                <div className="flex items-center space-x-3">
                  <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full" />
                  <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse" />
                  <div className="w-10 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full" />
                </div>
              </div>

              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Join the premier hackathon for developers who push boundaries.
                48 hours to build production-ready solutions with cutting-edge tech.
              </p>

              {/* Metrics Display */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {metrics.map((metric, i) => (
                  <div key={i} className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all group">
                    <div className="text-2xl font-bold text-gray-900 font-mono">
                      {metric.target >= 1000 ? `${metric.value.toLocaleString()}+` : metric.value}
                    </div>
                    <div className="text-xs text-gray-500 font-medium mt-1">{metric.label}</div>
                    <div className="w-full h-1 bg-gray-200 rounded-full mt-2 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300"
                        style={{ width: `${(metric.value / metric.target) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group px-8 py-4 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl">
                  <span>Register Your Team</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:border-gray-400 hover:shadow-lg transition-all">
                  View Challenge Brief
                </button>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-4">
                {['React', 'Python', 'Node.js', 'Docker', 'AWS', 'TensorFlow', 'K8s'].map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 text-gray-700 rounded-lg text-sm font-mono hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column - Advanced Terminal */}
            <div className="relative -mt-8 lg:-mt-12">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-2xl blur-3xl opacity-20 animate-pulse" />
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
                {/* Terminal Header */}
                <div className="bg-gray-800 px-4 py-3 flex items-center justify-between border-b border-gray-700">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-400 transition-colors cursor-pointer" />
                      <div className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-400 transition-colors cursor-pointer" />
                      <div className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-400 transition-colors cursor-pointer" />
                    </div>
                    <div className="text-gray-400 text-sm font-mono ml-4">codeCatalyst-terminal</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Activity className="w-4 h-4 text-green-500" />
                    <span className="text-xs text-green-500 font-mono">Active</span>
                  </div>
                </div>

                {/* Terminal Tabs */}
                <div className="bg-gray-800 border-b border-gray-700 flex">
                  {['main.js', 'deploy.sh', 'test.py'].map((file, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTab(i)}
                      className={`px-4 py-2 text-sm font-mono border-r border-gray-700 transition-colors ${
                        activeTab === i ? 'bg-gray-900 text-blue-400' : 'text-gray-400 hover:text-gray-300 hover:bg-gray-900'
                      }`}
                    >
                      {file}
                    </button>
                  ))}
                </div>

                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm space-y-4 min-h-[300px]">
                  <div className="flex items-center space-x-2 text-gray-400 text-xs">
                    <Workflow className="w-3 h-3" />
                    <span>Build pipeline initiated</span>
                  </div>

                  <div className="text-green-400">
                    <span className="text-blue-400">developer@codeCatalyst</span>
                    <span className="text-gray-500">:</span>
                    <span className="text-purple-400">~/projects</span>
                    <span className="text-gray-500">$</span>
                  </div>

                  <div className="text-gray-300">
                    {terminalText}
                    <span className="inline-block w-2 h-4 bg-blue-400 ml-1 animate-pulse" />
                  </div>

                  <div className="space-y-1 pt-4 text-xs">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-green-400">✓ Environment: Production Ready</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-green-400">✓ Dependencies: 247 packages installed</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-green-400">✓ Tests: 156 passing (100%)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                      <span className="text-blue-400">→ Building Docker image...</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="pt-4">
                    <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full animate-pulse" style={{ width: '75%' }} />
                    </div>
                    <div className="text-xs text-gray-500 mt-2 font-mono">Deployment: 75% complete</div>
                  </div>
                </div>
              </div>
            </div>
            {/* end right column */}
          </div>
          {/* end grid */}
        </div>
        {/* end max width */}
      </section>

      {/* (Optional) Footer or additional sections could go here */}
    </div>
  );
}
