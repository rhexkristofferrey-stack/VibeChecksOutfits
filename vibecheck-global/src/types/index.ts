export type Region = 'SEA' | 'MENA' | 'GLOBAL' | 'EUROPE' | 'ASIA' | 'LATAM';
export type Country = 
  | 'Japan' | 'Dubai' | 'France' | 'Italy' | 'Philippines' | 'USA' 
  | 'South Korea' | 'United Kingdom' | 'Brazil' | 'Australia' | 'Germany' | 'Singapore';
export type Currency = 'PHP' | 'USD' | 'EUR' | 'JPY' | 'AED' | 'GBP' | 'KRW' | 'BRL' | 'AUD' | 'SGD';

export type MoodCategory = 'Social Energy' | 'Internal State' | 'Aesthetic';
export type Mood = 
  | 'Casual' | 'Formal' | 'Business Casual' | 'Semi-Formal'
  | 'Streetwear' | 'Minimalist' | 'Old Money' | 'Dark Academia' 
  | 'Light Academia' | 'Varsity' | 'Gorpcore' | 'Cyberpunk' 
  | 'Cottagecore' | 'Ethereal' | 'Brat' | 'Mob Wife' | 'Coquette';

export type Occasion = 
  | 'Red Carpet Gala' | 'Rainy Coffee Shop' | 'Airport Comfort' 
  | 'School & Campus' | 'University/College' | 'Semi-Formal Presentation' | 'Library'
  | 'Job Interview' | 'Corporate Office' | 'Gym/Training' | 'Pilates Session'
  | 'Funeral' | 'Wedding Guest' | 'Date Night' | 'Sunday Brunch' | 'Grocery Run'
  | 'Boardroom' | 'Trekking';

export type WeatherCondition = {
  temp: number;
  humidity: number;
  uvIndex: number;
  label: string;
};

export interface OutfitItem {
  id: string;
  name: string;
  brand: string;
  basePrice: number;
  imageUrl: string;
  category: string;
  subCategory?: string;
  tags: string[];
  affiliateLinks: {
    Zalora?: string;
    Lazada?: string;
    Ounass?: string;
    Namshi?: string;
    Amazon?: string;
    ASOS?: string;
    Farfetch?: string;
  };
}

export interface OutfitSet {
  id: string;
  title: string;
  description: string;
  items: OutfitItem[];
  moods: Mood[];
  occasions: Occasion[];
  countries: Country[];
  weatherIdeal: {
    minTemp?: number;
    maxTemp?: number;
    uvRisk?: 'low' | 'high';
    humidityTolerance?: 'breathable' | 'all';
  };
}
