import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BRANCHES } from '../data';
import { MapPin, Phone, Clock, Compass, ExternalLink, ShieldCheck } from 'lucide-react';

export default function BranchLocator() {
  const [activeBranchIdx, setActiveBranchIdx] = useState<number>(0);
  const [mapLoaded, setMapLoaded] = useState<boolean>(false);

  const selectedBranch = BRANCHES[activeBranchIdx];

  return (
    <section id="locations" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background Orlays */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-luxury-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-luxury-red/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-luxury-gold text-xs uppercase tracking-[0.2em] font-bold mb-3">
            <MapPin className="h-4 w-4" /> Royal Outposts
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-luxury-cream">
            Our Fine-Dining <span className="gold-gradient-text">Branches</span>
          </h2>
          <p className="text-luxury-cream/70 font-sans mt-4">
            Visit us at our premium locations across Lagos. Each enclave features our hallmark Nigerian hospitality, modern aesthetics, and sensory gourmet masterworks.
          </p>
        </div>

        {/* Split Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Cards List */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {BRANCHES.map((b, idx) => {
              const isActive = activeBranchIdx === idx;
              return (
                <button
                  key={b.name}
                  onClick={() => {
                    if (activeBranchIdx !== idx) {
                      setMapLoaded(false);
                      setActiveBranchIdx(idx);
                    }
                  }}
                  className={`text-left w-full h-full min-h-[160px] p-6 rounded-sm cursor-pointer transition-all duration-300 flex items-start gap-4 border ${
                    isActive
                      ? 'bg-white/10 border-luxury-gold shadow-lg shadow-luxury-gold/5 scale-[1.01]'
                      : 'bg-white/5 border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                    isActive ? 'bg-luxury-gold text-luxury-black' : 'bg-transparent border border-white/20 text-luxury-gold'
                  }`}>
                    <MapPin className="h-5 w-5" />
                  </div>

                  <div className="flex-1 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-luxury-gold text-[10px] uppercase tracking-widest mb-1 font-mono">
                          {idx === 0 ? 'Branch One' : 'Branch Two'}
                        </p>
                        {isActive && (
                          <span className="bg-luxury-red text-white text-[9px] font-bold tracking-widest px-2 py-0.5 rounded-full uppercase flex items-center gap-0.5 ml-auto">
                            <ShieldCheck className="h-3 w-3" /> Selected
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-xl mb-2 text-white font-bold">
                        {b.name}
                      </h3>
                      <p className="font-sans text-xs text-white/55 leading-relaxed">
                        {b.address}
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-1.5 text-xs text-white/55">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-luxury-gold" /> {b.hours}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-luxury-gold" /> {b.phone}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Dynamic Live Map Container with Iframe overlay */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="relative flex-1 min-h-[350px] md:min-h-[450px] rounded-2xl overflow-hidden glass-card p-2 border border-luxury-gold/25 shadow-2xl flex flex-col justify-between bg-black">
              
              {/* Skeleton/Loading State while iframe initializes */}
              {!mapLoaded && (
                <div className="absolute inset-0 bg-[#0d0d0d] flex flex-col items-center justify-center rounded-xl z-20">
                  <div className="relative flex items-center justify-center">
                    <span className="absolute inline-flex h-20 w-20 rounded-full bg-luxury-gold/5 animate-ping" />
                    <span className="absolute inline-flex h-14 w-14 rounded-full bg-luxury-red/5 animate-pulse" />
                    <div className="h-10 w-10 rounded-full border border-luxury-gold/25 bg-black flex items-center justify-center text-luxury-gold relative">
                      <Compass className="h-5 w-5 animate-spin-slow" />
                    </div>
                  </div>
                  <span className="text-luxury-gold text-[10px] uppercase font-mono tracking-[0.25em] mt-5 animate-pulse">
                    Routing to outpost...
                  </span>
                </div>
              )}

              {/* Embed Iframe */}
              <iframe
                key={selectedBranch.name}
                title={`Phynies Kitchen ${selectedBranch.name} Location`}
                src={selectedBranch.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="eager"
                onLoad={() => setMapLoaded(true)}
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full rounded-xl opacity-80 filter invert grayscale brightness-90 saturate-50 hover:opacity-100 transition-opacity duration-300"
              />

              {/* Float Glass navigation banner */}
              <div className="relative z-10 m-4 p-4 rounded-xl glass-panel border border-luxury-gold/20 max-w-sm ml-auto mr-auto lg:mr-4 lg:ml-auto w-full">
                <span className="text-[10px] uppercase font-mono tracking-widest text-luxury-gold block mb-1">Interactive Route</span>
                <span className="font-serif font-bold text-sm text-luxury-cream">{selectedBranch.name}</span>
                <p className="text-[11px] text-luxury-cream/70 font-sans mt-0.5">{selectedBranch.address}</p>
                
                <a
                  href={selectedBranch.mapNavUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-luxury-red px-4 py-2 text-xs font-bold text-white tracking-widest uppercase transition-all hover:bg-red-700 cursor-pointer"
                >
                  <Compass className="h-3.5 w-3.5 animate-spin-slow" /> Begin Navigation <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Headquarter notice */}
        <div className="mt-12 text-center text-xs text-luxury-cream/40 flex items-center justify-center gap-2">
          <div className="h-[1px] w-12 bg-luxury-gold/20" />
          <span>Badagry Administrative Office: 11/14 Ajara Agamathen, Badagry, Lagos State</span>
          <div className="h-[1px] w-12 bg-luxury-gold/20" />
        </div>
      </div>
    </section>
  );
}
