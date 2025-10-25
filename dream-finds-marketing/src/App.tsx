import { useState } from 'react'
import { Search, TrendingUp, Users, Award, Mail, Phone, MapPin, ChevronRight, Star, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for your interest! We will contact you soon.')
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white sticky top-0 z-50 shadow-lg">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold">DREAM FINDS COMPANY</div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-blue-200 transition">Home</a>
              <a href="#services" className="hover:text-blue-200 transition">Services</a>
              <a href="#about" className="hover:text-blue-200 transition">About</a>
              <a href="#testimonials" className="hover:text-blue-200 transition">Testimonials</a>
              <a href="#contact" className="hover:text-blue-200 transition">Contact</a>
            </div>
            <Button className="bg-white text-blue-600 hover:bg-blue-50">Get Started</Button>
          </div>
        </nav>
      </header>

      <section id="home" className="relative bg-gradient-to-br from-blue-50 to-purple-50 py-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">
                Transform Your Digital Presence
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                We help businesses discover their dream marketing solutions. From strategy to execution, 
                we deliver results that exceed expectations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg">
                  Start Your Journey <ChevronRight className="ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg">
                  View Our Work
                </Button>
              </div>
              <div className="mt-12 grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-gray-600">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">98%</div>
                  <div className="text-gray-600">Success Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">50+</div>
                  <div className="text-gray-600">Awards Won</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/images/hero-marketing.jpg" 
                alt="Digital marketing team collaborating on strategy"
                className="rounded-lg shadow-2xl w-full h-auto"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x400/4F46E5/FFFFFF/png?text=Digital+Marketing'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive digital marketing solutions tailored to your business needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Search className="text-blue-600" size={24} />
                </div>
                <CardTitle>SEO Optimization</CardTitle>
                <CardDescription>
                  Boost your search rankings and drive organic traffic to your website
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Keyword research and analysis</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">On-page and technical SEO</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Link building strategies</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="text-purple-600" size={24} />
                </div>
                <CardTitle>Social Media Marketing</CardTitle>
                <CardDescription>
                  Engage your audience and build a strong brand presence across platforms
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Content creation and curation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Community management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Paid social advertising</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-green-600" size={24} />
                </div>
                <CardTitle>Content Marketing</CardTitle>
                <CardDescription>
                  Create compelling content that resonates with your target audience
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Blog writing and strategy</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Video and visual content</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Email marketing campaigns</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Award className="text-orange-600" size={24} />
                </div>
                <CardTitle>Brand Strategy</CardTitle>
                <CardDescription>
                  Develop a powerful brand identity that stands out in the market
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Brand positioning and messaging</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Visual identity design</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Brand guidelines development</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="text-red-600" size={24} />
                </div>
                <CardTitle>PPC Advertising</CardTitle>
                <CardDescription>
                  Maximize ROI with targeted pay-per-click advertising campaigns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Google Ads management</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Display advertising</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Conversion optimization</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="text-indigo-600" size={24} />
                </div>
                <CardTitle>Analytics & Reporting</CardTitle>
                <CardDescription>
                  Data-driven insights to measure and improve your marketing performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Performance tracking</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Custom dashboards</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="text-green-500 mr-2 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700">Monthly reporting</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/team-collaboration.jpg" 
                alt="Marketing team working together on creative campaigns"
                className="rounded-lg shadow-xl w-full h-auto"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/600x400/7C3AED/FFFFFF/png?text=Our+Team'
                }}
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">About Dream Finds Company</h2>
              <p className="text-lg text-gray-700 mb-4">
                Founded with a vision to revolutionize digital marketing, Dream Finds Company has been 
                helping businesses achieve their marketing dreams for over a decade. Our team of experts 
                combines creativity with data-driven strategies to deliver exceptional results.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                We believe in building long-term partnerships with our clients, understanding their unique 
                challenges, and crafting customized solutions that drive real business growth. Our approach 
                is transparent, collaborative, and focused on your success.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="text-3xl font-bold text-blue-600 mb-2">10+</div>
                  <div className="text-gray-700">Years Experience</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="text-3xl font-bold text-blue-600 mb-2">100+</div>
                  <div className="text-gray-700">Team Members</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="text-3xl font-bold text-blue-600 mb-2">25+</div>
                  <div className="text-gray-700">Countries Served</div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow">
                  <div className="text-3xl font-bold text-blue-600 mb-2">$50M+</div>
                  <div className="text-gray-700">Revenue Generated</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from businesses we've helped succeed
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-blue-50 to-white">
              <CardHeader>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                  ))}
                </div>
                <CardDescription className="text-gray-700 text-base">
                  "Dream Finds Company transformed our online presence completely. Our website traffic 
                  increased by 300% and our conversion rates doubled within six months. Their team is 
                  professional, responsive, and truly understands digital marketing."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="font-semibold text-gray-900">Sarah Johnson</div>
                <div className="text-gray-600">CEO, TechStart Inc.</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-white">
              <CardHeader>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                  ))}
                </div>
                <CardDescription className="text-gray-700 text-base">
                  "Working with Dream Finds has been a game-changer for our business. Their SEO strategies 
                  helped us rank #1 for our most important keywords, and their content marketing has 
                  established us as industry leaders."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="font-semibold text-gray-900">Michael Chen</div>
                <div className="text-gray-600">Marketing Director, GrowthCo</div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-50 to-white">
              <CardHeader>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={20} />
                  ))}
                </div>
                <CardDescription className="text-gray-700 text-base">
                  "The ROI we've seen from our partnership with Dream Finds is incredible. Their PPC 
                  campaigns are highly targeted and cost-effective. We've reduced our customer acquisition 
                  cost by 40% while increasing lead quality."
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="font-semibold text-gray-900">Emily Rodriguez</div>
                <div className="text-gray-600">Founder, Bright Solutions</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Find Your Dream Marketing Solution?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help your business grow and achieve its marketing goals
          </p>
          <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 text-lg">
            Schedule a Free Consultation
          </Button>
        </div>
      </section>

      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Get In Touch</h2>
              <p className="text-lg text-gray-700 mb-8">
                Have a question or ready to start your digital marketing journey? We'd love to hear from you.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Email Us</div>
                    <div className="text-gray-700">contact@dreamfinds.com</div>
                    <div className="text-gray-700">support@dreamfinds.com</div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Call Us</div>
                    <div className="text-gray-700">+1 (555) 123-4567</div>
                    <div className="text-gray-700">Mon-Fri, 9am-6pm EST</div>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="text-green-600" size={24} />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">Visit Us</div>
                    <div className="text-gray-700">123 Marketing Street</div>
                    <div className="text-gray-700">New York, NY 10001</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Send Us a Message</CardTitle>
                  <CardDescription>Fill out the form below and we'll get back to you within 24 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Input 
                        placeholder="Your Name" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Input 
                        type="email" 
                        placeholder="Your Email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <Input 
                        placeholder="Company Name" 
                        value={formData.company}
                        onChange={(e) => setFormData({...formData, company: e.target.value})}
                      />
                    </div>
                    <div>
                      <Textarea 
                        placeholder="Tell us about your project..." 
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold mb-4">DREAM FINDS</div>
              <p className="text-gray-400">
                Your partner in digital marketing excellence
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">SEO Optimization</a></li>
                <li><a href="#" className="hover:text-white transition">Social Media</a></li>
                <li><a href="#" className="hover:text-white transition">Content Marketing</a></li>
                <li><a href="#" className="hover:text-white transition">PPC Advertising</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Dream Finds Company. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
