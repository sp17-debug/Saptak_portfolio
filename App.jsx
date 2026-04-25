import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [blasts, setBlasts] = useState([]);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [shots, setShots] = useState([]);

  useEffect(() => {
    const move = (e) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  const handleClick = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setBlasts((prev) => [...prev, { x, y, id }]);
    setTimeout(() => setBlasts((prev) => prev.filter((b) => b.id !== id)), 500);
    setShots((prev) => [...prev, { x, y, id }]);
    setTimeout(() => setShots((prev) => prev.filter((s) => s.id !== id)), 300);
  };

  const projectLinks = [
    { name: "Digital Ecommerce Platform", url: "https://github.com/sp17-debug/Digital-Ecommerce-Platform" },
    { name: "Drinking Water Potability Prediction Engine", url: "https://github.com/sp17-debug/Drinking-Water-Potability-Prediction-Engine" },
    { name: "Vehicle Detection Web Application", url: "https://github.com/sp17-debug/Vehicle-Detection-Web-Application" }
  ];

  const skills = ["Java","C++","Python","PHP","JavaScript","SQL","React","TailwindCSS","MySQL","PostgreSQL","Flask","Docker","Machine Learning"];

  return (
    <div onClick={handleClick} className="min-h-screen cursor-none bg-gradient-to-b from-red-700 via-blue-900 to-black text-white font-sans relative overflow-hidden">
      <motion.div className="fixed z-50 pointer-events-none" animate={{ x: cursor.x - 20, y: cursor.y - 20 }} transition={{ type: 'spring', stiffness: 500, damping: 28 }}>
        <div className="relative w-10 h-10">
          <div className="absolute inset-0 rounded-full border-2 border-red-400" />
          <div className="absolute left-1/2 top-0 h-full w-0.5 bg-red-400 -translate-x-1/2" />
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-red-400 -translate-y-1/2" />
          <div className="absolute inset-[35%] rounded-full bg-red-400" />
        </div>
      </motion.div>

      {shots.map((shot) => (
        <motion.div key={shot.id} initial={{ scale: 0.2, opacity: 1 }} animate={{ scale: 2, opacity: 0 }} className="absolute z-40 pointer-events-none" style={{ left: shot.x - 15, top: shot.y - 15, width: 30, height: 30 }}>
          <div className="w-full h-full rounded-full bg-yellow-300 blur-sm" />
        </motion.div>
      ))}

      {blasts.map((blast) => (
        <motion.div key={blast.id} initial={{ scale: 0.2, opacity: 1, rotate: 0 }} animate={{ scale: 2.5, opacity: 0, rotate: 180 }} className="absolute z-30 pointer-events-none" style={{ left: blast.x - 30, top: blast.y - 30, width: 60, height: 60 }}>
          <div className="absolute inset-0 rounded-full bg-orange-400 blur-md" />
          <div className="absolute inset-2 rounded-full bg-yellow-300 blur-sm" />
          <div className="absolute left-1/2 top-0 w-1 h-full bg-red-500 -translate-x-1/2" />
          <div className="absolute top-1/2 left-0 h-1 w-full bg-red-500 -translate-y-1/2" />
        </motion.div>
      ))}

      <div className="relative z-20 max-w-6xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <div className="text-7xl mb-4">🕷️</div>
          <h1 className="text-5xl md:text-7xl font-black">Saptak Mandal</h1>
          <p className="mt-4 text-xl text-blue-200">Computer Science Undergraduate | Friendly Neighborhood Developer</p>
          
        </header>

        <section className="grid md:grid-cols-2 gap-6">
          <Card title="About Me">Computer Science undergraduate (2027) with strong DSA, OOP, scalable systems, AI/ML integrations, and enterprise engineering mindset.</Card>
          <Card title="Experience">Software Engineering & Data Intern at Cognifyz Technologies (Jun 2024 – Aug 2024). Built pipelines, optimized SQL latency by 20%, evaluated LLMs.</Card>
          <Card title="Projects">
            <ul className="space-y-2">
              {projectLinks.map((item) => (
                <li key={item.name}>⚡ <a data-link="true" href={item.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-300">{item.name}</a></li>
              ))}
            </ul>
          </Card>
          <Card title="Skills"><div className="flex flex-wrap gap-2">{skills.map((s) => <span key={s} className="px-2 py-1 bg-white/10 rounded-full text-sm">{s}</span>)}</div></Card>
          <Card title="Education">B.Tech CSE (2023–2027) • KIIT, Bhubaneswar • CGPA: 8.28</Card>
          <Card title="Achievements">Solved 300+ LeetCode problems, competitive coding, hackathons, continuous learner.</Card>
          <Card title="Contact">📍 Bhubaneswar, Odisha<br/>📞 9775923585<br/>✉️ sptk.official@gmail.com<br/><a data-link="true" href="https://www.linkedin.com/in/saptak-mandal-402aba275/" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-300">🔗 LinkedIn Profile</a></Card>
        </section>
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <motion.div whileHover={{ scale: 1.03, y: -4 }} className="bg-white/10 backdrop-blur-md p-6 rounded-3xl shadow-2xl">
      <h2 className="text-2xl font-bold mb-3 text-red-300">{title}</h2>
      <div>{children}</div>
    </motion.div>
  );
}
