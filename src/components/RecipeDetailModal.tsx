import { MealSummary } from '@/lib/ai';
import { X, ExternalLink } from 'lucide-react';
import { useEffect } from 'react';

export function RecipeDetailModal({ meal, onClose }: { meal: MealSummary; onClose: () => void }) {
    // Prevent body scroll when open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div
                className="bg-background rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                onClick={e => e.stopPropagation()}
            >
                <div className="relative h-64 w-full flex-shrink-0 bg-slate-100">
                    <img
                        src={meal.image}
                        alt={meal.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80';
                        }}
                    />
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white rounded-full p-2 backdrop-blur-md transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto">
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 mb-2">
                        {meal.title}
                    </h2>
                    <div className="flex gap-3 text-sm text-muted-foreground mb-6 pb-4 border-b">
                        <span className="bg-secondary px-3 py-1 rounded-full">{meal.category}</span>
                        <span className="bg-secondary px-3 py-1 rounded-full">{meal.area}</span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">Ingredients</h3>
                            <div className="space-y-4">
                                {meal.usedIngredients.length > 0 && (
                                    <div>
                                        <h4 className="text-sm font-medium text-emerald-600 mb-2 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-emerald-500" /> You have
                                        </h4>
                                        <ul className="space-y-1">
                                            {meal.usedIngredients.map(item => (
                                                <li key={item} className="text-sm text-foreground flex items-center gap-2">
                                                    <span className="text-emerald-500">✓</span> {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {meal.missedIngredients.length > 0 && (
                                    <div>
                                        <h4 className="text-sm font-medium text-rose-600 mb-2 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-rose-500" /> You need
                                        </h4>
                                        <ul className="space-y-1">
                                            {meal.missedIngredients.map(item => (
                                                <li key={item} className="text-sm text-foreground flex items-center gap-2">
                                                    <span className="text-rose-500">✗</span> {item}
                                                </li>
                                            ))}
                                        </ul>
                                        <button className="mt-4 w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 py-2 rounded-lg text-sm font-medium transition-colors border border-emerald-200">
                                            Add missing to Grocery List
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-semibold mb-3">Instructions</h3>
                            <div className="prose prose-sm prose-emerald">
                                {meal.instructions ? (
                                    <p className="whitespace-pre-line text-muted-foreground leading-relaxed">
                                        {meal.instructions}
                                    </p>
                                ) : (
                                    <p className="italic text-muted-foreground">Instructions not provided for this AI-generated recipe.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
