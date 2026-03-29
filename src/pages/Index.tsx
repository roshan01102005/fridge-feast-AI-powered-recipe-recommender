import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Loader2, Utensils, Leaf, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { fetchRecipesFromAI, MealSummary } from '@/lib/ai';
import { RecipeCard } from '@/components/RecipeCard';
import { RecipeDetailModal } from '@/components/RecipeDetailModal';

const POPULAR_INGREDIENTS = ['Chicken', 'Tomato', 'Onion', 'Garlic', 'Rice', 'Pasta', 'Egg', 'Cheese', 'Spinach', 'Bell Pepper', 'Potato', 'Carrot'];

export default function Index() {
    const [ingredients, setIngredients] = useState<string[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [recipes, setRecipes] = useState<MealSummary[]>([]);
    const [selectedRecipe, setSelectedRecipe] = useState<MealSummary | null>(null);

    const handleAddIngredient = (item: string) => {
        const trimmed = item.trim();
        if (!trimmed) return;
        if (ingredients.includes(trimmed)) {
            toast.error(`${trimmed} is already added`);
            return;
        }
        setIngredients(prev => [...prev, trimmed]);
        setInput('');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleAddIngredient(input);
    };

    const removeIngredient = (item: string) => {
        setIngredients(prev => prev.filter(i => i !== item));
    };

    const handleSearch = async () => {
        if (ingredients.length === 0) {
            toast.error('Please add some ingredients first!');
            return;
        }
        setLoading(true);
        toast.info('AI is generating recipes for you...');
        try {
            const results = await fetchRecipesFromAI(ingredients);
            setRecipes(results);
            if (results.length > 0) {
                toast.success(`Found ${results.length} delicious recipes!`);
            } else {
                toast.warning("No recipes found. Try adding more general ingredients.");
            }
        } catch (err) {
            toast.error('Failed to generate recipes. Try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-50 flex flex-col items-center">
            <header className="w-full bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-40 border-b">
                <div className="flex items-center gap-2">
                    <div className="bg-emerald-600 p-2 rounded-xl shadow-inner shadow-emerald-800">
                        <Utensils size={24} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500 tracking-tight">fridge-feast</h1>
                </div>
                {/* Navigation removed as per user request */}
            </header>

            <main className="flex-1 w-full max-w-5xl px-4 py-12 flex flex-col items-center">
                {/* Features Row */}
                {!recipes.length && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 w-full max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <div className="flex flex-col items-center text-center space-y-3 p-4">
                            <div className="bg-emerald-100 p-4 rounded-full text-emerald-600"><Utensils size={28} /></div>
                            <h3 className="font-bold text-lg">Smart Matching</h3>
                            <p className="text-sm text-muted-foreground">Find recipes that maximize the ingredients you already have.</p>
                        </div>
                        <div className="flex flex-col items-center text-center space-y-3 p-4">
                            <div className="bg-teal-100 p-4 rounded-full text-teal-600"><Leaf size={28} /></div>
                            <h3 className="font-bold text-lg">Less Waste</h3>
                            <p className="text-sm text-muted-foreground">Reduce food waste by using what's in your fridge before it expires.</p>
                        </div>
                        <div className="flex flex-col items-center text-center space-y-3 p-4">
                            <div className="bg-cyan-100 p-4 rounded-full text-cyan-600"><Zap size={28} /></div>
                            <h3 className="font-bold text-lg">Instant Results</h3>
                            <p className="text-sm text-muted-foreground">Get recipe suggestions in seconds from our free AI database.</p>
                        </div>
                    </div>
                )}

                <h2 className="text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">What's in your fridge?</h2>
                <p className="text-slate-500 mb-10 text-lg">Add your ingredients and discover what you can cook</p>

                <div className="w-full max-w-2xl bg-white rounded-3xl p-4 shadow-xl border border-slate-100 ring-4 ring-emerald-50 mb-8 transition-shadow hover:shadow-2xl">
                    <div className="flex items-center bg-slate-50 rounded-2xl px-4 py-3 border border-slate-200 focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-emerald-500 transition-all">
                        <Search className="text-slate-400 mr-3" size={24} />
                        <input
                            type="text"
                            className="flex-1 bg-transparent border-none outline-none text-lg text-slate-700 placeholder:text-slate-400"
                            placeholder="Type an ingredient and press Enter... (e.g., Chicken)"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2 px-2">
                        <AnimatePresence>
                            {ingredients.map(item => (
                                <motion.span
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    key={item}
                                    className="bg-emerald-500 text-white px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 shadow-sm pr-2"
                                >
                                    {item}
                                    <button onClick={() => removeIngredient(item)} className="hover:bg-emerald-600 rounded-full p-0.5"><Utensils size={14} className="rotate-45" /></button>
                                </motion.span>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>

                <div className="w-full max-w-3xl mb-12">
                    <p className="text-xs font-bold text-amber-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Zap size={14} /> Quick add popular ingredients
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {POPULAR_INGREDIENTS.map(pop => (
                            <button
                                key={pop}
                                onClick={() => handleAddIngredient(pop)}
                                className="bg-white border border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 px-3 py-1.5 rounded-full text-sm font-medium transition-all shadow-sm"
                            >
                                + {pop}
                            </button>
                        ))}
                    </div>
                </div>

                {ingredients.length > 0 && !recipes.length && !loading && (
                    <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={handleSearch}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-emerald-200 transition-all transform hover:-translate-y-1"
                    >
                        Find Recipes Now
                    </motion.button>
                )}

                {loading && (
                    <div className="flex flex-col items-center justify-center mt-12 mb-20 animate-in fade-in duration-500">
                        <div className="relative">
                            <Loader2 className="animate-spin text-emerald-500 mb-6 mx-auto" size={48} />
                            <Utensils className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[calc(50%+1.5rem)] text-emerald-300 w-5 h-5" />
                        </div>
                        <p className="text-emerald-700 font-medium text-lg mb-2">Consulting the AI Chef...</p>
                        <p className="text-muted-foreground text-sm">Generating unique recipes based on your exact fridge contents.</p>
                    </div>
                )}

                {recipes.length > 0 && !loading && (
                    <div className="w-full mt-4">
                        <div className="flex justify-between items-end mb-8 border-b border-slate-200 pb-4">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-800">{recipes.length} recipes generated</h3>
                                <p className="text-slate-500 mt-1">Based on {ingredients.length} ingredients</p>
                            </div>
                            <button onClick={handleSearch} className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-4 py-2 rounded-full">
                                Regenerate Ideas
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {recipes.map((meal, idx) => (
                                <div key={idx} onClick={() => setSelectedRecipe(meal)}>
                                    <RecipeCard meal={meal} onClick={() => { }} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>

            <footer className="w-full py-8 text-center text-sm text-slate-500 border-t mt-auto bg-white">
            </footer>

            {/* Modals */}
            <AnimatePresence>
                {selectedRecipe && (
                    <RecipeDetailModal meal={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
                )}
            </AnimatePresence>
        </div>
    );
}
