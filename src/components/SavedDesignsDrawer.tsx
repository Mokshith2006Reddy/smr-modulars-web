import { Box, Heart, Send, Trash2, X } from 'lucide-react';
import type { SavedFavoriteDesign } from '../types/database';

interface SavedDesignsDrawerProps {
  open: boolean;
  onClose: () => void;
  savedDesigns: SavedFavoriteDesign[];
  onRemoveSaved: (id: string) => void;
  onLoad3DConfig: (item: SavedFavoriteDesign) => void;
  onOpenProjectById: (projectId: number) => void;
  onRequestQuoteForSaved: (label: string) => void;
}

export function SavedDesignsDrawer({
  open,
  onClose,
  savedDesigns,
  onRemoveSaved,
  onLoad3DConfig,
  onOpenProjectById,
  onRequestQuoteForSaved,
}: SavedDesignsDrawerProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saved Favourite Designs"
      className="fixed inset-0 z-50 bg-stone-950/50 backdrop-blur-sm flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[#FAF7F0] h-full shadow-2xl border-l border-gold/30 flex flex-col">
        <div className="px-6 py-4 bg-[#1C1917] text-white flex items-center justify-between border-b border-gold/25">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-400 fill-rose-400" />
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Saved Favourites</h3>
              <p className="text-[11px] text-white/70">
                {savedDesigns.length} saved 3D configurations &amp; projects
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved designs drawer"
            className="p-1.5 rounded-full text-white/75 hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {savedDesigns.length === 0 ? (
            <div className="text-center py-12 px-4 rounded-2xl bg-white border border-gold/20 space-y-2">
              <Heart className="w-8 h-8 text-gold mx-auto opacity-60" />
              <p className="font-serif font-semibold text-[#1C1917]">No saved designs yet</p>
              <p className="text-xs text-[#57534E]">
                Click Save in the 3D Showroom or heart any completed project in our portfolio to
                compare them here.
              </p>
            </div>
          ) : (
            savedDesigns.map((item) => {
              const isProject = item.kind === 'project' || Boolean(item.projectId);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-gold/25 p-4 shadow-soft space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded-full bg-gold/15 text-[#9A6B16] text-[10px] font-mono uppercase tracking-wider">
                        {isProject ? 'Portfolio Project' : '3D Customizer'}
                      </span>
                      <h4 className="font-serif font-bold text-sm text-[#1C1917] mt-1">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#57534E]">{item.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveSaved(item.id)}
                      aria-label="Remove saved item"
                      className="p-1.5 rounded-lg text-[#78716C] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {item.thumbnail && (
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-32 object-cover rounded-xl border border-gold/15"
                    />
                  )}

                  <div className="flex flex-wrap gap-2">
                    {!isProject ? (
                      <button
                        type="button"
                        onClick={() => onLoad3DConfig(item)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-[#1C1917] text-[#F0D08A] text-xs font-semibold cursor-pointer"
                      >
                        <Box className="w-3.5 h-3.5" />
                        <span>Open in 3D</span>
                      </button>
                    ) : (
                      item.projectId && (
                        <button
                          type="button"
                          onClick={() => onOpenProjectById(item.projectId!)}
                          className="flex-1 py-2 px-3 rounded-lg bg-[#1C1917] text-[#F0D08A] text-xs font-semibold cursor-pointer"
                        >
                          Inspect Project
                        </button>
                      )
                    )}

                    <button
                      type="button"
                      onClick={() => onRequestQuoteForSaved(`${item.title} — ${item.subtitle}`)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-gold text-white text-xs font-semibold cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Quote</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
