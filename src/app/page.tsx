import { CustomerNavbar } from "@/components/customer/navbar"
import { RestaurantCard } from "@/components/customer/restaurant-card"
import { Utensils, Flame, ChefHat, Pizza, Coffee, Salad } from "lucide-react"

const categories = [
    { id: "all", name: "All", icon: Utensils },
    { id: "north-indian", name: "North Indian", icon: Flame },
    { id: "south-indian", name: "South Indian", icon: ChefHat },
    { id: "chinese", name: "Chinese", icon: Utensils },
    { id: "fast-food", name: "Fast Food", icon: Pizza },
    { id: "beverages", name: "Beverages", icon: Coffee },
    { id: "healthy", name: "Healthy", icon: Salad },
]

// Mock restaurant data - will be replaced with real data from Supabase
const restaurants = [
    {
        id: "1",
        name: "Lasan Restaurant",
        category: "dosa",
        address: "123 Main Street, Ahmedabad",
        rating: 4.1,
        deliveryTime: "15-25 min",
        image: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=400&fit=crop",
        popular: true,
    },
    {
        id: "2",
        name: "Spice Garden",
        category: "north-indian",
        address: "456 Park Avenue, Ahmedabad",
        rating: 4.5,
        deliveryTime: "20-30 min",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=400&fit=crop",
        popular: false,
    },
    {
        id: "3",
        name: "Chai Point",
        category: "beverages",
        address: "789 Coffee Lane, Ahmedabad",
        rating: 4.3,
        deliveryTime: "10-15 min",
        image: "https://images.unsplash.com/photo-1559305616-3f99cd43e353?w=800&h=400&fit=crop",
        popular: false,
    },
]

export default function Home() {
    return (
        <div className="min-h-screen bg-background">
            <CustomerNavbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {/* Hero Banner */}
                <div className="relative rounded-3xl overflow-hidden mb-8 h-64 bg-linear-to-r from-orange-600 via-red-600 to-orange-500">
                    <div className="absolute inset-0 bg-linear-to-r from-black/40 to-transparent" />
                    <div className="relative h-full flex flex-col justify-center px-8 text-white">
                        <h1 className="text-4xl font-bold mb-2">Order from any restaurant</h1>
                        <p className="text-lg text-white/90">Browse menus, order & enjoy!</p>
                    </div>
                </div>

                {/* Category Filters */}
                <div className="flex gap-4 overflow-x-auto pb-4 mb-8 scrollbar-hide">
                    {categories.map((category) => {
                        const Icon = category.icon
                        return (
                            <button
                                key={category.id}
                                className={`flex flex-col items-center gap-2 min-w-[80px] p-3 rounded-2xl transition-all ${category.id === "all"
                                    ? "bg-orange-500 text-white shadow-lg"
                                    : "bg-card text-foreground hover:bg-muted border border-border"
                                    }`}
                            >
                                <div className={`p-2 rounded-full ${category.id === "all" ? "bg-white/20" : "bg-muted"
                                    }`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                                <span className="text-xs font-medium">{category.name}</span>
                            </button>
                        )
                    })}
                </div>

                {/* Restaurant Listing */}
                <div className="mb-6">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-foreground">All Restaurants</h2>
                        <span className="text-sm text-muted-foreground">{restaurants.length} places</span>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {restaurants.map((restaurant) => (
                            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    )
}
