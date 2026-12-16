import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import type { MenuItem } from '../types/menu';
import { formatPrice, resolveUnitPrice } from '../utils/orderUtils';
import { DishImage } from './DishImage';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onConfirmAdd: (params: {
    dish: MenuItem;
    quantity: number;
    optionId?: string;
    optionLabel?: string;
    unitPrice: number;
    notes: string;
  }) => void;
}

export function DishModal({ dish, onClose, onConfirmAdd }: DishModalProps) {
  const [selectedOptionId, setSelectedOptionId] = useState<string | undefined>(undefined);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (dish) {
      setSelectedOptionId(dish.optionGroup?.options[0]?.id);
      setQuantity(1);
      setNotes('');
    }
  }, [dish]);

  useEffect(() => {
    if (!dish) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  const selectedOption = dish.optionGroup?.options.find((o) => o.id === selectedOptionId);
  const unitPrice = resolveUnitPrice(dish, selectedOptionId);
  const totalPrice = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onConfirmAdd({
      dish,
      quantity,
      optionId: selectedOption?.id,
      optionLabel: selectedOption?.label,
      unitPrice,
      notes: notes.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200 max-h-[90vh] flex flex-col">
        <div className="relative aspect-[16/10] bg-stone-100 shrink-0">
          <DishImage
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle del plato"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-stone-800 flex items-center justify-center shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EA4B17]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          <div>
            <div className="flex items-start justify-between gap-4">
              <h3 id="dish-modal-title" className="font-display text-2xl font-bold text-stone-900">
                {dish.name}
              </h3>
              <span className="font-mono tabular-nums text-xl font-bold text-[#EA4B17] shrink-0">
                {formatPrice(unitPrice)}
              </span>
            </div>
            <p className="mt-2 text-sm text-stone-600 leading-relaxed">{dish.description}</p>
            {dish.healthyNote && (
              <p className="mt-2 text-xs font-medium text-emerald-700">{dish.healthyNote}</p>
            )}
          </div>

          {dish.optionGroup && (
            <fieldset className="pt-4 border-t border-stone-200">
              <legend className="text-sm font-semibold text-stone-900 mb-2.5">
                {dish.optionGroup.label}
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {dish.optionGroup.options.map((opt) => {
                  const isChecked = selectedOptionId === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                        isChecked
                          ? 'border-[#EA4B17] bg-[#EA4B17]/5 text-stone-900 font-semibold'
                          : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={dish.optionGroup!.id}
                          value={opt.id}
                          checked={isChecked}
                          onChange={() => setSelectedOptionId(opt.id)}
                          className="accent-[#EA4B17]"
                        />
                        <span>{opt.label}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}

          <div className="pt-4 border-t border-stone-200">
            <label htmlFor="dish-notes" className="block text-sm font-semibold text-stone-900 mb-1.5">
              Indicaciones especiales (opcional)
            </label>
            <input
              id="dish-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej: Sin cebolla, ají aparte, bien cocido..."
              className="w-full px-3.5 py-2.5 text-sm border border-stone-200 rounded-lg text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#EA4B17]/25 focus:border-[#EA4B17]"
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-4">
            <div className="inline-flex items-center border border-stone-200 rounded-lg bg-stone-50">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Disminuir cantidad"
                className="w-10 h-10 flex items-center justify-center text-stone-700 hover:text-stone-900 cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-mono tabular-nums text-sm font-semibold text-stone-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar cantidad"
                className="w-10 h-10 flex items-center justify-center text-stone-700 hover:text-stone-900 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="submit"
              className="flex-1 py-3 px-5 text-sm font-semibold text-white bg-[#EA4B17] hover:bg-[#CC3B0D] rounded-lg transition-colors cursor-pointer tabular-nums"
            >
              Agregar al pedido · {formatPrice(totalPrice)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
