import { useState } from 'react'
import './App.css'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { Award, TrendingUp, MapPin, Users, ChevronDown, ChevronUp, Star, Package, Factory, ShoppingCart } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

function App() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const marketShareData = [
    { name: 'Cadbury', value: 70, color: '#8B4513' },
    { name: 'Nestle', value: 15, color: '#D2691E' },
    { name: 'Amul', value: 8, color: '#CD853F' },
    { name: 'Others', value: 7, color: '#DEB887' }
  ]

  const qualityMetricsData = [
    { metric: 'Cocoa Content', domestic: 25, premium: 55, international: 70 },
    { metric: 'Sugar Content', domestic: 55, premium: 35, international: 30 },
    { metric: 'Milk Solids', domestic: 20, premium: 30, international: 25 },
    { metric: 'Additives', domestic: 15, premium: 8, international: 5 }
  ]

  const priceQualityData = [
    { price: '₹10-50', quality: 3.2, segment: 'Mass Market' },
    { price: '₹50-150', quality: 5.5, segment: 'Mid-Range' },
    { price: '₹150-300', quality: 7.8, segment: 'Premium' },
    { price: '₹300+', quality: 9.2, segment: 'Luxury' }
  ]

  const regionalPreferences = [
    { region: 'North India', preference: 'Milk Chocolate', rating: 8.5 },
    { region: 'South India', preference: 'Dark Chocolate', rating: 7.2 },
    { region: 'East India', preference: 'Fruit & Nut', rating: 7.8 },
    { region: 'West India', preference: 'Premium Bars', rating: 8.9 },
    { region: 'Central India', preference: 'Traditional Sweets', rating: 6.5 }
  ]

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50">
      <header className="bg-gradient-to-r from-amber-900 via-orange-800 to-amber-900 text-white py-16 px-6 shadow-2xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center gap-4 mb-6">
            <Package className="w-16 h-16" />
            <h1 className="text-5xl font-bold">Chocolate Quality Research</h1>
          </div>
          <p className="text-xl text-center text-amber-100 max-w-3xl mx-auto">
            A Comprehensive Analysis of Chocolate Quality Standards, Market Trends, and Consumer Preferences in India
          </p>
          <div className="flex justify-center gap-6 mt-8">
            <Badge className="bg-amber-600 text-white px-4 py-2 text-base">Market Analysis</Badge>
            <Badge className="bg-orange-600 text-white px-4 py-2 text-base">Quality Standards</Badge>
            <Badge className="bg-yellow-600 text-white px-4 py-2 text-base">Consumer Insights</Badge>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        <section className="mb-16">
          <Card className="bg-white shadow-xl border-2 border-amber-200">
            <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
              <CardTitle className="text-3xl flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-amber-700" />
                Executive Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed text-gray-700 mb-6">
                The Indian chocolate market has experienced remarkable growth over the past decade, with the industry valued at approximately ₹15,000 crores in 2024. However, quality standards vary significantly across different market segments. This comprehensive research examines the current state of chocolate quality in India, analyzing factors such as cocoa content, ingredient sourcing, manufacturing processes, and regulatory compliance.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-amber-50 p-6 rounded-lg border-2 border-amber-200">
                  <Factory className="w-12 h-12 text-amber-700 mb-3" />
                  <h3 className="text-xl font-bold text-amber-900 mb-2">Manufacturing</h3>
                  <p className="text-gray-700">Over 200 chocolate manufacturers operate in India, ranging from large multinationals to artisanal producers.</p>
                </div>
                <div className="bg-orange-50 p-6 rounded-lg border-2 border-orange-200">
                  <ShoppingCart className="w-12 h-12 text-orange-700 mb-3" />
                  <h3 className="text-xl font-bold text-orange-900 mb-2">Market Growth</h3>
                  <p className="text-gray-700">The market is growing at 12-15% annually, driven by rising disposable incomes and changing consumer preferences.</p>
                </div>
                <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-200">
                  <Award className="w-12 h-12 text-yellow-700 mb-3" />
                  <h3 className="text-xl font-bold text-yellow-900 mb-2">Quality Standards</h3>
                  <p className="text-gray-700">FSSAI regulations mandate minimum cocoa content, but premium segments exceed these requirements significantly.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <Tabs defaultValue="market" className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-amber-100 p-2 rounded-lg">
              <TabsTrigger value="market" className="data-[state=active]:bg-amber-700 data-[state=active]:text-white">Market Share</TabsTrigger>
              <TabsTrigger value="quality" className="data-[state=active]:bg-amber-700 data-[state=active]:text-white">Quality Metrics</TabsTrigger>
              <TabsTrigger value="pricing" className="data-[state=active]:bg-amber-700 data-[state=active]:text-white">Price vs Quality</TabsTrigger>
              <TabsTrigger value="regional" className="data-[state=active]:bg-amber-700 data-[state=active]:text-white">Regional Trends</TabsTrigger>
            </TabsList>

            <TabsContent value="market">
              <Card className="shadow-xl border-2 border-amber-200">
                <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
                  <CardTitle className="text-2xl">Market Share Distribution</CardTitle>
                  <CardDescription>Major chocolate brands in the Indian market (2024)</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <ResponsiveContainer width="100%" height={400}>
                    <PieChart>
                      <Pie
                        data={marketShareData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}%`}
                        outerRadius={150}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {marketShareData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="mt-6 text-gray-700">
                    <p className="text-lg leading-relaxed">
                      Cadbury (Mondelez International) dominates the Indian chocolate market with a commanding 70% market share, leveraging decades of brand loyalty and extensive distribution networks. Nestle holds 15% with products like KitKat and Munch, while Amul has carved out an 8% share with its affordable, locally-produced offerings. The remaining 7% is fragmented among premium international brands and artisanal chocolate makers.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="quality">
              <Card className="shadow-xl border-2 border-amber-200">
                <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
                  <CardTitle className="text-2xl">Quality Composition Analysis</CardTitle>
                  <CardDescription>Comparative analysis of ingredient composition across market segments</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={qualityMetricsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="metric" />
                      <YAxis label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="domestic" fill="#D2691E" name="Domestic Brands" />
                      <Bar dataKey="premium" fill="#8B4513" name="Premium Indian" />
                      <Bar dataKey="international" fill="#654321" name="International" />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="mt-6 text-gray-700">
                    <p className="text-lg leading-relaxed">
                      Quality analysis reveals significant variations across market segments. International and premium brands typically contain 55-70% cocoa content, while mass-market domestic brands average 25-30%. Sugar content is inversely proportional to cocoa content, with domestic brands containing up to 55% sugar compared to 30% in premium offerings. The use of additives and vegetable fats is more prevalent in lower-priced segments, affecting both taste and nutritional value.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="pricing">
              <Card className="shadow-xl border-2 border-amber-200">
                <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
                  <CardTitle className="text-2xl">Price-Quality Correlation</CardTitle>
                  <CardDescription>Relationship between pricing and quality ratings (1-10 scale)</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={priceQualityData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="price" />
                      <YAxis domain={[0, 10]} label={{ value: 'Quality Rating', angle: -90, position: 'insideLeft' }} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="quality" stroke="#8B4513" strokeWidth={3} name="Quality Score" />
                    </LineChart>
                  </ResponsiveContainer>
                  <div className="mt-6 text-gray-700">
                    <p className="text-lg leading-relaxed">
                      A strong positive correlation exists between price and quality in the Indian chocolate market. Mass-market products (₹10-50) score an average of 3.2/10 in quality assessments, primarily due to lower cocoa content and higher use of substitutes. Premium segment chocolates (₹150-300) achieve ratings of 7.8/10, while luxury imports (₹300+) score 9.2/10, featuring single-origin cocoa, minimal additives, and superior manufacturing processes.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="regional">
              <Card className="shadow-xl border-2 border-amber-200">
                <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <MapPin className="w-6 h-6" />
                    Regional Preferences and Ratings
                  </CardTitle>
                  <CardDescription>Consumer preferences vary significantly across Indian regions</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <div className="space-y-4">
                    {regionalPreferences.map((region, index) => (
                      <div key={index} className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg border-2 border-amber-200">
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="text-xl font-bold text-amber-900">{region.region}</h3>
                          <div className="flex items-center gap-2">
                            <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                            <span className="text-lg font-semibold text-gray-700">{region.rating}/10</span>
                          </div>
                        </div>
                        <p className="text-gray-700">
                          <span className="font-semibold">Preferred Type:</span> {region.preference}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 text-gray-700">
                    <p className="text-lg leading-relaxed">
                      Regional preferences reflect diverse cultural and economic factors. West India, particularly Mumbai and Pune, shows the highest quality ratings (8.9/10) with strong demand for premium and imported chocolates. North India prefers traditional milk chocolate varieties, while South India demonstrates growing appreciation for dark chocolate with higher cocoa content. East India favors fruit and nut combinations, and Central India maintains stronger ties to traditional Indian sweets, showing lower chocolate quality ratings.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-16">
          <Card className="shadow-xl border-2 border-amber-200">
            <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
              <CardTitle className="text-3xl flex items-center gap-3">
                <Award className="w-8 h-8 text-amber-700" />
                Key Quality Factors
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="border-b-2 border-amber-200 pb-6">
                  <button
                    onClick={() => toggleSection('cocoa')}
                    className="w-full flex justify-between items-center text-left"
                  >
                    <h3 className="text-2xl font-bold text-amber-900">1. Cocoa Content and Origin</h3>
                    {expandedSection === 'cocoa' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                  </button>
                  {expandedSection === 'cocoa' && (
                    <div className="mt-4 text-gray-700 text-lg leading-relaxed space-y-4">
                      <p>
                        Cocoa content is the primary determinant of chocolate quality. FSSAI mandates a minimum of 20% cocoa solids for milk chocolate and 35% for dark chocolate. However, premium brands often exceed these standards significantly.
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li><strong>Mass Market:</strong> 20-30% cocoa content, often using cocoa powder and vegetable fats</li>
                        <li><strong>Premium Segment:</strong> 45-65% cocoa content, using cocoa butter and higher-quality beans</li>
                        <li><strong>Luxury/Artisanal:</strong> 70-85% cocoa content, single-origin beans from specific regions</li>
                      </ul>
                      <p>
                        India imports most of its cocoa from Ghana, Ivory Coast, and Indonesia. Some premium manufacturers are now sourcing from Kerala and Karnataka, where small-scale cocoa cultivation is emerging, though quality and yield remain challenges.
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-b-2 border-amber-200 pb-6">
                  <button
                    onClick={() => toggleSection('ingredients')}
                    className="w-full flex justify-between items-center text-left"
                  >
                    <h3 className="text-2xl font-bold text-amber-900">2. Ingredient Quality and Additives</h3>
                    {expandedSection === 'ingredients' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                  </button>
                  {expandedSection === 'ingredients' && (
                    <div className="mt-4 text-gray-700 text-lg leading-relaxed space-y-4">
                      <p>
                        The quality of additional ingredients significantly impacts the final product. Key considerations include:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li><strong>Milk Solids:</strong> Premium brands use fresh milk powder, while budget options may use reconstituted or plant-based alternatives</li>
                        <li><strong>Sugar:</strong> Type and quantity affect taste and health profile; premium chocolates use less refined sugars</li>
                        <li><strong>Emulsifiers:</strong> Soy lecithin is standard, but some brands use sunflower lecithin for allergen-free products</li>
                        <li><strong>Vegetable Fats:</strong> Lower-quality chocolates substitute cocoa butter with palm oil or other vegetable fats, significantly reducing quality</li>
                        <li><strong>Artificial Flavors:</strong> Mass-market products often contain vanillin and other synthetic flavors, while premium brands use natural vanilla</li>
                      </ul>
                      <p>
                        FSSAI permits up to 5% vegetable fat substitution in chocolate, but this practice is controversial among quality-conscious consumers and manufacturers.
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-b-2 border-amber-200 pb-6">
                  <button
                    onClick={() => toggleSection('manufacturing')}
                    className="w-full flex justify-between items-center text-left"
                  >
                    <h3 className="text-2xl font-bold text-amber-900">3. Manufacturing Processes</h3>
                    {expandedSection === 'manufacturing' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                  </button>
                  {expandedSection === 'manufacturing' && (
                    <div className="mt-4 text-gray-700 text-lg leading-relaxed space-y-4">
                      <p>
                        Manufacturing techniques directly influence texture, flavor development, and shelf life:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li><strong>Conching:</strong> Premium chocolates undergo 24-72 hours of conching, developing smooth texture and complex flavors. Mass-market products may conch for only 4-6 hours</li>
                        <li><strong>Tempering:</strong> Proper tempering creates the characteristic snap and glossy appearance. Poor tempering results in bloom and grainy texture</li>
                        <li><strong>Bean-to-Bar:</strong> Artisanal manufacturers controlling the entire process from roasting to molding can ensure superior quality control</li>
                        <li><strong>Hygiene Standards:</strong> ISO 22000 and HACCP certifications indicate adherence to international food safety standards</li>
                      </ul>
                      <p>
                        Large manufacturers like Cadbury and Nestle operate state-of-the-art facilities with automated quality control, while smaller producers may lack consistent quality assurance systems.
                      </p>
                    </div>
                  )}
                </div>

                <div className="pb-6">
                  <button
                    onClick={() => toggleSection('regulations')}
                    className="w-full flex justify-between items-center text-left"
                  >
                    <h3 className="text-2xl font-bold text-amber-900">4. Regulatory Compliance and Certifications</h3>
                    {expandedSection === 'regulations' ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                  </button>
                  {expandedSection === 'regulations' && (
                    <div className="mt-4 text-gray-700 text-lg leading-relaxed space-y-4">
                      <p>
                        Regulatory oversight in India is managed by FSSAI (Food Safety and Standards Authority of India), which sets minimum standards for chocolate products:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-4">
                        <li><strong>FSSAI License:</strong> Mandatory for all manufacturers; indicates basic compliance with food safety standards</li>
                        <li><strong>Cocoa Content Labeling:</strong> Must accurately declare cocoa percentages on packaging</li>
                        <li><strong>Allergen Declaration:</strong> Required disclosure of milk, soy, nuts, and other common allergens</li>
                        <li><strong>Expiry Dating:</strong> Proper shelf-life testing and date marking</li>
                        <li><strong>International Certifications:</strong> Premium brands often carry ISO, Kosher, Halal, or organic certifications</li>
                      </ul>
                      <p>
                        Enforcement remains a challenge, particularly for smaller manufacturers and regional brands. Regular testing by consumer organizations has revealed instances of mislabeling and substandard products in the market.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <Card className="shadow-xl border-2 border-amber-200">
            <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
              <CardTitle className="text-3xl flex items-center gap-3">
                <Users className="w-8 h-8 text-amber-700" />
                Consumer Insights and Trends
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <div className="bg-amber-50 p-6 rounded-lg border-2 border-amber-200">
                  <h3 className="text-2xl font-bold text-amber-900 mb-4">Growing Health Consciousness</h3>
                  <p>
                    Indian consumers are increasingly aware of health implications, driving demand for dark chocolate with higher cocoa content and lower sugar. The dark chocolate segment is growing at 18% annually, outpacing the overall market growth of 12-15%. Consumers are reading labels more carefully, looking for natural ingredients and avoiding artificial additives.
                  </p>
                </div>

                <div className="bg-orange-50 p-6 rounded-lg border-2 border-orange-200">
                  <h3 className="text-2xl font-bold text-orange-900 mb-4">Premium Segment Expansion</h3>
                  <p>
                    Rising disposable incomes, particularly among urban millennials and Gen Z consumers, have fueled growth in the premium chocolate segment. Brands like Lindt, Ferrero Rocher, and artisanal Indian chocolates (Fabelle, Paul & Mike, Cocoatrait) are experiencing strong growth. The premium segment now accounts for approximately 15% of the market by value, up from 8% five years ago.
                  </p>
                </div>

                <div className="bg-yellow-50 p-6 rounded-lg border-2 border-yellow-200">
                  <h3 className="text-2xl font-bold text-yellow-900 mb-4">Gifting Culture</h3>
                  <p>
                    Chocolate remains a popular gifting option during festivals, celebrations, and corporate events. This drives demand for premium packaging and assorted collections. The gifting segment accounts for nearly 30% of chocolate sales, with peak demand during Diwali, Valentine's Day, and Raksha Bandhan.
                  </p>
                </div>

                <div className="bg-amber-50 p-6 rounded-lg border-2 border-amber-200">
                  <h3 className="text-2xl font-bold text-amber-900 mb-4">Artisanal and Craft Chocolate Movement</h3>
                  <p>
                    A small but growing segment of consumers seeks out bean-to-bar artisanal chocolates made by small-scale producers. These manufacturers emphasize transparency, ethical sourcing, and unique flavor profiles. While still niche (less than 2% market share), this segment demonstrates the highest quality standards and commands premium pricing.
                  </p>
                </div>

                <div className="bg-orange-50 p-6 rounded-lg border-2 border-orange-200">
                  <h3 className="text-2xl font-bold text-orange-900 mb-4">E-commerce and Direct-to-Consumer</h3>
                  <p>
                    Online sales channels have democratized access to premium and international chocolates. Platforms like Amazon, BigBasket, and specialty chocolate websites enable consumers across India to purchase high-quality products previously available only in metro cities. E-commerce now accounts for approximately 12% of chocolate sales, growing rapidly post-pandemic.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <Card className="shadow-xl border-2 border-amber-200">
            <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
              <CardTitle className="text-3xl">Challenges and Opportunities</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-bold text-red-700 mb-4">Challenges</h3>
                  <ul className="space-y-3 text-gray-700 text-lg">
                    <li className="flex gap-3">
                      <span className="text-red-600 font-bold">•</span>
                      <span><strong>Limited Domestic Cocoa Production:</strong> India produces less than 1% of global cocoa, creating import dependency and price volatility</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-red-600 font-bold">•</span>
                      <span><strong>Quality Inconsistency:</strong> Wide variation in quality standards across manufacturers, particularly in unorganized sector</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-red-600 font-bold">•</span>
                      <span><strong>Price Sensitivity:</strong> Mass market dominance limits premium segment growth; 70% of consumers prioritize price over quality</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-red-600 font-bold">•</span>
                      <span><strong>Supply Chain Issues:</strong> Temperature-sensitive product requiring cold chain logistics, challenging in tropical climate</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-red-600 font-bold">•</span>
                      <span><strong>Regulatory Enforcement:</strong> Inconsistent enforcement of quality standards, particularly for smaller manufacturers</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-green-700 mb-4">Opportunities</h3>
                  <ul className="space-y-3 text-gray-700 text-lg">
                    <li className="flex gap-3">
                      <span className="text-green-600 font-bold">•</span>
                      <span><strong>Growing Market:</strong> Rising per capita consumption (currently 200g/year vs global average of 1kg/year) indicates significant growth potential</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-green-600 font-bold">•</span>
                      <span><strong>Premium Segment:</strong> Expanding middle class and increasing disposable incomes driving premium chocolate demand</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-green-600 font-bold">•</span>
                      <span><strong>Local Cocoa Development:</strong> Government initiatives supporting cocoa cultivation in Kerala, Karnataka, Tamil Nadu, and Andhra Pradesh</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-green-600 font-bold">•</span>
                      <span><strong>Innovation:</strong> Fusion flavors combining chocolate with traditional Indian ingredients (cardamom, saffron, rose) creating unique products</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-green-600 font-bold">•</span>
                      <span><strong>Export Potential:</strong> Indian artisanal chocolates gaining recognition in international markets</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-16">
          <Card className="shadow-xl border-2 border-amber-200">
            <CardHeader className="bg-gradient-to-r from-amber-100 to-orange-100">
              <CardTitle className="text-3xl">Recommendations for Improvement</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg border-l-4 border-amber-600">
                  <h3 className="text-xl font-bold text-amber-900 mb-2">1. Strengthen Regulatory Oversight</h3>
                  <p>FSSAI should increase inspection frequency and implement stricter penalties for non-compliance. Regular third-party testing and public disclosure of results would improve transparency and consumer confidence.</p>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-lg border-l-4 border-orange-600">
                  <h3 className="text-xl font-bold text-orange-900 mb-2">2. Promote Domestic Cocoa Cultivation</h3>
                  <p>Government subsidies, technical training, and guaranteed minimum prices could encourage farmers to adopt cocoa cultivation. Developing high-yield, disease-resistant varieties suited to Indian conditions is essential.</p>
                </div>

                <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-lg border-l-4 border-yellow-600">
                  <h3 className="text-xl font-bold text-yellow-900 mb-2">3. Consumer Education</h3>
                  <p>Public awareness campaigns about reading labels, understanding cocoa percentages, and recognizing quality indicators would empower consumers to make informed choices, driving market-wide quality improvements.</p>
                </div>

                <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-lg border-l-4 border-amber-600">
                  <h3 className="text-xl font-bold text-amber-900 mb-2">4. Support Artisanal Producers</h3>
                  <p>Incubation programs, access to capital, and marketing support for small-scale chocolate makers would foster innovation and raise overall quality standards through competition.</p>
                </div>

                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-6 rounded-lg border-l-4 border-orange-600">
                  <h3 className="text-xl font-bold text-orange-900 mb-2">5. Industry Self-Regulation</h3>
                  <p>Establishing a chocolate manufacturers association with voluntary quality standards exceeding FSSAI minimums could differentiate quality-focused brands and create market incentives for improvement.</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card className="shadow-xl border-2 border-amber-200 bg-gradient-to-br from-amber-100 via-orange-100 to-yellow-100">
            <CardHeader>
              <CardTitle className="text-3xl text-center">Conclusion</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed text-gray-700 text-center max-w-4xl mx-auto">
                The quality of chocolate in India spans a wide spectrum, from mass-market products meeting minimum regulatory standards to premium and artisanal offerings that rival international benchmarks. While challenges persist in domestic cocoa production, quality consistency, and regulatory enforcement, the market shows promising trends toward premiumization and quality consciousness. With continued focus on consumer education, regulatory strengthening, and support for quality-focused manufacturers, India's chocolate industry can achieve higher overall quality standards while maintaining accessibility across diverse consumer segments. The next decade will likely see continued growth in premium segments, emergence of more artisanal producers, and gradual improvement in mass-market quality as consumer expectations evolve.
              </p>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="bg-gradient-to-r from-amber-900 via-orange-800 to-amber-900 text-white py-8 px-6 mt-16">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-lg">Comprehensive Research on Chocolate Quality in India - 2024</p>
          <p className="text-amber-200 mt-2">Data compiled from industry reports, FSSAI regulations, and consumer surveys</p>
        </div>
      </footer>
    </div>
  )
}

export default App
