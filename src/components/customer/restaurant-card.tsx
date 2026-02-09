import { Star, Clock, MapPin } from "lucide-react"
import Link from "next/link"

interface Restaurant {
    id: string
    name: string
    category: string
    address: string
    rating: number
    deliveryTime: string
    image: string
    popular?: boolean
}

interface RestaurantCardProps {
    restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
    return (
        <Link href={`/restaurant/${restaurant.id}`}>
            <div className="bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer border border-border">
                {/* Image */}
                <div className="relative h-48 bg-muted">
                    {restaurant.popular && (
                        <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-lg z-10">
                            POPULAR
                        </div>
                    )}
                    <img
                        src={restaurant.image}
                        alt={restaurant.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-3 right-3 bg-green-500 text-white text-sm font-semibold px-2 py-1 rounded-lg flex items-center gap-1">
                        <Star className="w-4 h-4 fill-current" />
                        {restaurant.rating}
                    </div>
                </div>

                {/* Content */}
                <div className="p-4">
                    <h3 className="font-bold text-lg text-foreground mb-1">{restaurant.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{restaurant.category}</p>

                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span className="truncate max-w-[150px]">{restaurant.address}</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{restaurant.deliveryTime}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}
