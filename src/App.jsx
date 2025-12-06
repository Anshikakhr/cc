import React, { useState, useRef, useEffect } from 'react';
import compImg from "./compImg.png";
import bg from "./bg.png";

import { Brain, Settings, Cloud, Trophy, Medal, Award, Twitter, Linkedin, Info } from 'lucide-react';

function PartnerCard({ name, icon }) {
  return (
    <div className="flex-shrink-0 w-44 sm:w-48 md:w-56">
      <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center h-full border border-gray-100">
        <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mb-4 shadow-sm">
          {icon ? icon : <Trophy className="w-6 h-6 text-yellow-400" />}
        </div>
        <div className="text-center">
          <div className="text-sm font-semibold text-gray-900">{name}</div>
        </div>
      </div>
    </div>
  );
}

export function PartnersSection() {
  const partners = [
    { id: 1, name: "JKLU" },
    { id: 2, name: "Manipal University Jaipur" },
    { id: 3, name: "Panipat Institute" },
    { id: 4, name: "SRM University A" },
    { id: 5, name: "Institute X" },
    { id: 6, name: "Partner Y" },
    { id: 7, name: "Partner Z" },
    { id: 8, name: "Partner AA" },
    { id: 9, name: "Partner BB" },
  ];

  // Two refs for two rows
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const [isPausedTop, setIsPausedTop] = useState(false);
  const [isPausedBottom, setIsPausedBottom] = useState(false);

  // speed in pixels per frame; tweak to speed up/down
  const topSpeed = 0.7;
  const bottomSpeed = 0.5;

  useEffect(() => {
    const el = topRef.current;
    if (!el) return;
    let rafId;
    let cancelled = false;

    function step() {
      if (cancelled) return;
      if (!isPausedTop) {
        el.scrollLeft += topSpeed;
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      rafId = requestAnimationFrame(step);
    }
    rafId = requestAnimationFrame(step);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [isPausedTop]);

  useEffect(() => {
    const el = bottomRef.current;
    if (!el) return;
    let rafId;
    let cancelled = false;

    function step() {
      if (cancelled) return;
      if (!isPausedBottom) {
        // scroll leftwards (decrease)
        el.scrollLeft -= bottomSpeed;
        // when we go before 0, jump to middle (since duplicated)
        if (el.scrollLeft <= 0) {
          el.scrollLeft = el.scrollWidth / 2;
        }
      }
      rafId = requestAnimationFrame(step);
    }
    rafId = requestAnimationFrame(step);
    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
    };
  }, [isPausedBottom]);

  return (
    <section id="partners" className="bg-white text-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* heading */}
        <div className="text-center mb-8">
          <h2 className="text-5xl font-extrabold">Our Partners</h2>
          <p className="mt-2 text-gray-600 max-w-2xl mx-auto">
            Building a Future of Excellence Together with Our Partners!
          </p>
        </div>

        {/* Two-row carousel */}
        <div className="space-y-6">
          {/* TOP ROW — scrolls right */}
          <div
            className="relative"
            onMouseEnter={() => setIsPausedTop(true)}
            onMouseLeave={() => setIsPausedTop(false)}
          >
            <div
              ref={topRef}
              className="overflow-hidden"
              tabIndex={0}
              aria-label="partners carousel top row"
            >
              <div className="flex gap-6 whitespace-nowrap will-change-transform">
                {partners.map((p) => (
                  <PartnerCard key={`t-a-${p.id}`} name={p.name} />
                ))}
                {partners.map((p) => (
                  <PartnerCard key={`t-b-${p.id}`} name={p.name} />
                ))}
              </div>
            </div>
          </div>

          {/* BOTTOM ROW — scrolls left (opposite direction) */}
          <div
            className="relative"
            onMouseEnter={() => setIsPausedBottom(true)}
            onMouseLeave={() => setIsPausedBottom(false)}
          >
            <div
              ref={bottomRef}
              className="overflow-hidden"
              tabIndex={0}
              aria-label="partners carousel bottom row"
            >
              <div className="flex gap-6 whitespace-nowrap will-change-transform">
                {partners.map((p) => (
                  <PartnerCard key={`b-a-${p.id}`} name={p.name} />
                ))}
                {partners.map((p) => (
                  <PartnerCard key={`b-b-${p.id}`} name={p.name} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Ready to Collaborate CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-6xl font-extrabold mb-6">Ready to Collaborate?</h3>
          <p className="text-2xl text-gray-700 mt- 8 mb-8">
            <span className="text-yellow-400 font-semibold">Partner with Us</span> for Success!
          </p>
          <button className="inline-block bg-yellow-400 hover:bg-yellow-500 text-white px-8 py-3 rounded-full shadow-lg font-semibold">
            Partner with Us
          </button>
        </div>
      </div>
    </section>
  );
}

export default function HackathonPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    team: '',
    teamName: ''
  });

  const handleSubmit = (e) => {
    e?.preventDefault?.();
    console.log('Form submitted:', formData);
    alert('Registration submitted!');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-[0_4px_20px_rgba(0,0,0,0.08)] backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-1">
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              </div>
              <div className="text-2xl font-bold">C<span className="text-blue-600"></span>C</div>
              <div className="border-l border-gray-300 pl-3">
                <div className="text-base font-bold leading-tight">
                  Code Catalyst <span className="font-normal">2026</span>
                </div>
                <div className="text-xs text-gray-600">Hackathon</div>
              </div>
            </div>
            
            {/* Navigation */}
            <nav className="hidden  md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-gray-900 font-medium">Home</a>
              <a href="#challenges" className="text-gray-700 hover:text-gray-900 font-medium">Challenges</a>
              <a href="#schedule" className="text-gray-700 hover:text-gray-900 font-medium">Schedule</a>
              <a href="#prizes" className="text-gray-700 hover:text-gray-900 font-medium">Prizes</a>
              <a href="#register" className="text-gray-700 hover:text-gray-900 font-medium">Register</a>
              <button className="bg-yellow-400 text-white px-6 py-2 rounded-full hover:bg-yellow-400 font-medium">
                Sign In
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {/* REPLACE your current hero section with this */}
      {/* Hero Section */} <section
  className="relative bg-white py-3 bg-cover bg-center"
  style={{ backgroundImage: `url(${bg})` }}
>
 
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"> 
          {/* Top Badges Row */}
<div className="flex justify-center gap-4 mb-6">

{/* LIVE Badge */}
<div className="flex items-center gap-3 bg-yellow-300/20 border border-yellow-400 rounded-full mt-6 px-5 py-2 shadow-sm text-sm">
  <span className="w-2 h-2 rounded-full bg-green-600 block"></span>
  <span className="font-semibold text-gray-900 text-xs">LIVE</span>
  <span className="text-xs text-gray-500">|</span>
  <span className="text-xs text-gray-700">Feb 10–12, 2026</span>
</div>

{/* Hackathon Badge */}
<div className="flex items-center gap-2 bg-yellow-300 text-gray-900 rounded-full mt-6 px-5 py-2 shadow-md text-sm font-semibold">
  🏆 ZIDIO GLOBAL HACKATHON
</div>

</div>

          <div className="grid md:grid-cols-2 gap-12 items-center"> 
            <div> <h1 className="text-6xl font-bold text-gray-900 mb-4"> Unlock Tomorrow's Solutions </h1> 
            <p className="text-2xl text-gray-600 mb-8"> Join the Innovation Revolution </p> 
            <div className="flex items-center space-x-4"> 
              <button className="bg-yellow-400 text-white px-8 py-3 rounded-full hover:bg-yellow-400 font-medium"> Register Now </button>
               <button className="text-gray-700 hover:text-gray-900 font-medium"> Learn More </button>
                </div> </div> <div className="flex justify-center"> <img src={compImg} alt="Partner" className="w-full max-w-md animate-wave" /> 
                </div> 
                </div> </div> </section>


      {/* Main Black Section - Split Layout (REPLACED to match requested design) */}
      <section id="challenges" className="bg-neutral-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* LEFT: Challenges, Prizes, Mentors */}
            <div>
              {/* Challenges heading */}
              <h3 className="text-sm text-neutral-300 mb-4">Why Join ZIDIO ?</h3>

              {/* Three square cards aligned horizontally */}
              <div className="flex gap-6 mb-10">
                <div className="w-64 h-56 border border-white/90 rounded-xl p-5 flex flex-col justify-between">
                  <div className="flex flex-col items-start">
                    <div className="p-3 rounded-md border border-white/30 mb-3">
                      <Settings className="w-6 h-6" />
                    </div>
                    <h4 className="text-white font-semibold text-lg">10L+ Prize Pool</h4>
                    <p className="text-neutral-300 text-xs mt-2">Substantial rewards and recognition for top innovations.</p>
                  </div>
                 
                </div>

                <div className="w-64 h-56 border border-white/90 rounded-xl p-5 flex flex-col justify-between">
                  <div className="flex flex-col items-start">
                    <div className="p-3 rounded-md border border-white/30 mb-3">
                      <Brain className="w-6 h-6" />
                    </div>
                    <h4 className="text-white font-semibold text-lg">
                    5,000+ Innovators</h4>
                    <p className="text-neutral-300 text-xs mt-2">Network with India's brightest developers.</p>
                  </div>
                  
                </div>

                <div className="w-64 h-56 border border-white/90 rounded-xl p-5 flex flex-col justify-between">
                  <div className="flex flex-col items-start">
                    <div className="p-3 rounded-md border border-white/30 mb-3">
                      <Cloud className="w-6 h-6" />
                    </div>
                    <h4 className="text-white font-semibold text-lg">Career Opportunities</h4>
                    <p className="text-neutral-300 text-xs mt-2">Connect with top companies actively recruiting innovative talent.</p>
                  </div>
                  
                </div>
              </div>

              {/* Mentors heading */}
              <h3 className="text-sm text-neutral-300 mb-4">Rewards</h3>

              {/* Prizes row */}
              <div className="flex gap-4 items-center mb-6">
                <div className="bg-white text-neutral-900 rounded-xl p-4 w-36 text-center">
                  <Trophy className="mx-auto mb-2" />
                  <div className="text-xs font-semibold">Grand Prize</div>
                  <div className="text-[10px] text-neutral-500">Rs.20,100 - Incubation</div>
                </div>

                <div className="bg-white text-neutral-900 rounded-xl p-4 w-36 text-center">
                  <Medal className="mx-auto mb-2" />
                  <div className="text-xs font-semibold">2nd Place</div>
                  <div className="text-[10px] text-neutral-500">Rs10,000 + Incubation</div>
                </div>

                <div className="bg-white text-neutral-900 rounded-xl p-4 w-36 text-center">
                  <Award className="mx-auto mb-2" />
                  <div className="text-xs font-semibold">3rd Place</div>
                  <div className="text-[10px] text-neutral-500">Rs.2,600</div>
                </div>
              </div>

             </div>
            {/* RIGHT: white schedule + form panel */}
            <aside className="flex justify-end">
              <div className="w-full max-w-sm bg-white text-neutral-900 rounded-xl shadow-lg p-6">
                {/* Schedule */}
               

                <div className="space-y-4">
               

                  <div className="mt-3">
                    <div className="h-1 bg-neutral-200 rounded-full relative">
                      <div className="absolute left-1/4 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-neutral-300 rounded-full border-4 border-white" />
                      <div className="absolute left-2/4 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-neutral-300 rounded-full border-4 border-white" />
                    </div>
                  </div>
                </div>

                {/* Join Us Form */}
                <form onSubmit={handleSubmit} className="mt-6">
                  <h4 className="font-semibold text-lg mb-3">Join Us</h4>

                  <label className="text-[11px] text-neutral-500">Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full mt-1 mb-3 px-3 py-2 border border-neutral-200 rounded bg-white text-sm"
                    placeholder="Name"
                  />

                  <label className="text-[11px] text-neutral-500">Email</label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full mt-1 mb-3 px-3 py-2 border border-neutral-200 rounded bg-white text-sm"
                    placeholder="Email"
                  />

                  <label className="text-[11px] text-neutral-500">Team</label>
                  <input
                    name="team"
                    value={formData.team}
                    onChange={handleChange}
                    className="w-full mt-1 mb-3 px-3 py-2 border border-neutral-200 rounded bg-white text-sm"
                    placeholder="Team"
                  />

                  <label className="text-[11px] text-neutral-500">Team Name</label>
                  <input
                    name="teamName"
                    value={formData.teamName}
                    onChange={handleChange}
                    className="w-full mt-1 mb-4 px-3 py-2 border border-neutral-200 rounded bg-white text-sm"
                    placeholder="Team Name"
                  />

                  <button
                    type="submit"
                    className="w-full bg-neutral-900 text-white py-2 rounded-full text-sm"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <PartnersSection/>

      

      {/* Footer */}
      <footer className="bg-[#071017] text-gray-300">
  <div className="border-t-4 border-gradient-to-r from-cyan-400 via-blue-500 to-violet-600" />

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
      {/* Brand & description */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-300 to-yellow-500 flex items-center justify-center text-white font-bold">CC</div>
          <div>
            <div className="text-white font-extrabold">CodeCatalyst <span className="text-sm font-medium">2026</span></div>
            <div className="text-sm text-gray-400">Igniting Innovation • The 48-Hour Tech Sprint</div>
          </div>
        </div>

        <p className="text-sm text-gray-400 mb-6">
          Join developers worldwide for mentoring, hands-on workshops, and life-changing prizes. Follow us for real-time updates.
        </p>

        <div className="flex items-center gap-4">
          <a href="#" aria-label="Twitter (opens in new tab)" className="text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded p-1">
            {/* inline SVG or icon */}
            <svg className="w-5 h-5" /* ... */ />
          </a>
          <a href="#" aria-label="GitHub (opens in new tab)" className="text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded p-1">
            <svg className="w-5 h-5" /* ... */ />
          </a>
          <a href="#" aria-label="LinkedIn (opens in new tab)" className="text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded p-1">
            <svg className="w-5 h-5" /* ... */ />
          </a>
        </div>
      </div>

      {/* Explore Event */}
      <div>
        <h4 className="text-white font-semibold mb-4">EXPLORE EVENT</h4>
        <ul className="space-y-3 text-sm">
          <li><a className="text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded" href="#home">Home</a></li>
          <li><a className="text-gray-400 hover:text-white" href="#schedule">Schedule</a></li>
          <li><a className="text-gray-400 hover:text-white" href="#sponsors">Sponsors</a></li>
          <li><a className="text-gray-400 hover:text-white" href="#prizes">Prizes</a></li>
        </ul>
      </div>

      {/* Resources */}
      <div>
        <h4 className="text-white font-semibold mb-4">RESOURCES</h4>
        <ul className="space-y-3 text-sm">
          <li><a className="text-gray-400 hover:text-white" href="#faq">FAQ &amp; Help</a></li>
          <li><a className="text-gray-400 hover:text-white" href="#code">Code of Conduct</a></li>
          <li><a className="text-gray-400 hover:text-white" href="#privacy">Privacy Policy</a></li>
          <li><a className="text-gray-400 hover:text-white" href="#contact">Contact Team</a></li>
        </ul>
      </div>

      {/* Subscribe CTA */}
      <div>
        <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-cyan-400" /* mail icon */ /> STAY UPDATED
        </h4>
        <p className="text-sm text-gray-400 mb-4">Get exclusive news, dates, and announcements in your inbox.</p>

        <form
          className="flex gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const email = form.email?.value;
            if (!email || !/\S+@\S+\.\S+/.test(email)) {
              // show accessible error — replace with your toast/snackbar
              alert("Please enter a valid email address.");
              return;
            }
            // submit to API
            alert("Subscribed — thank you!");
            form.reset();
          }}
        >
          <input
            name="email"
            type="email"
            aria-label="Email address"
            placeholder="Enter your professional email"
            className="flex-1 px-4 py-3 bg-[#0b1417] border border-gray-800 rounded-md text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            required
          />
          <button
            type="submit"
            className="inline-flex items-center px-5 py-3 rounded-md bg-gradient-to-r from-yellow-300 to-yellow-600 text-white font-semibold shadow-lg hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            aria-label="Subscribe to newsletter"
          >
            Subscribe Now
            <svg className="w-4 h-4 ml-2" /* arrow icon */ />
          </button>
        </form>
      </div>
    </div>

    <hr className="border-gray-800 my-8" />

    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
      <div>© {new Date().getFullYear()} CodeCatalyst. All rights reserved.</div>
      <div>Developed with <span aria-hidden>❤️</span> by the community.</div>
    </div>
  </div>
</footer>

    </div>
  );
}
