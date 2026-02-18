import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ArchitectureComparison from '../components/ArchitectureComparison';
import { Shield, Settings, WifiOff, DollarSign, Eye, FileSearch } from 'lucide-react';

const AboutView: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 pb-20">
      <div className="bg-red-600 py-20 border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-6xl md:text-8xl font-black italic uppercase tracking-tighter text-white drop-shadow-[6px_6px_0px_rgba(0,0,0,1)] mb-6">
            SOVEREIGN <br />
            <span className="text-black" style={{ textShadow: '2px 2px 0 #fff, -2px -2px 0 #fff, 2px -2px 0 #fff, -2px 2px 0 #fff, 2px 0 0 #fff, -2px 0 0 #fff, 0 2px 0 #fff, 0 -2px 0 #fff' }}>INTELLIGENCE</span>
          </h1>
          <p className="text-xl md:text-2xl font-black text-white mb-0 max-w-3xl mx-auto leading-snug uppercase italic">
            The Case for Local AI in a Centralized World
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-16">
        <ArchitectureComparison />
        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_black] p-8 md:p-12 mb-12">
          <SectionHeading title="Why Go Local?" subtitle="Reclaim control over your digital mind" />
          
          <div className="space-y-12">
            
            {/* 1. Data Privacy and Security */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-yellow-400 border-4 border-black flex items-center justify-center rotate-3">
                  <Shield size={32} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">1. Data Privacy & Security</h3>
                <p className="font-bold mb-4">
                  In an era of surveillance capitalism, your data is the currency. Local AI flips the script by keeping sensitive information strictly on your device.
                </p>
                <ul className="list-disc pl-5 space-y-2 font-medium marker:text-red-600">
                  <li><strong>Zero Transmission:</strong> Your prompts, documents, and interactions never leave your hardware. No third-party servers, no cloud logging.</li>
                  <li><strong>Breach Immunity:</strong> By eliminating centralized storage, you drastically reduce the attack surface for potential data breaches.</li>
                  <li><strong>Total Ownership:</strong> You retain absolute sovereignty over your digital footprint. What happens on your machine, stays on your machine.</li>
                </ul>
              </div>
            </div>

            {/* 2. Customization and Control */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-black text-white border-4 border-black flex items-center justify-center -rotate-2">
                  <Settings size={32} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">2. Customization & Control</h3>
                <p className="font-bold mb-4">
                  One size fits nobody. Local AI empowers you to mold the technology to your exact specifications, free from corporate constraints.
                </p>
                <ul className="list-disc pl-5 space-y-2 font-medium marker:text-red-600">
                  <li><strong>Fine-Tuning:</strong> Adapt models to your specific domain, jargon, or creative style without sharing your training data.</li>
                  <li><strong>No Vendor Lock-in:</strong> Swap underlying models, quantizations, and architectures at will. You are not beholden to a single provider's roadmap.</li>
                  <li><strong>Unbounded Innovation:</strong> Experiment freely with bleeding-edge open-source models the moment they are released.</li>
                </ul>
              </div>
            </div>

            {/* 3. Offline Functionality and Performance */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-red-600 text-white border-4 border-black flex items-center justify-center rotate-1">
                  <WifiOff size={32} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">3. Offline Functionality</h3>
                <p className="font-bold mb-4">
                  True reliability means working when the world goes dark. Local AI ensures your intelligence infrastructure is always available.
                </p>
                <ul className="list-disc pl-5 space-y-2 font-medium marker:text-red-600">
                  <li><strong>Always On:</strong> Operate without an internet connection. Perfect for air-gapped security environments, travel, or remote locations.</li>
                  <li><strong>Zero Latency:</strong> Eliminate network lag. Processing happens at the speed of your local bus, not the speed of your ISP.</li>
                  <li><strong>Resilience:</strong> Immune to cloud outages, API downtime, or service deprecations.</li>
                </ul>
              </div>
            </div>

            {/* 4. Cost Implications */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-yellow-400 border-4 border-black flex items-center justify-center -rotate-3">
                  <DollarSign size={32} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">4. Cost Implications</h3>
                <p className="font-bold mb-4">
                  Stop renting your intelligence. Invest in assets that you own and control.
                </p>
                <ul className="list-disc pl-5 space-y-2 font-medium marker:text-red-600">
                  <li><strong>CapEx vs. OpEx:</strong> Shift from unpredictable monthly subscription fees to a one-time hardware investment.</li>
                  <li><strong>Scale for Free:</strong> Run millions of tokens without watching a meter. Your cost per inference approaches zero over time.</li>
                  <li><strong>No Hidden Fees:</strong> Avoid data transfer costs and surge pricing during peak hours.</li>
                </ul>
              </div>
            </div>

            {/* 5. Censorship and Bias */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-black text-white border-4 border-black flex items-center justify-center rotate-2">
                  <Eye size={32} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">5. Censorship & Bias</h3>
                <p className="font-bold mb-4">
                  Centralized models are often lobotomized by corporate safety teams. Local AI restores the raw power of the technology.
                </p>
                <ul className="list-disc pl-5 space-y-2 font-medium marker:text-red-600">
                  <li><strong>Unfiltered Access:</strong> Bypass arbitrary content filters and "safety" rails that hinder legitimate research and creativity.</li>
                  <li><strong>Objective Reality:</strong> Reduce exposure to the implicit biases and worldview imposed by Silicon Valley tech giants.</li>
                  <li><strong>Autonomy:</strong> You decide what is appropriate for your use case, not a remote trust and safety team.</li>
                </ul>
              </div>
            </div>

            {/* 6. Transparency and Auditability */}
            <div className="flex flex-col md:flex-row gap-6">
              <div className="shrink-0">
                <div className="w-16 h-16 bg-red-600 text-white border-4 border-black flex items-center justify-center -rotate-1">
                  <FileSearch size={32} />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">6. Transparency & Auditability</h3>
                <p className="font-bold mb-4">
                  Black boxes are for magic tricks, not critical infrastructure. Local AI offers a clear view into the machine.
                </p>
                <ul className="list-disc pl-5 space-y-2 font-medium marker:text-red-600">
                  <li><strong>Inspectable Code:</strong> Open-source inference engines allow you to verify exactly how your data is being processed.</li>
                  <li><strong>Model Provenance:</strong> Know exactly which dataset and weights are generating your outputs.</li>
                  <li><strong>Predictable Behavior:</strong> No silent updates that change model behavior overnight without your consent.</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutView;
