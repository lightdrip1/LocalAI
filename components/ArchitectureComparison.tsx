import React, { useState } from 'react';
import { Database, Server, Smartphone, Lock, Unlock, Globe, Cpu, Shield, Terminal, Cloud, DollarSign, WifiOff, HardDrive, BarChart, Settings, Activity } from 'lucide-react';

const ArchitectureComparison: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'local' | 'cloud' | 'vps'>('local');

  const tabContent = {
    local: {
      advantages: [
        { icon: <Lock size={16} className="text-green-600" />, text: "Security: Absolute data sovereignty. Data never leaves your physical possession." },
        { icon: <WifiOff size={16} className="text-green-600" />, text: "Reliability: Works 100% offline. Immune to internet outages or cloud service downtime." },
        { icon: <Activity size={16} className="text-green-600" />, text: "Performance: Zero network latency. Instant inference limited only by local hardware." },
        { icon: <DollarSign size={16} className="text-green-600" />, text: "Cost: One-time hardware purchase. No recurring subscription fees." },
      ],
      disadvantages: [
        { icon: <HardDrive size={16} className="text-red-600" />, text: "Hardware Limits: Model size and speed constrained by local RAM/VRAM." },
        { icon: <Globe size={16} className="text-red-600" />, text: "Accessibility: No remote access by default (requires complex setup)." },
        { icon: <Settings size={16} className="text-red-600" />, text: "Maintenance: You are responsible for all updates, backups, and hardware repairs." },
      ]
    },
    cloud: {
      advantages: [
        { icon: <BarChart size={16} className="text-green-600" />, text: "Scalability: Infinite computing power on demand. Run the largest models instantly." },
        { icon: <Globe size={16} className="text-green-600" />, text: "Accessibility: Access your AI from any device, anywhere in the world." },
        { icon: <Settings size={16} className="text-green-600" />, text: "Convenience: Zero maintenance. No hardware to manage or update." },
      ],
      disadvantages: [
        { icon: <Unlock size={16} className="text-red-600" />, text: "Privacy: Data is exposed to third-party providers. Potential for mining/training." },
        { icon: <DollarSign size={16} className="text-red-600" />, text: "Cost: Recurring subscription fees or pay-per-token usage can get expensive." },
        { icon: <WifiOff size={16} className="text-red-600" />, text: "Reliability: Dependent on internet connection and provider uptime." },
        { icon: <Lock size={16} className="text-red-600" />, text: "Lock-in: Proprietary ecosystems make it hard to switch providers." },
      ]
    },
    vps: {
      advantages: [
        { icon: <Shield size={16} className="text-green-600" />, text: "Security: Complete isolation. Encrypted transit/storage. You hold the keys." },
        { icon: <Cpu size={16} className="text-green-600" />, text: "Performance: Dedicated resources ensure consistent performance for agents." },
        { icon: <Server size={16} className="text-green-600" />, text: "Scalability: Easily vertical scale (upgrade RAM/CPU) as needs grow." },
        { icon: <Terminal size={16} className="text-green-600" />, text: "Control: Full root access for custom firewalls, software, and configuration." },
        { icon: <Activity size={16} className="text-green-600" />, text: "Reliability: Enterprise-grade datacenter uptime (power/network redundancy)." },
      ],
      disadvantages: [
        { icon: <DollarSign size={16} className="text-red-600" />, text: "Cost: Monthly hosting fees (though often cheaper than SaaS APIs)." },
        { icon: <Terminal size={16} className="text-red-600" />, text: "Complexity: Requires Linux admin knowledge to secure and maintain." },
        { icon: <Cpu size={16} className="text-red-600" />, text: "Resources: Responsible for monitoring and optimizing your own usage." },
        { icon: <Cloud size={16} className="text-red-600" />, text: "Privacy: Data physically resides on 3rd party infrastructure (encrypted)." },
      ]
    }
  };

  return (
    <div className="w-full bg-slate-100 border-4 border-black p-4 md:p-8 mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-16">
        
        {/* Local Sovereign Architecture */}
        <div className="relative flex flex-col">
          <div className="mb-4 flex items-center justify-between border-b-4 border-black pb-2">
             <h3 className="text-2xl font-black italic uppercase tracking-tighter text-black">
               Local <span className="text-red-600">Sovereign</span>
             </h3>
             <div className="bg-green-600 text-white text-[10px] font-black uppercase px-2 py-1 border-2 border-black flex items-center gap-1">
               <Lock size={12} /> Secure
             </div>
          </div>

          {/* Local Visual Container */}
          <div className="relative bg-white border-4 border-black h-80 shadow-[8px_8px_0px_black] p-6 overflow-hidden group">
            
            {/* The "Device" Boundary */}
            <div className="absolute inset-4 border-2 border-dashed border-slate-300 rounded-lg pointer-events-none z-0"></div>
            <div className="absolute top-6 left-6 text-xs font-black uppercase text-slate-400 z-0">Your Hardware Boundary</div>

            {/* Components Wrapper - Fixed Width for Predictable SVG Alignment */}
            <div className="relative w-full max-w-[500px] mx-auto h-full">
               <div className="relative z-10 flex justify-between items-end h-full w-full">
                  <div className="flex flex-col items-center gap-2 w-16 shrink-0">
                     <div className="w-16 h-16 bg-yellow-400 border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_black]">
                        <Smartphone size={32} />
                     </div>
                     <span className="font-bold text-xs uppercase">User</span>
                  </div>

                  {/* Local Inference Engine */}
                  <div className="flex flex-col items-center gap-2 w-24 shrink-0">
                     <div className="w-24 h-24 bg-red-600 border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_black] relative">
                        <Cpu size={48} className="text-white" />
                        {/* Local Processing Animation */}
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-full h-full animate-ping opacity-20 bg-white absolute"></div>
                        </div>
                     </div>
                     <span className="font-bold text-xs uppercase">Local LLM</span>
                  </div>

                  {/* Local Storage */}
                  <div className="flex flex-col items-center gap-2 w-16 shrink-0">
                     <div className="w-16 h-16 bg-black text-white border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_black]">
                        <Database size={32} />
                     </div>
                     <span className="font-bold text-xs uppercase">Storage</span>
                  </div>
               </div>

               {/* Data Flow Animation - Local Loop */}
               {/* We use SVG for the path animation. viewBox="0 0 500 320" ensures coordinate consistency. */}
               <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 500 320" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
                  <defs>
                    <marker id="arrow-head-local" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto" markerUnits="strokeWidth">
                      <path d="M0,0 L0,6 L9,3 z" fill="#dc2626" />
                    </marker>
                  </defs>
                  {/* Paths connecting User (x=32 center) <-> CPU (x=250 center) <-> Storage (x=468 center) */}
                  {/* User Right Edge: 32+32=64. CPU Left Edge: 250-48=202. */}
                  <path d="M64 200 Q 133 150 202 200" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeDasharray="5,5" />
                  
                  {/* CPU Right Edge: 250+48=298. Storage Left Edge: 468-32=436. */}`
                  {/* Vertical Centers: LLM (~248), Storage (~264) based on bottom alignment */}`
                  <path d="M298 248 Q 367 280 436 264" fill="none" stroke="#e2e8f0" strokeWidth="4" strokeDasharray="5,5" />
                  
                  {/* Animated Data Packets */}
                  <circle r="6" fill="#dc2626" stroke="black" strokeWidth="2">
                    <animateMotion dur="2s" repeatCount="indefinite" path="M64 200 Q 133 150 202 200" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
                  </circle>
                  <circle r="6" fill="#dc2626" stroke="black" strokeWidth="2">
                    <animateMotion dur="2s" repeatCount="indefinite" begin="0.5s" path="M298 248 Q 367 280 436 264" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
                  </circle>
               </svg>
            </div>
            
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white border-2 border-black px-3 py-1 text-[10px] font-black uppercase z-30 shadow-[2px_2px_0px_black]">
              Zero Latency
            </div>
          </div>
          
          <div className="mt-4 text-xs font-bold uppercase text-slate-500 leading-relaxed">
             Data never leaves the device. Processing is instant, private, Secure, and works offline.
          </div>
        </div>

        {/* Corporate Centralized Architecture */}
        <div className="relative flex flex-col">
          <div className="mb-4 flex items-center justify-between border-b-4 border-black pb-2">
             <h3 className="text-2xl font-black italic uppercase tracking-tighter text-black">
               Corporate <span className="text-slate-400">Cloud</span>
             </h3>
             <div className="bg-yellow-400 text-black text-[10px] font-black uppercase px-2 py-1 border-2 border-black flex items-center gap-1">
               <Unlock size={12} /> Exposed
             </div>
          </div>

          {/* Corporate Visual Container */}
          <div className="relative bg-slate-50 border-4 border-black h-80 shadow-[8px_8px_0px_black] p-6 overflow-hidden">
            
            {/* Components Wrapper - Fixed Width for Predictable SVG Alignment */}
            <div className="relative w-full max-w-[500px] mx-auto h-full">
              <div className="relative z-10 flex justify-between items-center h-full w-full">
                {/* User Side */}
                <div className="flex flex-col items-center gap-2 shrink-0">
                   <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_black]">
                      <Smartphone size={32} />
                   </div>
                   <span className="font-bold text-xs uppercase">User</span>
                </div>

                {/* The "Internet" Gap */}
                <div className="flex-grow h-4 border-y-2 border-black border-dashed mx-4 relative bg-slate-200 flex items-center justify-center">
                   <div className="absolute -top-10 text-[10px] font-black uppercase tracking-widest text-slate-400">Public Internet</div>
                   <Globe size={16} className="text-slate-400" />
                </div>

                {/* The Cloud Side */}
                <div className="relative p-4 border-4 border-black bg-white shadow-[4px_4px_0px_black] shrink-0 w-40 h-56 flex flex-col items-center justify-center gap-3">
                   <div className="absolute -top-3 -right-3 bg-black text-white text-[10px] font-bold px-2 py-0.5 transform rotate-3">
                      API GATEWAY
                   </div>
                   <div className="grid grid-cols-2 gap-2 w-full">
                      <div className="bg-slate-100 border-2 border-black p-1 flex justify-center"><Server size={16} /></div>
                      <div className="bg-slate-100 border-2 border-black p-1 flex justify-center"><Server size={16} /></div>
                      <div className="bg-slate-100 border-2 border-black p-1 flex justify-center"><Database size={16} /></div>
                      <div className="bg-slate-100 border-2 border-black p-1 flex justify-center"><Database size={16} /></div>
                   </div>
                   <span className="font-bold text-xs uppercase text-center mt-2">Big Tech Server Farm</span>
                </div>
              </div>

              {/* Data Flow Animation - Cloud Trip */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 500 320" preserveAspectRatio="none" style={{ overflow: 'visible' }}>
                 {/* Path connecting User (Right Edge: 64) <-> Cloud (Left Edge: 340) at Center Y (160) */}
                 <path d="M64 160 L 340 160" fill="none" stroke="transparent" />
                 
                 {/* Round Trip Data Packet (Yellow) - User Data */}
                 <circle r="6" fill="#fbbf24" stroke="black" strokeWidth="2">
                   <animateMotion dur="4s" repeatCount="indefinite" path="M64 160 L 340 160" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
                 </circle>

                 {/* Processed Data (Red) - Spawns at Server Farm and Traverses it */}
                 <circle r="5" fill="#dc2626" stroke="white" strokeWidth="1" opacity="0">
                    {/* Motion: Stay at entrance (340,160) until 2s, then traverse server farm path */}
                    <animateMotion dur="4s" repeatCount="indefinite" 
                        path="M 340 160 L 380 160 L 380 135 L 460 135 L 460 185 L 380 185" 
                        keyPoints="0;0;1" 
                        keyTimes="0;0.5;1" 
                        calcMode="linear" 
                    />
                    {/* Opacity: Hidden until arrival (0.5), then visible, then fades out at end */}
                    <animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;0.49;0.5;0.9;1" dur="4s" repeatCount="indefinite" />
                 </circle>
              </svg>
            </div>

            <div className="absolute top-2/3 left-1/2 transform -translate-x-1/2 bg-yellow-400 border-2 border-black px-3 py-1 text-[10px] font-black uppercase z-30 shadow-[2px_2px_0px_black] animate-pulse">
              Unsecure Data
            </div>

          </div>

          <div className="mt-4 text-xs font-bold uppercase text-slate-500 leading-relaxed">
             Data traverses public networks to remote servers. Subject to data breaches, outages, and surveillance.
          </div>
        </div>

      </div>

      {/* Private VPS Architecture */}
      <div className="relative flex flex-col max-w-4xl mx-auto">
          <div className="mb-4 flex items-center justify-between border-b-4 border-black pb-2">
             <h3 className="text-2xl font-black italic uppercase tracking-tighter text-black">
               Private <span className="text-blue-600">VPS</span> + OpenClaw
             </h3>
             <div className="bg-blue-600 text-white text-[10px] font-black uppercase px-2 py-1 border-2 border-black flex items-center gap-1">
               <Shield size={12} /> User Controlled
             </div>
          </div>

          {/* VPS Visual Container */}
          <div className="relative bg-white border-4 border-black md:h-80 shadow-[8px_8px_0px_black] p-6 overflow-hidden">
            
            {/* Components Wrapper */}
            <div className="relative w-full max-w-[600px] mx-auto h-full">
               <div className="relative z-10 flex flex-col md:flex-row justify-between items-center h-full w-full gap-8 md:gap-4">
                  {/* User Side */}
                  <div className="flex flex-col items-center gap-2">
                     <div className="w-16 h-16 bg-white border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_black]">
                        <Smartphone size={32} />
                     </div>
                     <span className="font-bold text-xs uppercase">User</span>
                  </div>

                  {/* Encrypted Tunnel */}
                  <div className="flex-grow-0 md:flex-grow h-auto md:h-12 w-full md:w-auto my-4 md:my-0 mx-0 md:mx-4 relative flex items-center justify-center">
                     <div className="absolute inset-x-0 md:inset-x-0 md:h-4 h-full w-4 md:w-auto top-0 md:top-auto left-1/2 md:left-0 -translate-x-1/2 md:translate-x-0 bg-slate-100 border-y-2 md:border-y-2 md:border-x-0 border-x-2 border-black border-dashed z-0"></div>
                     <div className="z-10 bg-white border-2 border-black px-2 py-1 flex items-center gap-1">
                        <Lock size={12} className="text-blue-600" />
                        <span className="text-[10px] font-black uppercase">SSH / VPN Tunnel</span>
                     </div>
                  </div>

                  {/* VPS Side */}
                  <div className="relative p-4 border-4 border-black bg-slate-50 shadow-[4px_4px_0px_black] w-full md:w-48 h-auto md:h-56 flex flex-col items-center justify-center gap-3">
                     <div className="absolute -top-3 -right-3 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 transform rotate-3">
                        ROOT ACCESS
                     </div>
                     
                     {/* VPS Internals */}
                     <div className="flex flex-col items-center gap-2 w-full">
                        <div className="flex items-center gap-2">
                           <div className="bg-white border-2 border-black p-2 flex justify-center items-center w-12 h-12">
                              <Server size={24} />
                           </div>
                           <div className="h-0.5 w-4 bg-black"></div>
                           <div className="bg-black text-green-400 border-2 border-black p-2 flex justify-center items-center w-12 h-12 relative">
                              <Terminal size={24} />
                              <div className="absolute -bottom-4 w-full text-center text-[8px] font-bold text-black uppercase leading-none">Agent</div>
                           </div>
                        </div>
                        <div className="w-full border-t-2 border-black border-dashed my-2"></div>
                        <div className="flex justify-center w-full">
                           <div className="bg-white border-2 border-black p-1 flex items-center gap-1 px-2">
                              <Database size={12} />
                              <span className="text-[10px] font-bold">Private DB</span>
                           </div>
                        </div>
                     </div>
                     <span className="font-bold text-xs uppercase text-center mt-2">Virtual Private Server</span>
                  </div>
               </div>

               {/* Animation Layer */}
               <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 600 320" preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
                  {/* DESKTOP Path: User (Right Edge: 64) -> VPS (Left Edge: ~408) */}
                  <path d="M64 160 L 408 160" fill="none" stroke="transparent" className="hidden md:block" />
                  
                  {/* MOBILE Path: User (Bottom Edge) -> VPS (Top Edge) */}
                  {/* This requires a completely different coordinate system. Let's approximate.
                      Assuming a taller container on mobile, we'll animate vertically.
                      The viewBox is still 600x320, but we'll use different coordinates.
                      User is at top, VPS at bottom. Let's say User Y is ~80, VPS Y is ~240. X is centered ~300.
                  */}
                  <path d="M300 80 L 300 240" fill="none" stroke="transparent" className="block md:hidden" />

                  {/* User Data (Yellow) -> Travels to VPS */}
                  <g className="hidden md:block">
                    <circle r="6" fill="#fbbf24" stroke="black" strokeWidth="2">
                      <animateMotion dur="3s" repeatCount="indefinite" path="M64 160 L 408 160" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
                    </circle>
                  </g>
                  <g className="block md:hidden">
                    <circle r="6" fill="#fbbf24" stroke="black" strokeWidth="2">
                      <animateMotion dur="3s" repeatCount="indefinite" path="M300 80 L 300 240" keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" />
                    </circle>
                  </g>

                  {/* Processing in VPS (Green Pulse) - Simulating OpenClaw Agent Activity */}
                  {/* Desktop Pulse */}
                  <g className="hidden md:block">
                    <circle cx="480" cy="110" r="4" fill="#4ade80" opacity="0">
                       <animate attributeName="opacity" values="0;1;0" keyTimes="0;0.5;1" dur="1s" begin="1.2s" repeatCount="indefinite" />
                       <animate attributeName="r" values="4;16;4" keyTimes="0;0.5;1" dur="1s" begin="1.2s" repeatCount="indefinite" />
                    </circle>
                  </g>
                   {/* Mobile Pulse - needs new coordinates */}
                  <g className="block md:hidden">
                    <circle cx="300" cy="280" r="4" fill="#4ade80" opacity="0">
                       <animate attributeName="opacity" values="0;1;0" keyTimes="0;0.5;1" dur="1s" begin="1.2s" repeatCount="indefinite" />
                       <animate attributeName="r" values="4;16;4" keyTimes="0;0.5;1" dur="1s" begin="1.2s" repeatCount="indefinite" />
                    </circle>
                  </g>
               </svg>
            </div>
          </div>

          <div className="mt-4 text-xs font-bold uppercase text-slate-500 leading-relaxed">
             Data travels securely to a private instance. You retain full root access and control while leveraging cloud reliability.
          </div>
       </div>

      {/* Tabbed Advantages & Disadvantages Section */}
      <div className="mt-16 border-t-4 border-black pt-8">
        {/* Tabs Navigation */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
           <button 
             onClick={() => setActiveTab('local')}
             className={`px-6 py-3 font-black uppercase text-sm border-4 border-black transition-all ${
               activeTab === 'local' 
                 ? 'bg-red-600 text-white shadow-[4px_4px_0px_black] translate-x-[-2px] translate-y-[-2px]' 
                 : 'bg-white text-black hover:bg-slate-100'
             }`}
           >
             Local Sovereign Cloud
           </button>
           <button 
             onClick={() => setActiveTab('cloud')}
             className={`px-6 py-3 font-black uppercase text-sm border-4 border-black transition-all ${
               activeTab === 'cloud' 
                 ? 'bg-yellow-400 text-black shadow-[4px_4px_0px_black] translate-x-[-2px] translate-y-[-2px]' 
                 : 'bg-white text-black hover:bg-slate-100'
             }`}
           >
             Corporate Cloud
           </button>
           <button 
             onClick={() => setActiveTab('vps')}
             className={`px-6 py-3 font-black uppercase text-sm border-4 border-black transition-all ${
               activeTab === 'vps' 
                 ? 'bg-blue-600 text-white shadow-[4px_4px_0px_black] translate-x-[-2px] translate-y-[-2px]' 
                 : 'bg-white text-black hover:bg-slate-100'
             }`}
           >
             Private VPS + OpenClaw
           </button>
        </div>

        {/* Dynamic Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white border-4 border-black p-6 shadow-[8px_8px_0px_black]">
           {/* Advantages Column */}
           <div>
              <h4 className="text-lg font-black uppercase border-b-4 border-black mb-6 pb-2 flex items-center gap-2">
                <span className="text-green-600">Pros</span> / Advantages
              </h4>
              <ul className="space-y-4">
                 {tabContent[activeTab].advantages.map((item, index) => (
                   <li key={index} className="flex gap-3 items-start p-3 bg-slate-50 border-2 border-black/10 hover:border-black transition-colors">
                      <div className="shrink-0 mt-0.5">{item.icon}</div>
                      <span className="text-sm font-medium leading-snug">{item.text}</span>
                   </li>
                 ))}
              </ul>
           </div>
           
           {/* Disadvantages Column */}
           <div>
              <h4 className="text-lg font-black uppercase border-b-4 border-black mb-6 pb-2 flex items-center gap-2">
                <span className="text-red-600">Cons</span> / Disadvantages
              </h4>
               <ul className="space-y-4">
                 {tabContent[activeTab].disadvantages.map((item, index) => (
                   <li key={index} className="flex gap-3 items-start p-3 bg-slate-50 border-2 border-black/10 hover:border-black transition-colors">
                      <div className="shrink-0 mt-0.5">{item.icon}</div>
                      <span className="text-sm font-medium leading-snug">{item.text}</span>
                   </li>
                 ))}
              </ul>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureComparison;
