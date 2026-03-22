import { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams, Link, useLocation } from 'react-router-dom';
import { 
  Search, 
  Home, 
  MapPin, 
  Phone, 
  Bed, 
  Bath, 
  Square, 
  Car, 
  Filter,
  X,
  Building2,
  GraduationCap,
  Calendar,
  RefreshCw,
  ExternalLink,
  User,
  Mail,
  MessageSquare,
  DollarSign,
  Percent,
  TrendingDown,
  Award,
  Star,
  Send,
  Menu,
  Heart,
  Share2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface HomeData {
  id: number;
  community: string;
  price: number;
  sqft: number;
  builder: string;
  phone: string;
  stories: string;
  beds: string;
  baths: string;
  garage: string;
  completion: string;
  address: string;
  city: string;
  zipCode: string;
  isd: string;
  elementary: string;
  middle: string;
  highSchool: string;
}

// Agent Contact Information - UPDATE THIS WITH YOUR INFO
const AGENT_INFO = {
  name: "Your Name",
  title: "Real Estate Agent",
  phone: "(713) 555-0123",
  email: "agent@houstonhomes.com",
  photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
  bio: "Helping families find their dream homes in the Houston area for over 10 years. I specialize in new construction and can help you navigate the home buying process with ease.",
  specialties: ["New Construction", "First-Time Buyers", "Relocation", "Investment Properties"],
  awards: ["Top Producer 2024", "5-Star Rated Agent", "Houston Realty Excellence Award"]
};

// Financing Deals by Community
const FINANCING_DEALS: Record<string, { rate: string; incentive: string; expires: string }> = {
  'Riviera Pines - Traditional Series': { rate: '4.99%', incentive: '$10,000 Closing Cost Credit', expires: 'March 31, 2026' },
  'Riviera Pines - Premier Series': { rate: '4.99%', incentive: '$10,000 Closing Cost Credit', expires: 'March 31, 2026' },
  'Santa Fe': { rate: '5.25%', incentive: 'Free Appliance Package', expires: 'April 15, 2026' },
  'Magnolia Springs': { rate: '5.49%', incentive: '$5,000 Builder Incentive', expires: 'March 31, 2026' },
  'Granger Pointe - Traditional Series': { rate: '4.99%', incentive: '$15,000 Design Center Credit', expires: 'April 30, 2026' },
  'Granger Pointe - Premier Series': { rate: '4.99%', incentive: '$15,000 Design Center Credit', expires: 'April 30, 2026' },
  'Sierra Vista Townhomes': { rate: '5.75%', incentive: 'No HOA for 1 Year', expires: 'March 31, 2026' },
  'Indigo': { rate: '5.49%', incentive: 'Free Blinds Throughout', expires: 'April 15, 2026' },
  'Windrose Green': { rate: '4.99%', incentive: '$12,000 Closing Cost Credit', expires: 'March 31, 2026' },
  'Attwater': { rate: '5.25%', incentive: 'Free Smart Home Package', expires: 'April 30, 2026' },
  'Spring Brook Village': { rate: '5.49%', incentive: '$8,000 Design Credit', expires: 'March 31, 2026' },
  'Escondido': { rate: '4.99%', incentive: '$10,000 Builder Credit', expires: 'April 15, 2026' },
  'Sunterra': { rate: '5.25%', incentive: 'Free Refrigerator', expires: 'March 31, 2026' },
  'Dellrose': { rate: '4.99%', incentive: '$15,000 Closing Cost Credit', expires: 'April 30, 2026' },
  'Bridgeland': { rate: '5.49%', incentive: 'Free Window Coverings', expires: 'March 31, 2026' },
  'Meridiana': { rate: '5.25%', incentive: '$7,500 Design Center Credit', expires: 'April 15, 2026' },
  'Wildtree': { rate: '4.99%', incentive: '$10,000 Builder Incentive', expires: 'March 31, 2026' },
  'Jubilee': { rate: '5.75%', incentive: 'Free Washer/Dryer', expires: 'April 30, 2026' },
  'Pomona': { rate: '5.49%', incentive: '$8,000 Closing Cost Credit', expires: 'March 31, 2026' },
  'Valencia': { rate: '5.25%', incentive: 'Free Garage Door Opener', expires: 'April 15, 2026' },
  'Legacy': { rate: '4.99%', incentive: '$12,000 Builder Credit', expires: 'March 31, 2026' },
  'Harvest Green': { rate: '5.49%', incentive: 'Free Sprinkler System', expires: 'April 30, 2026' },
  'Northgrove': { rate: '5.25%', incentive: '$10,000 Design Credit', expires: 'March 31, 2026' },
  'Coastal Point': { rate: '4.99%', incentive: '$15,000 Closing Cost Credit', expires: 'April 15, 2026' },
  'Candela': { rate: '5.49%', incentive: 'Free Blinds Package', expires: 'March 31, 2026' },
  "Woodson's Reserve": { rate: '5.25%', incentive: '$8,000 Builder Incentive', expires: 'April 30, 2026' },
  'Fulshear Lakes': { rate: '4.99%', incentive: '$10,000 Closing Cost Credit', expires: 'March 31, 2026' },
  'Dunham Pointe': { rate: '5.49%', incentive: 'Free Smart Home Package', expires: 'April 15, 2026' },
  'Westland Ranch': { rate: '5.25%', incentive: '$7,500 Design Center Credit', expires: 'March 31, 2026' },
};

// Community-specific images - HIGH QUALITY from builder websites and Zillow
const communityImages: Record<string, string> = {
  // Riviera Pines - Trophy Signature Homes (HIGH QUALITY)
  'Riviera Pines - Traditional Series': 'https://dlqxt4mfnxo6k.cloudfront.net/trophysignaturehomes.com/aHR0cHM6Ly9zMy5hbWF6b25hd3MuY29tL2J1aWxkZXJjbG91ZC84MDJiMmRhNTgyNDdmYjg2MzE4NDgxNWVmMWIyZWU2Mi5qcGVn/webp/1600/1043',
  'Riviera Pines - Premier Series': 'https://photos.zillowstatic.com/fp/2574c57ca9f5a7248d63e03b6f1f0220-cc_ft_1536.jpg',
  'Riviera Pines - Classic Series': 'https://photos.zillowstatic.com/fp/b36c0536a02bbcbec481d89190334e35-cc_ft_1536.jpg',
  
  // Santa Fe - Home Creations (HIGH QUALITY)
  'Santa Fe': 'https://photos.zillowstatic.com/fp/5d61316773b7edd11f0139a6939fbd10-cc_ft_1536.jpg',
  
  // Magnolia Springs (HIGH QUALITY)
  'Magnolia Springs': 'https://nh.rdcpix.com/612c5ac53e26e41861afa022c7bcbe51c-f4266892203od-w640_h480.jpg',
  
  // Granger Pointe
  'Granger Pointe - Traditional Series': 'https://photos.zillowstatic.com/fp/53ff18ea9cab61060e75011e1a005a7d-cc_ft_960.jpg',
  'Granger Pointe - Premier Series': 'https://photos.zillowstatic.com/fp/0404251e24614f20b621f2084201c64c-cc_ft_960.jpg',
  
  // Sierra Vista Townhomes
  'Sierra Vista Townhomes': 'https://nh.rdcpix.com/58b888d9bb512042387b1a79f9e4b072e-f367997161rd-w960_h720.webp',
  
  // Indigo - Highland Homes
  'Indigo': 'https://media.hhomesltd.com/images/185608/HOU-Indigo50s-MATI-CM001_1200x700.jpg',
  
  // Windrose Green
  'Windrose Green': 'https://photos.zillowstatic.com/fp/bab741172b817d3409d1fcc80616ca47-cc_ft_960.jpg',
  
  // Attwater
  'Attwater': 'https://photos.zillowstatic.com/fp/11bcaf243581ea2cffd5036f4f251c9a-cc_ft_1536.jpg',
  
  // Spring Brook Village
  'Spring Brook Village - City Series / Townhome Collection': 'https://photos.zillowstatic.com/fp/360fc4a6e50c26fac21442c75af1aec3-p_c.jpg',
  'Spring Brook Village - Luxe Series / Patio Home Collection': 'https://s29980.pcdn.co/wp-content/uploads/sites/7/2018/08/HOU_SpringBrookVillage-AMN-03_med.jpg',
  
  // Escondido - Coventry Homes
  'Escondido': 'https://media.coventryhomes.com/434/2025/7/9/HOU_Escondido_Kempner_1174_Wandering_Brook_St_12.JPG',
  
  // Windcress
  'Windcress': 'https://www.trulia.com/pictures/thumbs_4/zillowstatic/fp/3f2c6dd708e0d6b1f949b659ea7b6a89-full.webp',
  
  // Cypress Green
  'Cypress Green': 'https://photos.zillowstatic.com/fp/05587c3622a1c0977a9e55bc54e9e86c-cc_ft_960.jpg',
  
  // Pecan Ridge
  'Pecan Ridge': 'https://assets.newestateonly.com/64f8dca7ea26b934b8052bd5/main/fulshear-pecan-ridge-1694031523059.jpeg',
  
  // Sienna - Highland Homes
  'Sienna': 'https://media.hhomesltd.com/images/155190/SiennaPlantation216M-241_orig.jpg',
  
  // Katy Lakes - DRB Homes (HIGH QUALITY)
  'Katy Lakes': 'https://assets.drbhomes.com/ndg-cms-prod-assets/image/1760384724469.jpg',
  
  // Grand Central Park - Drees Homes
  'Grand Central Park': 'https://assetcloud.dreeshomes.com/transform/3f27ed9b-5e70-4231-af2e-ee6b3004cda8/GCP_Entry1-jpg',
  
  // Sunterra - TriCoast/DRB Homes (HIGH QUALITY)
  'Sunterra': 'https://dlqxt4mfnxo6k.cloudfront.net/tricoasthomes.com/aHR0cHM6Ly9zMy5hbWF6b25hd3MuY29tL2J1aWxkZXJjbG91ZC9mODQyZjIxNDY2MGVlMGY2ZWE2Y2U2NDBmZmY5N2U3MS5qcGVn/exact/webp/2000/1300',
  
  // Dellrose - Ashton Woods (HIGH QUALITY)
  'Dellrose': 'https://photos.zillowstatic.com/fp/45149323b5b5b152541325df250e59b2-cc_ft_960.jpg',
  
  // Bridgeland - Coventry Homes
  'Bridgeland': 'https://media.coventryhomes.com/434/2025/2/4/HOU_Bridgeland_Lumberton_10706_Monarch_Butterfuly_Dr_1.JPG',
  'Bridgeland Central': 'https://media.coventryhomes.com/434/2025/2/4/HOU_Bridgeland_Lumberton_10706_Monarch_Butterfuly_Dr_1.JPG',
  'Bridgeland at Creekland Village': 'https://media.coventryhomes.com/434/2025/2/4/HOU_Bridgeland_Lumberton_10706_Monarch_Butterfuly_Dr_1.JPG',
  
  // Meridiana - Perry Homes (HIGH QUALITY)
  'Meridiana': 'https://res.cloudinary.com/perryhomes/image/upload/c_limit,w_3840/f_auto/q_auto/v1/PerryHomes/Texas/Houston/Meridiana/MeridianaCommunity_2048x1534-00?_a=BAVAfVDW0',
  
  // Wildtree - Coventry Homes
  'Wildtree': 'https://media.coventryhomes.com/434/2025/12/16/HOU_Wildtree_Kennedale_4931_Pinestraw_Valley_Way_1.jpg?width=1000&height=666&fit=bounds&ois=f01b526',
  
  // Jubilee
  'Jubilee': 'https://photos.zillowstatic.com/fp/c245103844841f3a4883d0574e7ddbb1-cc_ft_960.jpg',
  
  // Pomona - Hillwood Communities
  'Pomona': 'https://www.hillwoodcommunities.com/wp-content/uploads/2022/08/pomona-footer-mobile.jpg',
  "Pomona 50's": 'https://www.hillwoodcommunities.com/wp-content/uploads/2022/08/pomona-footer-mobile.jpg',
  "Pomona 60's": 'https://www.hillwoodcommunities.com/wp-content/uploads/2022/08/pomona-footer-mobile.jpg',
  
  // Valencia
  'Valencia': 'https://photos.zillowstatic.com/fp/08ab4a2d8fa88ef0fa61c812ddba43f9-cc_ft_960.jpg',
  
  // Legacy
  'Legacy': 'https://s29980.pcdn.co/wp-content/uploads/sites/7/2023/10/Legacy-Entry.jpg',
  
  // Harvest Green
  'Harvest Green': 'https://images.harstatic.com/111600831.png',
  
  // Northgrove - Toll Brothers (HIGH QUALITY)
  'Northgrove': 'https://d1b9sdpix36q7o.cloudfront.net/blog-content/blog/wp-content/uploads/2020/08/2A_CC_RET.jpg',
  
  // Coastal Point
  'Coastal Point': 'https://media.coventryhomes.com/434/2024/10/30/812771_408624_CoastHouse.jpeg?width=1000&height=666&fit=bounds&ois=bfab8e0',
  
  // Candela - Coventry Homes (HIGH QUALITY)
  'Candela': 'https://media.coventryhomes.com/434/2024/10/30/843767_candela_2st_01.jpeg?width=400&height=266&fit=bounds&ois=221157a',
  "Candela 40's": 'https://media.coventryhomes.com/434/2024/10/30/843767_candela_2st_01.jpeg?width=400&height=266&fit=bounds&ois=221157a',
  "Candela 50's": 'https://media.coventryhomes.com/434/2024/10/30/843767_candela_2st_01.jpeg?width=400&height=266&fit=bounds&ois=221157a',
  "Candela 60's": 'https://photos.zillowstatic.com/fp/daa605865f379e73353cafca1e59b3b76bdbbdeb.jpg',
  
  // Woodson's Reserve
  "Woodson's Reserve": 'https://res.cloudinary.com/tph-prod/image/upload/c_fill,w_1800,f_auto,q_80/webres-62_nmidgo.jpg',
  
  // Fulshear Lakes - Perry Homes
  'Fulshear Lakes': 'https://res.cloudinary.com/perryhomes/image/upload/c_fill,h_630,w_1200/FulshearLakes-01_kg1a3s.jpg',
  'Fulshear Lakes Gardens': 'https://res.cloudinary.com/perryhomes/image/upload/c_fill,h_630,w_1200/FulshearLakes-01_kg1a3s.jpg',
  
  // Dunham Pointe - Coventry Homes
  'Dunham Pointe': 'https://media.coventryhomes.com/434/2024/10/30/990933_DunhamPointeMonument.jpeg',
  "Dunham Pointe 50's": 'https://media.coventryhomes.com/434/2024/10/30/990934_DunhamPointe3.jpeg?width=1000&height=666&fit=bounds&ois=b098e25',
  "Dunham Pointe 70's - Sec 15": 'https://media.coventryhomes.com/434/2024/10/30/985793_918654_dunham_70s_low_01.jpeg?width=1000&height=665&fit=bounds&ois=7943324',
  
  // Westland Ranch - DRB Homes (HIGH QUALITY)
  'Westland Ranch': 'https://assets.drbhomes.com/ndg-cms-prod-assets/image/1761761920873.jpg',
};

const builderImages: Record<string, string[]> = {
  // HIGH QUALITY builder images
  'Coventry Homes': ['https://media.coventryhomes.com/434/2024/10/30/843767_candela_2st_01.jpeg?width=1200&height=800&fit=bounds'],
  'Meritage Homes': ['https://www.builderonline.com/wp-content/uploads/sites/2/2025/05/Meritage-Home.jpg'],
  'Empire Homes': ['https://empirehomes.com/wp-content/uploads/2025/06/HoustonAModel_Exterior2_ReserveinMemorial_Sept24-1536x1024.jpg'],
  'Toll Brothers': ['https://d1b9sdpix36q7o.cloudfront.net/blog-content/blog/wp-content/uploads/2020/08/DSC_6795-Edit.jpg'],
  'DRB Homes': ['https://assets.drbhomes.com/ndg-cms-prod-assets/image/1761761920873.jpg'],
  'Home Creations': ['https://media.homecreations.com/4/2022/5/23/Redwood_G.jpg?width=1200&height=774&fit=bounds'],
  'Brohn Homes': ['https://brohnhomes.com/wp-content/uploads/2025/04/Brohn-Homes-Cascade-Model_Front-Exterior.jpg'],
  'McKinley Homes': ['https://ixnjncvz.cdn.imgeng.in/images/img04.jpg'],
  'Sitterle Homes': ['https://sitterlehomes.com/wp-content/uploads/2025/06/DSC06374.jpg'],
  'Terrata Homes': ['https://mss-p-022.sitecorecontenthub.cloud/api/public/content/7d45abfd9b45415db111d4b3d4a07179?v=0b5a0aeb'],
  'Imagination Homes': ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80'],
};

const defaultImages = [
  'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
];

export function getHomeImage(community: string, builder: string, id: number): string {
  if (communityImages[community]) return communityImages[community];
  for (const [commName, imageUrl] of Object.entries(communityImages)) {
    if (community.toLowerCase().includes(commName.toLowerCase()) || 
        commName.toLowerCase().includes(community.toLowerCase())) {
      return imageUrl;
    }
  }
  const images = builderImages[builder] || defaultImages;
  return images[id % images.length];
}

function getFinancingDeal(community: string) {
  if (FINANCING_DEALS[community]) return FINANCING_DEALS[community];
  for (const [commName, deal] of Object.entries(FINANCING_DEALS)) {
    if (community.toLowerCase().includes(commName.toLowerCase()) || 
        commName.toLowerCase().includes(community.toLowerCase())) {
      return deal;
    }
  }
  return null;
}

function formatPrice(price: number): string {
  if (price === 0) return 'TBA';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price);
}

function formatNumber(num: number): string {
  if (num === 0) return 'TBA';
  return new Intl.NumberFormat('en-US').format(num);
}

let globalHomes: HomeData[] = [];
let lastUpdated: Date | null = null;

// Navigation Component
function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About Me', icon: User },
    { path: '/contact', label: 'Contact', icon: Mail },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Home className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">Houston Home Inventory</h1>
              <p className="text-xs text-gray-500">{AGENT_INFO.name}</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  location.pathname === item.path 
                    ? 'text-blue-600' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
            <Button size="sm" asChild>
              <a href={`tel:${AGENT_INFO.phone}`}>
                <Phone className="h-4 w-4 mr-1" />
                Call Now
              </a>
            </Button>
          </nav>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-lg ${
                      location.pathname === item.path 
                        ? 'bg-blue-50 text-blue-600' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
                <Separator />
                <a 
                  href={`tel:${AGENT_INFO.phone}`}
                  className="flex items-center gap-3 p-3 bg-blue-600 text-white rounded-lg"
                >
                  <Phone className="h-5 w-5" />
                  Call {AGENT_INFO.phone}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

// Price Badge Component - Eye Catching
function PriceBadge({ price, size = 'md' }: { price: number; size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  const sizeClasses = {
    sm: 'text-sm px-2 py-0.5',
    md: 'text-base px-3 py-1',
    lg: 'text-xl px-4 py-2',
    xl: 'text-3xl px-6 py-3'
  };

  return (
    <div className={`inline-flex items-center gap-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg ${sizeClasses[size]}`}>
      <DollarSign className={size === 'xl' ? 'h-6 w-6' : size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} />
      {price === 0 ? 'TBA' : new Intl.NumberFormat('en-US').format(price)}
    </div>
  );
}

// Financing Deal Badge
function FinancingBadge({ community, size = 'md' }: { community: string; size?: 'sm' | 'md' | 'lg' }) {
  const deal = getFinancingDeal(community);
  if (!deal) return null;

  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  return (
    <div className={`inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-500 text-white font-semibold rounded-full px-3 py-1 shadow-md ${sizeClasses[size]}`}>
      <TrendingDown className="h-4 w-4" />
      <span>{deal.rate} Rate</span>
      <span className="opacity-75">|</span>
      <span>{deal.incentive}</span>
    </div>
  );
}

// Agent Contact Card
function AgentContactCard({ propertyInfo }: { propertyInfo?: { address?: string; community?: string; price?: number } }) {
  const subject = propertyInfo 
    ? `Inquiry about ${propertyInfo.address || propertyInfo.community}`
    : 'General Inquiry';

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <img 
            src={AGENT_INFO.photo} 
            alt={AGENT_INFO.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-blue-200"
          />
          <div className="flex-1">
            <h4 className="font-bold text-gray-900">{AGENT_INFO.name}</h4>
            <p className="text-sm text-gray-600">{AGENT_INFO.title}</p>
            <div className="flex items-center gap-2 mt-1">
              <a href={`tel:${AGENT_INFO.phone}`} className="text-blue-600 text-sm font-medium hover:underline">
                {AGENT_INFO.phone}
              </a>
            </div>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <Button size="sm" className="flex-1" asChild>
            <a href={`tel:${AGENT_INFO.phone}`}>
              <Phone className="h-4 w-4 mr-1" />
              Call
            </a>
          </Button>
          <Button size="sm" variant="outline" className="flex-1" asChild>
            <Link to={`/contact?subject=${encodeURIComponent(subject)}`}>
              <MessageSquare className="h-4 w-4 mr-1" />
              Message
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

function HomeList() {
  const [homes, setHomes] = useState<HomeData[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedHome, setSelectedHome] = useState<HomeData | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const navigate = useNavigate();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBuilder, setSelectedBuilder] = useState<string>('all');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);
  const [selectedBeds, setSelectedBeds] = useState<string>('all');
  const [selectedCompletion, setSelectedCompletion] = useState<string>('all');

  useEffect(() => {
    if (globalHomes.length > 0) {
      setHomes(globalHomes);
      setLoading(false);
    } else {
      fetch('/homes_data.json')
        .then(res => res.json())
        .then((data: HomeData[]) => {
          globalHomes = data;
          lastUpdated = new Date();
          setHomes(data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error loading homes data:', err);
          setLoading(false);
        });
    }
  }, []);

  const builders = useMemo(() => {
    const unique = new Set(homes.map(h => h.builder).filter(Boolean));
    return Array.from(unique).sort();
  }, [homes]);

  const cities = useMemo(() => {
    const unique = new Set(homes.map(h => h.city).filter(Boolean));
    return Array.from(unique).sort();
  }, [homes]);

  const completionStatuses = useMemo(() => {
    const unique = new Set(homes.map(h => h.completion).filter(Boolean));
    return Array.from(unique).sort();
  }, [homes]);

  const filteredHomes = useMemo(() => {
    return homes.filter(home => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesSearch = 
          home.community.toLowerCase().includes(query) ||
          home.builder.toLowerCase().includes(query) ||
          home.city.toLowerCase().includes(query) ||
          home.address.toLowerCase().includes(query) ||
          home.zipCode.includes(query);
        if (!matchesSearch) return false;
      }
      if (selectedBuilder !== 'all' && home.builder !== selectedBuilder) return false;
      if (selectedCity !== 'all' && home.city !== selectedCity) return false;
      if (home.price > 0 && (home.price < priceRange[0] || home.price > priceRange[1])) return false;
      if (selectedBeds !== 'all') {
        const beds = parseInt(home.beds) || 0;
        if (selectedBeds === '4+' ? beds < 4 : beds !== parseInt(selectedBeds)) return false;
      }
      if (selectedCompletion !== 'all' && home.completion !== selectedCompletion) return false;
      return true;
    });
  }, [homes, searchQuery, selectedBuilder, selectedCity, priceRange, selectedBeds, selectedCompletion]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedBuilder('all');
    setSelectedCity('all');
    setPriceRange([0, 1000000]);
    setSelectedBeds('all');
    setSelectedCompletion('all');
  };

  const hasActiveFilters = 
    searchQuery || 
    selectedBuilder !== 'all' || 
    selectedCity !== 'all' || 
    priceRange[0] > 0 || 
    priceRange[1] < 1000000 ||
    selectedBeds !== 'all' ||
    selectedCompletion !== 'all';

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading homes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Search and Filters */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Search by community, builder, city, or address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <Badge variant="secondary" className="ml-1">Active</Badge>
              )}
            </Button>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Builder</label>
                  <Select value={selectedBuilder} onValueChange={setSelectedBuilder}>
                    <SelectTrigger><SelectValue placeholder="All Builders" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Builders</SelectItem>
                      {builders.map(builder => (
                        <SelectItem key={builder} value={builder}>{builder}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">City</label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger><SelectValue placeholder="All Cities" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Cities</SelectItem>
                      {cities.map(city => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Bedrooms</label>
                  <Select value={selectedBeds} onValueChange={setSelectedBeds}>
                    <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any</SelectItem>
                      <SelectItem value="2">2 Beds</SelectItem>
                      <SelectItem value="3">3 Beds</SelectItem>
                      <SelectItem value="4">4 Beds</SelectItem>
                      <SelectItem value="4+">4+ Beds</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">Availability</label>
                  <Select value={selectedCompletion} onValueChange={setSelectedCompletion}>
                    <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any</SelectItem>
                      {completionStatuses.map(status => (
                        <SelectItem key={status} value={status}>{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium text-gray-700 mb-2 block">
                  Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={(value) => setPriceRange(value as [number, number])}
                  max={1000000}
                  step={10000}
                  className="w-full"
                />
              </div>
              {hasActiveFilters && (
                <div className="mt-4 flex justify-end">
                  <Button variant="ghost" onClick={clearFilters} className="text-sm">
                    <X className="h-4 w-4 mr-1" />
                    Clear all filters
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-gray-600">
          Showing <span className="font-semibold">{filteredHomes.length}</span> of <span className="font-semibold">{homes.length}</span> homes
          {lastUpdated && <span className="text-gray-400 ml-2">• Updated {lastUpdated.toLocaleDateString()}</span>}
        </p>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {filteredHomes.length === 0 ? (
          <div className="text-center py-12">
            <Home className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No homes found</h3>
            <p className="text-gray-500">Try adjusting your filters to see more results.</p>
            {hasActiveFilters && (
              <Button onClick={clearFilters} variant="outline" className="mt-4">
                Clear all filters
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHomes.map((home) => (
              <Card 
                key={home.id} 
                className="overflow-hidden hover:shadow-xl transition-all cursor-pointer group border-2 border-transparent hover:border-blue-200"
                onClick={() => setSelectedHome(home)}
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={getHomeImage(home.community, home.builder, home.id)}
                    alt={home.community}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Eye-catching Price */}
                  <div className="absolute top-3 right-3">
                    <PriceBadge price={home.price} size="lg" />
                  </div>
                  {/* Financing Deal */}
                  {getFinancingDeal(home.community) && (
                    <div className="absolute bottom-3 left-3 right-3">
                      <FinancingBadge community={home.community} size="sm" />
                    </div>
                  )}
                  {/* Availability */}
                  {home.completion && (
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-white/95 text-gray-800 shadow-md">
                        <Calendar className="h-3 w-3 mr-1" />
                        {home.completion}
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg text-gray-900 line-clamp-1 mb-1">
                    {home.community}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3 flex items-center">
                    <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                    {home.city}, TX {home.zipCode}
                  </p>
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {home.beds && (
                      <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                        <Bed className="h-4 w-4 mr-1 text-blue-500" />
                        {home.beds}
                      </div>
                    )}
                    {home.baths && (
                      <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                        <Bath className="h-4 w-4 mr-1 text-blue-500" />
                        {home.baths}
                      </div>
                    )}
                    {home.sqft > 0 && (
                      <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                        <Square className="h-4 w-4 mr-1 text-blue-500" />
                        {formatNumber(home.sqft)}
                      </div>
                    )}
                    {home.garage && (
                      <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                        <Car className="h-4 w-4 mr-1 text-blue-500" />
                        {home.garage}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t">
                    <Badge variant="outline" className="text-xs">{home.builder}</Badge>
                    <span className="text-xs text-gray-400">Click for details</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Home Detail Dialog */}
      <Dialog open={!!selectedHome} onOpenChange={() => setSelectedHome(null)}>
        <DialogContent className="max-w-4xl max-h-[95vh] overflow-hidden p-0">
          {selectedHome && (
            <>
              <div className="relative h-64 sm:h-80">
                <img
                  src={getHomeImage(selectedHome.community, selectedHome.builder, selectedHome.id)}
                  alt={selectedHome.community}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <PriceBadge price={selectedHome.price} size="xl" />
                </div>
                {getFinancingDeal(selectedHome.community) && (
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-2 rounded-lg shadow-lg">
                      <div className="flex items-center gap-2 font-bold">
                        <Percent className="h-5 w-5" />
                        Special Financing Available!
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <ScrollArea className="max-h-[calc(95vh-20rem)]">
                <div className="p-6">
                  <DialogHeader className="mb-4">
                    <DialogTitle className="text-2xl">{selectedHome.community}</DialogTitle>
                    <p className="text-gray-500 flex items-center mt-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      {selectedHome.address}, {selectedHome.city}, TX {selectedHome.zipCode}
                    </p>
                  </DialogHeader>

                  {/* Financing Deal Section */}
                  {getFinancingDeal(selectedHome.community) && (
                    <Alert className="mb-6 bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
                      <Percent className="h-5 w-5 text-amber-600" />
                      <AlertDescription className="ml-2">
                        <div className="font-bold text-amber-800 text-lg">
                          {getFinancingDeal(selectedHome.community)?.rate} Financing Rate
                        </div>
                        <div className="text-amber-700">
                          {getFinancingDeal(selectedHome.community)?.incentive}
                        </div>
                        <div className="text-sm text-amber-600 mt-1">
                          Offer expires: {getFinancingDeal(selectedHome.community)?.expires}
                        </div>
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                      <Bed className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                      <p className="text-sm text-gray-500">Bedrooms</p>
                      <p className="font-bold text-xl">{selectedHome.beds || 'TBA'}</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                      <Bath className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                      <p className="text-sm text-gray-500">Bathrooms</p>
                      <p className="font-bold text-xl">{selectedHome.baths || 'TBA'}</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                      <Square className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                      <p className="text-sm text-gray-500">Sq Ft</p>
                      <p className="font-bold text-xl">{formatNumber(selectedHome.sqft)}</p>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                      <Car className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                      <p className="text-sm text-gray-500">Garage</p>
                      <p className="font-bold text-xl">{selectedHome.garage || 'TBA'}</p>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Building2 className="h-4 w-4 mr-2" />
                        Builder Information
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        <p><span className="text-gray-500">Builder:</span> {selectedHome.builder}</p>
                        <p><span className="text-gray-500">Stories:</span> {selectedHome.stories || 'TBA'}</p>
                        <p><span className="text-gray-500">Completion:</span> {selectedHome.completion || 'TBA'}</p>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <GraduationCap className="h-4 w-4 mr-2" />
                        School Information
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        <p><span className="text-gray-500">School District:</span> {selectedHome.isd || 'N/A'}</p>
                        <p><span className="text-gray-500">Elementary:</span> {selectedHome.elementary || 'N/A'}</p>
                        <p><span className="text-gray-500">Middle School:</span> {selectedHome.middle || 'N/A'}</p>
                        <p><span className="text-gray-500">High School:</span> {selectedHome.highSchool || 'N/A'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Agent Contact */}
                  <div className="mt-6">
                    <AgentContactCard 
                      propertyInfo={{ 
                        address: selectedHome.address, 
                        community: selectedHome.community,
                        price: selectedHome.price 
                      }} 
                    />
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button 
                      variant="outline" 
                      className="flex-1" 
                      onClick={() => navigate(`/community/${encodeURIComponent(selectedHome.community)}`)}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      View Community
                    </Button>
                  </div>
                </div>
              </ScrollArea>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Community Detail Page
function CommunityDetail() {
  const { communityName } = useParams<{ communityName: string }>();
  const [homes, setHomes] = useState<HomeData[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  const decodedCommunity = decodeURIComponent(communityName || '');
  const financingDeal = getFinancingDeal(decodedCommunity);

  useEffect(() => {
    if (globalHomes.length > 0) {
      const communityHomes = globalHomes.filter(h => h.community === decodedCommunity);
      setHomes(communityHomes);
      setLoading(false);
    } else {
      fetch('/homes_data.json')
        .then(res => res.json())
        .then((data: HomeData[]) => {
          globalHomes = data;
          lastUpdated = new Date();
          const communityHomes = data.filter(h => h.community === decodedCommunity);
          setHomes(communityHomes);
          setLoading(false);
        })
        .catch(err => {
          console.error('Error loading homes data:', err);
          setLoading(false);
        });
    }
  }, [decodedCommunity]);

  const communityImage = homes.length > 0 
    ? getHomeImage(homes[0].community, homes[0].builder, homes[0].id)
    : defaultImages[0];

  const builders = [...new Set(homes.map(h => h.builder))];
  const cities = [...new Set(homes.map(h => h.city))];
  const priceRange = homes.length > 0 
    ? { min: Math.min(...homes.map(h => h.price).filter(p => p > 0)), max: Math.max(...homes.map(h => h.price)) }
    : { min: 0, max: 0 };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading community...</p>
        </div>
      </div>
    );
  }

  if (homes.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <Home className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600">No homes found in this community.</p>
          <Button onClick={() => navigate('/')} className="mt-4">
            Back to All Homes
          </Button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Community Hero */}
      <div className="relative h-80 sm:h-96">
        <img
          src={communityImage}
          alt={decodedCommunity}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-bold text-white mb-2">{decodedCommunity}</h2>
            <p className="text-white/90 flex items-center text-lg mb-4">
              <MapPin className="h-5 w-5 mr-2" />
              {cities.join(', ')}, Texas
            </p>
            {financingDeal && (
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-2 rounded-lg shadow-lg">
                <Percent className="h-5 w-5" />
                <span className="font-bold">{financingDeal.rate} Financing</span>
                <span className="opacity-75">|</span>
                <span>{financingDeal.incentive}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Community Stats */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <p className="text-4xl font-bold text-blue-600">{homes.length}</p>
              <p className="text-sm text-gray-600 mt-1">Available Homes</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <p className="text-4xl font-bold text-green-600">{builders.length}</p>
              <p className="text-sm text-gray-600 mt-1">Builders</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-xl">
              <p className="text-4xl font-bold text-purple-600">
                {priceRange.min > 0 ? formatPrice(priceRange.min) : 'TBA'}
              </p>
              <p className="text-sm text-gray-600 mt-1">Starting Price</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-xl">
              <p className="text-4xl font-bold text-orange-600">
                {priceRange.max > 0 ? formatPrice(priceRange.max) : 'TBA'}
              </p>
              <p className="text-sm text-gray-600 mt-1">Max Price</p>
            </div>
          </div>
        </div>
      </div>

      {/* Financing Deal Banner */}
      {financingDeal && (
        <div className="bg-gradient-to-r from-amber-400 to-orange-500">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-white">
                <div className="bg-white/20 p-3 rounded-full">
                  <Award className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Limited Time Financing Offer!</h3>
                  <p className="text-white/90">{financingDeal.rate} rate + {financingDeal.incentive}</p>
                  <p className="text-sm text-white/75">Expires: {financingDeal.expires}</p>
                </div>
              </div>
              <Button size="lg" variant="secondary" className="whitespace-nowrap" asChild>
                <Link to={`/contact?subject=${encodeURIComponent(`Financing inquiry for ${decodedCommunity}`)}`}>
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Ask About This Deal
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Homes */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Available Homes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {homes.map((home) => (
                <Card key={home.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={getHomeImage(home.community, home.builder, home.id)}
                      alt={home.address}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <PriceBadge price={home.price} size="md" />
                    </div>
                    {home.completion && (
                      <div className="absolute top-2 left-2">
                        <Badge className="bg-white/95 text-gray-800 shadow-md">
                          <Calendar className="h-3 w-3 mr-1" />
                          {home.completion}
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-gray-500 mb-2 flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {home.address}
                    </p>
                    <div className="grid grid-cols-4 gap-2 mb-3">
                      {home.beds && (
                        <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          <Bed className="h-4 w-4 mr-1 text-blue-500" />
                          {home.beds}
                        </div>
                      )}
                      {home.baths && (
                        <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          <Bath className="h-4 w-4 mr-1 text-blue-500" />
                          {home.baths}
                        </div>
                      )}
                      {home.sqft > 0 && (
                        <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          <Square className="h-4 w-4 mr-1 text-blue-500" />
                          {formatNumber(home.sqft)}
                        </div>
                      )}
                      {home.garage && (
                        <div className="flex items-center text-sm text-gray-600 bg-gray-50 px-2 py-1 rounded">
                          <Car className="h-4 w-4 mr-1 text-blue-500" />
                          {home.garage}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t">
                      <Badge variant="outline">{home.builder}</Badge>
                      <Button size="sm" asChild>
                        <Link to={`/contact?subject=${encodeURIComponent(`Inquiry about ${home.address} in ${home.community}`)}`}>
                          <MessageSquare className="h-3 w-3 mr-1" />
                          Inquire
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Right Column - Agent & Info */}
          <div className="space-y-6">
            {/* Agent Card */}
            <AgentContactCard propertyInfo={{ community: decodedCommunity }} />

            {/* Builders */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Builders in this Community</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {builders.map(builder => (
                    <Badge key={builder} variant="secondary" className="text-sm px-3 py-1">
                      {builder}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Share */}
            <Card>
              <CardContent className="p-4">
                <Button variant="outline" className="w-full" onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: `${decodedCommunity} - Houston Home Inventory`,
                      url: window.location.href
                    });
                  } else {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  }
                }}>
                  <Share2 className="h-4 w-4 mr-2" />
                  Share This Community
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// About Me Page
function AboutMe() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      {/* Hero Section */}
      <div className="relative h-80 sm:h-96 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="flex items-center gap-8">
            <img 
              src={AGENT_INFO.photo} 
              alt={AGENT_INFO.name}
              className="w-32 h-32 sm:w-48 sm:h-48 rounded-full object-cover border-4 border-white shadow-2xl"
            />
            <div className="text-white">
              <h1 className="text-4xl sm:text-5xl font-bold mb-2">{AGENT_INFO.name}</h1>
              <p className="text-xl text-white/90 mb-4">{AGENT_INFO.title}</p>
              <div className="flex flex-wrap gap-3">
                {AGENT_INFO.awards.map((award, i) => (
                  <Badge key={i} className="bg-white/20 text-white border-0">
                    <Star className="h-3 w-3 mr-1 fill-current" />
                    {award}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">About Me</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-lg leading-relaxed">{AGENT_INFO.bio}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">My Specialties</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {AGENT_INFO.specialties.map((specialty, i) => (
                    <div key={i} className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                      <div className="bg-blue-500 p-2 rounded-full">
                        <Award className="h-5 w-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-800">{specialty}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AgentContactCard />

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Get in Touch</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-500" />
                  <a href={`tel:${AGENT_INFO.phone}`} className="text-gray-700 hover:text-blue-600">
                    {AGENT_INFO.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-500" />
                  <a href={`mailto:${AGENT_INFO.email}`} className="text-gray-700 hover:text-blue-600">
                    {AGENT_INFO.email}
                  </a>
                </div>
                <Button className="w-full" asChild>
                  <Link to="/contact">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Send Message
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Contact Form Page
function ContactForm() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialSubject = searchParams.get('subject') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: initialSubject,
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card className="text-center p-8">
            <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Send className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h2>
            <p className="text-gray-600 mb-6">
              Thank you for reaching out. I'll get back to you within 24 hours.
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="outline" asChild>
                <Link to="/">Back to Homes</Link>
              </Button>
              <Button asChild>
                <a href={`tel:${AGENT_INFO.phone}`}>
                  <Phone className="h-4 w-4 mr-2" />
                  Call Now
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Get in Touch</h1>
          <p className="text-gray-600">I'd love to help you find your dream home. Send me a message!</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                      <Input
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                      <Input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(713) 555-0123"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                    <Input
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Question about a property..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                    <Textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me what you're looking for..."
                    />
                  </div>
                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <AgentContactCard />

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Why Work With Me?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 p-2 rounded-full">
                    <DollarSign className="h-4 w-4 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">Exclusive Deals</p>
                    <p className="text-sm text-gray-500">Access to special financing rates and builder incentives</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 p-2 rounded-full">
                    <Heart className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium">Personalized Service</p>
                    <p className="text-sm text-gray-500">I'll guide you through every step of the process</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-purple-100 p-2 rounded-full">
                    <Award className="h-4 w-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium">Expert Knowledge</p>
                    <p className="text-sm text-gray-500">10+ years of Houston real estate experience</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

// Data Refresh Component
function DataRefresh() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleRefresh = async () => {
    setStatus('loading');
    setMessage('Refreshing data...');
    
    try {
      const response = await fetch('/homes_data.json?t=' + Date.now());
      if (!response.ok) throw new Error('Failed to fetch data');
      
      const data: HomeData[] = await response.json();
      globalHomes = data;
      lastUpdated = new Date();
      
      setStatus('success');
      setMessage(`Data refreshed! Loaded ${data.length} homes.`);
      
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error) {
      setStatus('error');
      setMessage('Failed to refresh data.');
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Button
        onClick={handleRefresh}
        disabled={status === 'loading'}
        variant="outline"
        className="bg-white shadow-lg"
      >
        <RefreshCw className={`h-4 w-4 mr-2 ${status === 'loading' ? 'animate-spin' : ''}`} />
        {status === 'loading' ? 'Refreshing...' : 'Refresh Data'}
      </Button>
      {message && (
        <div className={`mt-2 p-2 rounded text-sm ${
          status === 'success' ? 'bg-green-100 text-green-800' : 
          status === 'error' ? 'bg-red-100 text-red-800' : 
          'bg-blue-100 text-blue-800'
        }`}>
          {message}
        </div>
      )}
    </div>
  );
}

// Main App
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomeList />} />
        <Route path="/community/:communityName" element={<CommunityDetail />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/contact" element={<ContactForm />} />
      </Routes>
      <DataRefresh />
    </Router>
  );
}

export default App;
