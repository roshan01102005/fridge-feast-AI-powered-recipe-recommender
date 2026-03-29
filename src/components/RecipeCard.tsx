import { motion } from 'framer-motion';
import { MealSummary } from '@/lib/ai';

export function RecipeCard({ meal, onClick }: { meal: MealSummary; onClick: () => void }) {
    const matchPercentage = meal.usedIngredients.length / (meal.usedIngredients.length + meal.missedIngredients.length) * 100;

    return (
        <motion.div
            whileHover={{ y: -5 }}
            onClick={onClick}
            className="cursor-pointer group rounded-xl overflow-hidden border border-border shadow-sm bg-card hover:shadow-md transition-all duration-300 flex flex-col"
        >
            <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                    src={meal.image}
                    alt={meal.title}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80';
                    }}
                />
                <div className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded-md shadow flex items-center gap-1">
                    {Math.round(matchPercentage)}% match
                </div>
            </div>
            <div className="p-4 flex-1 flex flex-col">
                <h3 className="text-lg font-bold text-foreground mb-1 line-clamp-1">{meal.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{meal.category} • {meal.area}</p>

                <div className="mt-auto space-y-2">
                    {meal.usedIngredients.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                            {meal.usedIngredients.map(i => (
                                <span key={i} className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full">✓ {i}</span>
                            ))}
                        </div>
                    )}
                    {meal.missedIngredients.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                            {meal.missedIngredients.map(i => (
                                <span key={i} className="text-[10px] bg-rose-100 text-rose-800 px-1.5 py-0.5 rounded-full">✗ {i}</span>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
