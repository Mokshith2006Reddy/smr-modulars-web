import { useState, type FormEvent } from 'react';
import { GoogleGenAI } from '@google/genai';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { buildWhatsAppUrl, supabase } from '../lib/supabase';

interface GeminiAdvisorModalProps {
  open: boolean;
  onClose: () => void;
  onApplyRecommendationToQuote: (summary: string) => void;
}

interface AdvisorPlan {
  headline: string;
  materials: string[];
  layoutTips: string[];
  estimatedTimeline: string;
  budgetRange: string;
  poweredBy: 'gemini' | 'planner';
}

function buildFallbackPlan(roomType: string, dimensions: string, finish: string, budget: string): AdvisorPlan {
  const tipsByRoom: Record<string, string[]> = {
    'Modular Kitchen': [
      'Use BWR/BWP marine plywood for sink and wet-zone base carcasses.',
      'Pair tall pantry pull-outs with corner magic-carousels for zero dead space.',
      'Add warm 3000K under-cabinet LED profile strips above the quartz backsplash.',
    ],
    'Wardrobe Design': [
      'Opt for floor-to-ceiling loft shutters to gain up to 35% extra seasonal storage.',
      'Include soft-close suede-lined accessory drawers and pull-out trouser racks.',
      'Use anodized champagne-gold aluminum profiles for sleek sliding shutters.',
    ],
    'TV Unit Design': [
      'Combine fluted teak vertical slats with a floating matte handleless console.',
      'Include concealed rear cable conduits and warm backlit cove LEDs.',
      'Keep lower drawers 15 inches off the floor for an airy, spacious living room look.',
    ],
    'POP Design': [
      'Pair a clean stepped peripheral cove ceiling with warm recessed 3000K strips.',
      'Integrate wooden ceiling rafters over the dining or seating zone for warmth.',
      'Keep drop height minimal (4–5 inches) to preserve room ceiling height.',
    ],
    'Full Home Interior': [
      'Unify kitchens, wardrobes, and TV units with a consistent warm walnut & cream palette.',
      'Manufacture all modular carcasses in our in-house wood factory for precision edge-banding.',
      'Phase installation: POP & electrical first, followed by factory-finished modular fit-outs.',
    ],
  };

  return {
    headline: `Tailored ${roomType} Concept for ${dimensions} (${finish} Finish)`,
    materials: [
      'Own Mysore unit BWR/BWP Gurjan or 19mm MR Plywood (10-Yr Written Assurance)',
      `${finish} — 1mm outer mica / acrylic & 0.8mm fabric inner laminate`,
      'Soft-close box hinges, drawer channels & 10-yr warranty stainless baskets',
    ],
    layoutTips: tipsByRoom[roomType] ?? tipsByRoom['Full Home Interior'],
    estimatedTimeline: roomType === 'Full Home Interior' ? '4–6 Weeks (Factory + Install)' : '2–3 Weeks (Factory + Install)',
    budgetRange: budget,
    poweredBy: 'planner',
  };
}

export function GeminiAdvisorModal({
  open,
  onClose,
  onApplyRecommendationToQuote,
}: GeminiAdvisorModalProps) {
  const [roomType, setRoomType] = useState('Modular Kitchen');
  const [dimensions, setDimensions] = useState('10 ft × 12 ft (L-Shaped)');
  const [finish, setFinish] = useState('Warm Walnut & Matte Cream');
  const [budget, setBudget] = useState('₹2.5L – ₹4.5L');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<AdvisorPlan | null>(null);

  if (!open) return null;

  const handleGenerate = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const prompt = `You are a senior certified architect at SMR Modulars (15+ years experience, own Mysore plywood manufacturing unit supplying ply to Austin & Century, 10-year written plywood assurance).
Official rates: Wardrobes/TV/Study ₹1,100 (MR Grade), ₹1,250 (BWR Gurjan), ₹1,350 (BWP Gurjan), ₹1,450 (BWP Pure Neem Gurjan) per sq.ft; Kitchen ₹1,350 (Wired+Glossy), ₹1,550 (Acrylic), ₹1,700 (Tandem+Acrylic) per sq.ft.
Create a concise, practical interior recommendation in valid JSON ONLY (no markdown fences) with keys:
"headline" (string),
"materials" (array of 3 concise bullet strings),
"layoutTips" (array of 3 concise architectural tips),
"estimatedTimeline" (string),
"budgetRange" (string).

Client input:
- Space / Service: ${roomType}
- Size / Layout: ${dimensions}
- Preferred Finish: ${finish}
- Target Budget: ${budget}
- Notes: ${notes || 'Standard family home'}`;

    try {
      // 1. Try Supabase Edge Function if deployed with GEMINI_API_KEY (with 5s timeout)
      const fnPromise = supabase.functions.invoke('gemini-design-advisor', {
        body: { roomType, dimensions, finish, budget, notes },
      });
      const timeoutPromise = new Promise<{ data: null; error: Error }>((resolve) =>
        setTimeout(() => resolve({ data: null, error: new Error('timeout') }), 5000)
      );
      const { data: fnData, error: fnError } = await Promise.race([fnPromise, timeoutPromise]);

      if (!fnError && fnData?.headline) {
        setPlan({ ...fnData, poweredBy: 'gemini' });
        return;
      }

      // 2. Try optional client key if configured in environment
      const optionalKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;
      if (optionalKey) {
        const ai = new GoogleGenAI({ apiKey: optionalKey });
        const interaction = await ai.interactions.create({
          model: 'gemini-4-hydrogen',
          input: prompt,
        });
        const raw = interaction.output_text ?? '';
        const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim()) as Omit<
          AdvisorPlan,
          'poweredBy'
        >;
        setPlan({ ...parsed, poweredBy: 'gemini' });
        return;
      }

      // 3. Fallback to curated SMR factory specifications
      setPlan(buildFallbackPlan(roomType, dimensions, finish, budget));
    } catch {
      setPlan(buildFallbackPlan(roomType, dimensions, finish, budget));
    } finally {
      setLoading(false);
    }
  };

  const whatsappSummary = plan
    ? `Hello SMR Modulars! I used the AI Design Planner for ${roomType} (${dimensions}, ${finish}, Budget: ${budget}). Here is my concept: ${plan.headline}. Please share a detailed quotation.`
    : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="SMR Modulars AI Design Planner"
      className="fixed inset-0 z-50 bg-stone-900/45 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="glass-panel rounded-2xl border border-gold/30 shadow-elevated w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#FAF7F0]/90 border-b border-gold/20 text-foreground">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-gold" />
            <div>
              <h3 className="text-lg font-serif font-bold text-[#1C1917]">
                SMR AI Interior Design Planner
              </h3>
              <p className="text-xs text-muted-foreground">
                Powered by Gemini &amp; SMR Wood Factory specifications
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Design Planner"
            className="p-1.5 rounded-full hover:bg-gold/15 text-[#1C1917] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <form onSubmit={handleGenerate} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Space / Modular Category
              </label>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm"
              >
                <option value="Modular Kitchen">Modular Kitchen</option>
                <option value="Wardrobe Design">Wardrobe Design</option>
                <option value="TV Unit Design">TV Unit Design</option>
                <option value="POP Design">POP Ceiling Design</option>
                <option value="Full Home Interior">Full Home Interior</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Approx. Size / Layout
              </label>
              <input
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="e.g., 10 ft x 12 ft L-Shaped"
                className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Preferred Finish
              </label>
              <select
                value={finish}
                onChange={(e) => setFinish(e.target.value)}
                className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm"
              >
                <option value="Warm Walnut & Matte Cream">Warm Walnut &amp; Matte Cream</option>
                <option value="High-Gloss Acrylic & Quartz">High-Gloss Acrylic &amp; Quartz</option>
                <option value="Fluted Teak & Brass Accents">Fluted Teak &amp; Brass Accents</option>
                <option value="Minimalist Matte Charcoal & Oak">Minimalist Charcoal &amp; Oak</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Target Budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm"
              >
                <option value="₹1.2L – ₹2.5L">₹1.2L – ₹2.5L</option>
                <option value="₹2.5L – ₹4.5L">₹2.5L – ₹4.5L</option>
                <option value="₹4.5L – ₹8.0L">₹4.5L – ₹8.0L</option>
                <option value="₹8.0L+ (Turnkey)">₹8.0L+ (Turnkey)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Special Preferences (optional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., tall pantry, built-in dishwasher, concealed pooja unit..."
                className="w-full h-10 rounded-md border border-border bg-secondary px-3 text-sm"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={loading}
                className="btn-accent w-full inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4" />
                <span>{loading ? 'Designing Recommendation...' : 'Generate Modular Plan'}</span>
              </button>
            </div>
          </form>

          {plan && (
            <div className="rounded-xl bg-card border border-border p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {plan.poweredBy === 'gemini' ? 'Gemini AI Recommendation' : 'SMR Factory Spec'}
                  </span>
                  <h4 className="text-lg font-serif font-bold text-foreground mt-0.5">
                    {plan.headline}
                  </h4>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-secondary text-foreground font-medium shrink-0">
                  {plan.estimatedTimeline}
                </span>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-semibold text-foreground mb-1.5">Recommended Materials</p>
                  <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                    {plan.materials.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1.5">Architectural Layout Tips</p>
                  <ul className="space-y-1 text-muted-foreground list-disc list-inside">
                    {plan.layoutTips.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-border">
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 text-sm font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Plan on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onApplyRecommendationToQuote(`${roomType}: ${plan.headline}`)}
                  className="btn-accent px-4 py-2 rounded-md text-sm cursor-pointer"
                >
                  Book Free Factory Quote
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
