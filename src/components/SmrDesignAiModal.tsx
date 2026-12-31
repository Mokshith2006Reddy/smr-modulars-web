import { useState, type FormEvent } from 'react';
import { Bot, CheckCircle2, Send, Sparkles, User, X } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface SmrDesignAiModalProps {
  open: boolean;
  onClose: () => void;
  onBookWithPlan: (summary: string) => void;
}

interface ChatMessage {
  role: 'assistant' | 'user';
  content: string;
}

const STARTER_PROMPTS = [
  'I have a 3BHK apartment in Hyderabad with a budget of ₹12 lakh. I want modern interiors.',
  'Suggest a Modular Kitchen layout and BWR vs BWP plywood for heavy daily cooking.',
  'Compare Sliding vs Walk-In wardrobes for a compact master bedroom.',
  'Plan living room TV unit + POP false ceiling finishes in warm walnut and quartz.',
];

function buildStructuredFallbackAdvice(query: string): string {
  const lower = query.toLowerCase();
  const isKitchen = lower.includes('kitchen');
  const isWardrobe = lower.includes('wardrobe') || lower.includes('bedroom');
  const is12L = lower.includes('12') || lower.includes('3bhk');

  if (is12L) {
    return [
      'Preliminary Concept for a 3BHK Apartment in Hyderabad (Est. ₹12 Lakh Planning Guide):',
      '',
      '1. Priority Scope Allocation:',
      '• Modular Kitchen (L-Shaped or Parallel): BWP Pure Gurjan carcass with zero-joint acrylic or satin matte shutters, tandem soft-close drawers, and quartz countertop.',
      '• Master + Bedroom Wardrobes (2–3 Bedrooms): BWR Gurjan plywood sliding or hinged wardrobes with 1mm outer laminate, 0.8mm inner fabric laminate, and overhead lofts.',
      '• Living Room & TV Wall: Fluted walnut wooden panels, stone-laminate TV backdrop, floating console, and warm 3000K POP perimeter cove ceiling.',
      '',
      '2. Material Recommendations from Our Mysore Factory:',
      '• Kitchen wet zones: Pure BWP Gurjan Plywood for moisture durability.',
      '• Wardrobes & Dry Units: BWR Grade Plywood with PUR machine edge-banding.',
      '',
      'Note: This is a preliminary design concept—not a confirmed quotation. Final pricing follows site measurement in Hyderabad and material sign-off.',
    ].join('\n');
  }

  if (isKitchen) {
    return [
      'Modular Kitchen Planning Advice (SMR DESIGN AI):',
      '',
      '• Best Layout Choice: Choose L-Shaped or Parallel for most Hyderabad 2BHK/3BHK plans to maintain an unobstructed work triangle; choose U-Shaped or Island for larger villas.',
      '• Core Material: BWP Gurjan plywood is recommended around sink and wet zones; BWR plywood works well for tall pantry units.',
      '• Finishes & Hardware: Matte Acrylic or PU for refined look, Tandem soft-close drawers, and recessed 3000K task strip lighting.',
      '',
      'Note: Preliminary guidance only. Request a consultation for exact measurements and itemized pricing.',
    ].join('\n');
  }

  if (isWardrobe) {
    return [
      'Wardrobe & Bedroom Concept Advice (SMR DESIGN AI):',
      '',
      '• Sliding Wardrobes save swing clearance when bedside space is under 3 feet.',
      '• Hinged Wardrobes offer 100% compartment visibility and durable soft-close European box hinges.',
      '• Walk-In Wardrobes shine with tinted glass doors, open accessory islands, and warm sensor lighting.',
      '',
      'Use our interactive 3D Experience to preview door styles and walnut/cashmere finishes live.',
    ].join('\n');
  }

  return [
    'SMR DESIGN AI Concept Direction:',
    '',
    '• Core Style Fit: Warm Modern Indian combining Mysore factory fluted wood panelling, cashmere matte cabinetry, and engineered quartz stone.',
    '• Recommended Next Step: Explore the 3D Virtual Showroom on this page to test live wall, cabinet, and lighting changes, then book a site measurement across Hyderabad.',
    '',
    'Note: All AI suggestions and budget discussions are preliminary planning guides only and do not represent a binding quotation.',
  ].join('\n');
}

export function SmrDesignAiModal({
  open,
  onClose,
  onBookWithPlan,
}: SmrDesignAiModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Welcome to SMR DESIGN AI. Share your property type (2BHK/3BHK/Villa), city (e.g. Hyderabad), preferred style, and target budget—and I will recommend layouts, materials from our Mysore factory, and preliminary planning priorities.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke('gemini-design-advisor', {
        body: {
          mode: 'chat',
          message: trimmed,
          history: nextMessages.slice(-6),
        },
      });

      if (!error && data && typeof data.reply === 'string' && data.reply.trim()) {
        setMessages((prev) => [...prev, { role: 'assistant', content: data.reply.trim() }]);
        return;
      }

      if (!error && data && data.recommendation) {
        const formatted = [
          data.recommendation.summary || 'Tailored SMR Interior Concept:',
          ...(Array.isArray(data.recommendation.materials)
            ? data.recommendation.materials.map((m: string) => `• ${m}`)
            : []),
          'Note: Preliminary guidance only—not a confirmed quotation.',
        ].join('\n');
        setMessages((prev) => [...prev, { role: 'assistant', content: formatted }]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: buildStructuredFallbackAdvice(trimmed) },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: buildStructuredFallbackAdvice(trimmed) },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const latestUserSummary =
    [...messages].reverse().find((m) => m.role === 'user')?.content ||
    'SMR DESIGN AI Interior Consultation Request';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SMR DESIGN AI Assistant"
      className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel rounded-2xl border border-gold/30 shadow-elevated w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden bg-[#FAF7F0]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#1C1917] text-white border-b border-gold/30 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gold/20 border border-gold/40">
              <Sparkles className="w-5 h-5 text-[#F0D08A]" />
            </div>
            <div>
              <h3 className="text-lg font-serif font-bold text-[#F0D08A]">SMR DESIGN AI</h3>
              <p className="text-[11px] text-white/70">
                Style, Layout, Mysore Materials &amp; Preliminary Budget Planner
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close SMR DESIGN AI"
            className="p-1.5 rounded-full text-white/75 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Starter Prompts */}
        <div className="px-5 py-3 border-b border-gold/20 bg-white/80 flex flex-wrap gap-1.5 shrink-0">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void sendMessage(prompt)}
              className="px-2.5 py-1 rounded-full border border-gold/30 bg-[#FAF7F0] hover:border-gold text-[11px] text-[#44403C] text-left cursor-pointer transition-colors"
            >
              {prompt.length > 62 ? `${prompt.slice(0, 62)}...` : prompt}
            </button>
          ))}
        </div>

        {/* Conversation Feed */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`p-2 rounded-full shrink-0 ${
                  msg.role === 'assistant'
                    ? 'bg-[#1C1917] text-[#F0D08A]'
                    : 'bg-gold text-white'
                }`}
              >
                {msg.role === 'assistant' ? (
                  <Bot className="w-4 h-4" />
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>
              <div
                className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line max-w-[85%] ${
                  msg.role === 'assistant'
                    ? 'bg-white border border-gold/25 text-[#1C1917] shadow-soft'
                    : 'bg-[#1C1917] text-white'
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#78716C] italic">
              <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
              <span>SMR DESIGN AI is preparing your interior brief...</span>
            </div>
          )}
        </div>

        {/* Footer Controls */}
        <div className="p-4 border-t border-gold/20 bg-white space-y-2.5 shrink-0">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about 2BHK/3BHK budget, kitchen layouts, wardrobes, materials..."
              aria-label="Ask SMR DESIGN AI"
              className="flex-1 h-10 rounded-xl border border-gold/30 bg-[#FAF7F0] px-3.5 text-sm text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-4 h-10 rounded-xl bg-[#1C1917] text-[#F0D08A] hover:bg-gold hover:text-[#1C1917] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>Ask AI</span>
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#78716C]">
            <span>Preliminary planning estimates only—final quotes confirmed after inspection.</span>
            <button
              type="button"
              onClick={() => onBookWithPlan(latestUserSummary)}
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Submit Brief for Site Consultation →</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
