import React from 'react';
import { Lightbulb, Eye, FastForward, PlayCircle, RotateCcw, Shield, CheckCircle } from 'lucide-react';

export default function Sidebar({
  gameState,
  hintStage = 'idle',
  onHint,
  onAutoStep,
  onAutoSolveAll,
  onRestart,
  onBackToMenu,
  isAutoSolving = false
}) {
  const { current_puzzle, size = 3, proved_count = 0, total_cells = 9, stats = {}, is_won = false } = gameState || {};
  const primaryVars = stats.num_primary_vars || size * size;
  const auxVars = stats.num_aux_vars || 0;
  const numClauses = stats.num_clauses || 0;

  return (
    <aside className="w-full lg:w-84 xl:w-92 flex flex-col justify-between text-slate-700 select-none p-2 md:p-3">
      {/* Title & Brand Section */}
      <div>
        <div className="flex items-center gap-3.5 mb-2.5">
          {/* Detective Silhouette Icon */}
          <div className="w-11 h-11 rounded-xl bg-violet-50 border border-violet-200/60 flex items-center justify-center text-2xl shadow-inner">
            🕵️
          </div>
          <div>
            <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-slate-800 leading-none">
              Griductive
            </h1>
            <p className="text-xs md:text-sm text-slate-500 tracking-wide mt-1">
              A daily grid-deduction puzzle.
            </p>
          </div>
        </div>

        {/* Level & Return to Menu Badges */}
        <div className="flex items-center justify-between mb-4 text-xs font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <span className="bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-md text-slate-700">
              SIZE {size}x{size}
            </span>
            <span className="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md text-amber-600">
              LEVEL {size === 3 ? 'EASY' : size === 4 ? 'DAILY' : 'HARD'}
            </span>
          </div>

          <button
            onClick={onBackToMenu}
            title="Return to Main Menu"
            className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition-all cursor-pointer font-sans font-semibold text-xs shadow-xs"
          >
            <span>← Menu</span>
          </button>
        </div>

        {/* How to Play Box (Clean & Readable) */}
        <div className="bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-2xl p-3.5 md:p-4 text-xs md:text-[13px] leading-relaxed text-slate-600 mb-4 shadow-sm">
          <div className="text-xs uppercase font-bold text-slate-800 tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-slate-200/60 pb-1.5">
            <span>HOW TO PLAY</span>
          </div>
          <p className="mb-2.5 text-slate-800 font-medium leading-normal">
            Every person is criminal or innocent, and every clue is true.
          </p>
          <ul className="space-y-2 text-xs md:text-[12.5px] leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-amber-500 font-bold text-sm leading-none mt-0.5">❖</span>
              <span>Tap a suspect to call them <strong className="text-rose-500 font-semibold">criminal</strong> or <strong className="text-emerald-500 font-semibold">innocent</strong>.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 font-bold text-sm leading-none mt-0.5">❖</span>
              <span>A right call flips the card and reveals its clue.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 font-bold text-sm leading-none mt-0.5">❖</span>
              <span className="font-semibold text-slate-800">Only call what the clues prove. NO guessing!</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-amber-500 font-bold text-sm leading-none mt-0.5">❖</span>
              <span>Hint spotlights the next provable step.</span>
            </li>
          </ul>
        </div>

        {/* Action Controls */}
        <div className="space-y-2.5 mb-4">
          {/* 2-Step Progressive Hint / Reveal Button */}
          <button
            onClick={onHint}
            disabled={is_won && hintStage === 'idle'}
            className={`w-full flex items-center justify-center gap-2 border rounded-2xl py-2.5 px-4 text-xs md:text-sm font-semibold shadow-sm transition-all active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
              hintStage === 'premise'
                ? 'bg-rose-500 hover:bg-rose-600 text-white border-rose-500 shadow-rose-200/60'
                : hintStage === 'target'
                  ? 'bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-300/80'
                  : 'bg-cyan-50 hover:bg-cyan-100 text-cyan-700 border-cyan-200/60'
            }`}
          >
            {hintStage === 'premise' ? (
              <>
                <Eye className="w-4.5 h-4.5 text-white" />
                <span>Reveal Next Suspect</span>
              </>
            ) : hintStage === 'target' ? (
              <>
                <Lightbulb className="w-4.5 h-4.5 text-amber-500" />
                <span>Hide Hint Spotlight</span>
              </>
            ) : (
              <>
                <Lightbulb className="w-4.5 h-4.5 text-cyan-500" />
                <span>Hint: Spotlight Clues</span>
              </>
            )}
          </button>

          {/* Auto Step */}
          <button
            onClick={onAutoStep}
            className="w-full flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/60 rounded-2xl py-2.5 px-4 text-xs md:text-sm font-semibold shadow-sm transition-all active:scale-[0.98] cursor-pointer"
          >
            <FastForward className="w-4.5 h-4.5 text-emerald-500" />
            <span>Auto Step (Logic Agent)</span>
          </button>

          {/* Auto Solve All */}
          <button
            onClick={onAutoSolveAll}
            className={`w-full flex items-center justify-center gap-2 border rounded-2xl py-2.5 px-4 text-xs md:text-sm font-semibold shadow-sm transition-all active:scale-[0.98] cursor-pointer ${
              isAutoSolving
                ? 'bg-rose-50 text-rose-700 border-rose-200/60'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200/60'
            }`}
          >
            <PlayCircle className="w-4.5 h-4.5" />
            <span>{isAutoSolving ? 'Pause Auto Solve' : 'Auto Solve (All)'}</span>
          </button>

          {/* Restart */}
          <button
            onClick={onRestart}
            className="w-full flex items-center justify-center gap-2 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 rounded-2xl py-2 px-3 text-xs md:text-sm font-medium transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Restart Puzzle</span>
          </button>
        </div>
      </div>

      {/* Live SAT Knowledge Base State Tracker */}
      <div className="bg-white/60 backdrop-blur-sm border border-slate-200/60 rounded-2xl p-3.5 text-xs text-slate-500">
        <div className="flex items-center justify-between font-semibold text-slate-700 mb-2 text-xs md:text-sm">
          <span>Public Knowledge Base</span>
          {is_won ? (
            <span className="text-emerald-600 font-bold flex items-center gap-1.5 text-xs">
              <CheckCircle className="w-3.5 h-3.5" /> SOLVED
            </span>
          ) : (
            <span className="text-amber-600 text-xs font-mono font-bold">
              {proved_count} / {total_cells} Cards
            </span>
          )}
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 rounded-full h-2 mb-2.5 overflow-hidden">
          <div
            className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(proved_count / (total_cells || 1)) * 100}%` }}
          />
        </div>

        <div className="grid grid-cols-2 gap-1.5 text-xs text-slate-500">
          <div>Primary Vars: <span className="text-slate-800 font-mono font-bold">{primaryVars}</span></div>
          <div>Aux Vars: <span className="text-slate-800 font-mono font-bold">{auxVars}</span></div>
          <div className="col-span-2 pt-0.5">Active Clauses in KB: <span className="text-amber-600 font-mono font-bold">{numClauses}</span></div>
        </div>
      </div>
    </aside>
  );
}
