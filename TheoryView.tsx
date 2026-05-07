/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Play, ArrowRight, Info, CheckCircle, MapPin } from 'lucide-react';

interface TheoryViewProps {
  onStart: () => void;
}

export default function TheoryView({ onStart }: TheoryViewProps) {
  const dates = [
    { es: 'enero', hy: 'հունվար' },
    { es: 'febrero', hy: 'փետրվար' },
    { es: 'marzo', hy: 'մարտ' },
    { es: 'abril', hy: 'ապրիլ' },
    { es: 'mayo', hy: 'մայիս' },
    { es: 'junio', hy: 'հունիս' },
    { es: 'julio', hy: 'հուլիս' },
    { es: 'agosto', hy: 'օգոստոս' },
    { es: 'septiembre', hy: 'սեպտեմբեր' },
    { es: 'octubre', hy: 'հոկտեմբեր' },
    { es: 'noviembre', hy: 'նոյեմբեր' },
    { es: 'diciembre', hy: 'դեկտեմբեր' },
  ];

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lesson-card p-6 md:p-14 bg-white/90 backdrop-blur-md"
      >
        <header className="text-center space-y-4 mb-8 md:mb-12">
          <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-indigo/10 rounded-3xl flex items-center justify-center mx-auto mb-4 md:mb-6">
            <Info className="w-8 h-8 md:w-10 md:h-10 text-brand-indigo" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-slate-800 uppercase tracking-tight">
            Ամսաթվեր
          </h2>
          <p className="text-slate-400 text-lg md:text-xl font-medium italic">
            La fecha
          </p>
        </header>

        <section className="bg-slate-50 p-4 md:p-6 rounded-2xl border border-slate-100 space-y-4 mb-8 md:mb-12">
          <h4 className="text-brand-indigo font-black uppercase text-[10px] md:text-xs tracking-widest flex items-center gap-2">
            Կարևոր Կանոններ:
          </h4>
          <ul className="text-slate-600 font-bold text-sm md:text-base space-y-2 list-disc pl-5">
            <li>Իսպաներենում ամսաթիվը նշվում է հետևյալ կերպ՝ <b>el [թիվ] de [ամիս] de [տարի]</b>:</li>
            <li>Օրինակ՝ <b>Hoy es el 5 de mayo de 2024</b>:</li>
            <li>Բացառություն է ամսվա 1-ը, երբ օգտագործվում է <b>el primero</b> բառը:</li>
            <li>Օրինակ՝ <b>Hoy es el primero de enero</b>:</li>
          </ul>
        </section>

        <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {dates.map((m, i) => (
            <div key={i} className="p-4 bg-white rounded-2xl border border-slate-100 flex flex-col items-center group hover:bg-brand-indigo/5 transition-colors text-center shadow-sm">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{m.hy}</span>
              <span className="text-lg font-black text-slate-800 group-hover:text-brand-indigo transition-colors uppercase italic">
                {m.es}
              </span>
            </div>
          ))}
        </section>

        <div className="pt-16 text-center">
          <button 
            onClick={onStart}
            className="btn-primary w-full md:w-auto px-16 py-6 text-2xl flex items-center justify-center gap-4 group"
          >
            ՍԿՍԵԼ ԽԱՂԸ <Play className="w-8 h-8 fill-current group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
