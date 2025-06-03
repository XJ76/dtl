import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Send, TruckIcon, ShipIcon, PackageIcon, WarehouseIcon } from "lucide-react"

export default function QuotePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="fixed bottom-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1586528116493-ce4c9c05ddbe?auto=format&fit=crop&q=80&w=1920"
            alt="Quote Request Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/80 dark:bg-background/90" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Request a Quote</h1>
            <p className="text-xl text-muted-foreground">
              Fill out the form below to receive a detailed quote for your logistics needs.
            </p>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Tabs defaultValue="transport" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-8">
                <TabsTrigger value="transport" className="flex flex-col py-3">
                  <TruckIcon className="h-5 w-5 mb-1" />
                  <span>Transport</span>
                </TabsTrigger>
                <TabsTrigger value="freight" className="flex flex-col py-3">
                  <ShipIcon className="h-5 w-5 mb-1" />
                  <span>Freight</span>
                </TabsTrigger>
                <TabsTrigger value="project" className="flex flex-col py-3">
                  <PackageIcon className="h-5 w-5 mb-1" />
                  <span>Project Cargo</span>
                </TabsTrigger>
                <TabsTrigger value="warehousing" className="flex flex-col py-3">
                  <WarehouseIcon className="h-5 w-5 mb-1" />
                  <span>Warehousing</span>
                </TabsTrigger>
              </TabsList>

              {/* Transport Quote Form */}
              <TabsContent value="transport">
                <Card>
                  <CardHeader>
                    <CardTitle>Transport Solutions Quote</CardTitle>
                    <CardDescription>
                      Request a quote for our comprehensive transport services across Sub-Saharan Africa.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="company">Company Name</Label>
                            <Input id="company" placeholder="Your Company Ltd" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" placeholder="john@example.com" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone</Label>
                            <Input id="phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Transport Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="origin">Origin</Label>
                            <Input id="origin" placeholder="City, Country" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="destination">Destination</Label>
                            <Input id="destination" placeholder="City, Country" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="cargo-type">Cargo Type</Label>
                            <Select>
                              <SelectTrigger id="cargo-type">
                                <SelectValue placeholder="Select cargo type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="general">General Cargo</SelectItem>
                                <SelectItem value="hazardous">Hazardous Materials</SelectItem>
                                <SelectItem value="perishable">Perishable Goods</SelectItem>
                                <SelectItem value="fragile">Fragile Items</SelectItem>
                                <SelectItem value="oversized">Oversized Cargo</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="transport-type">Transport Type</Label>
                            <Select>
                              <SelectTrigger id="transport-type">
                                <SelectValue placeholder="Select transport type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="road">Road Transport</SelectItem>
                                <SelectItem value="rail">Rail Transport</SelectItem>
                                <SelectItem value="multimodal">Multimodal Transport</SelectItem>
                                <SelectItem value="specialized">Specialized Transport</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="weight">Weight (kg)</Label>
                            <Input id="weight" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="volume">Volume (m³)</Label>
                            <Input id="volume" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="pieces">Number of Pieces</Label>
                            <Input id="pieces" type="number" placeholder="0" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="special-requirements">Special Requirements</Label>
                          <Textarea
                            id="special-requirements"
                            placeholder="Please specify any special requirements or additional information..."
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Additional Services</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox id="tracking" />
                            <Label htmlFor="tracking">Real-time Tracking</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="insurance" />
                            <Label htmlFor="insurance">Cargo Insurance</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="customs" />
                            <Label htmlFor="customs">Customs Clearance</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="loading" />
                            <Label htmlFor="loading">Loading/Unloading Services</Label>
                          </div>
                        </div>
                      </div>

                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Submit Quote Request <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Freight Quote Form */}
              <TabsContent value="freight">
                <Card>
                  <CardHeader>
                    <CardTitle>International Freight Quote</CardTitle>
                    <CardDescription>
                      Request a quote for our international freight forwarding services.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-name">Full Name</Label>
                            <Input id="freight-name" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-company">Company Name</Label>
                            <Input id="freight-company" placeholder="Your Company Ltd" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-email">Email</Label>
                            <Input id="freight-email" type="email" placeholder="john@example.com" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-phone">Phone</Label>
                            <Input id="freight-phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Shipment Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-origin">Origin</Label>
                            <Input id="freight-origin" placeholder="City, Country" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-destination">Destination</Label>
                            <Input id="freight-destination" placeholder="City, Country" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-type">Freight Type</Label>
                            <Select>
                              <SelectTrigger id="freight-type">
                                <SelectValue placeholder="Select freight type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="air">Air Freight</SelectItem>
                                <SelectItem value="sea">Sea Freight</SelectItem>
                                <SelectItem value="road">Road Freight</SelectItem>
                                <SelectItem value="rail">Rail Freight</SelectItem>
                                <SelectItem value="multimodal">Multimodal</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="incoterm">Incoterm</Label>
                            <Select>
                              <SelectTrigger id="incoterm">
                                <SelectValue placeholder="Select incoterm" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="exw">EXW (Ex Works)</SelectItem>
                                <SelectItem value="fob">FOB (Free on Board)</SelectItem>
                                <SelectItem value="cif">CIF (Cost, Insurance & Freight)</SelectItem>
                                <SelectItem value="dap">DAP (Delivered at Place)</SelectItem>
                                <SelectItem value="ddp">DDP (Delivered Duty Paid)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-weight">Weight (kg)</Label>
                            <Input id="freight-weight" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-volume">Volume (m³)</Label>
                            <Input id="freight-volume" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-value">Cargo Value (USD)</Label>
                            <Input id="freight-value" type="number" placeholder="0.00" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="freight-description">Cargo Description</Label>
                          <Textarea
                            id="freight-description"
                            placeholder="Please provide a detailed description of your cargo..."
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Additional Services</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox id="freight-insurance" />
                            <Label htmlFor="freight-insurance">Cargo Insurance</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="freight-customs" />
                            <Label htmlFor="freight-customs">Customs Clearance</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="freight-packing" />
                            <Label htmlFor="freight-packing">Packing Services</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="freight-warehousing" />
                            <Label htmlFor="freight-warehousing">Warehousing</Label>
                          </div>
                        </div>
                      </div>

                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Submit Quote Request <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Project Cargo Quote Form */}
              <TabsContent value="project">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Cargo Quote</CardTitle>
                    <CardDescription>
                      Request a quote for our specialized project cargo and heavy lift services.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-name">Full Name</Label>
                            <Input id="project-name" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-company">Company Name</Label>
                            <Input id="project-company" placeholder="Your Company Ltd" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-email">Email</Label>
                            <Input id="project-email" type="email" placeholder="john@example.com" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-phone">Phone</Label>
                            <Input id="project-phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Project Details</h3>
                        <div className="space-y-2">
                          <Label htmlFor="project-title">Project Title</Label>
                          <Input id="project-title" placeholder="e.g., Mining Equipment Transport" required />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-origin">Origin</Label>
                            <Input id="project-origin" placeholder="City, Country" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-destination">Destination</Label>
                            <Input id="project-destination" placeholder="City, Country" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-start">Estimated Start Date</Label>
                            <Input id="project-start" type="date" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-completion">Required Completion Date</Label>
                            <Input id="project-completion" type="date" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="project-description">Project Description</Label>
                          <Textarea
                            id="project-description"
                            placeholder="Please provide details about your project cargo requirements..."
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Cargo Specifications</h3>
                        <div className="space-y-2">
                          <Label htmlFor="cargo-description">Cargo Description</Label>
                          <Textarea
                            id="cargo-description"
                            placeholder="Please describe the type of cargo (e.g., industrial equipment, construction machinery)..."
                            rows={2}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="cargo-dimensions">Dimensions (L×W×H in m)</Label>
                            <Input id="cargo-dimensions" placeholder="e.g., 12×3×4" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cargo-weight">Weight (tons)</Label>
                            <Input id="cargo-weight" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cargo-pieces">Number of Pieces</Label>
                            <Input id="cargo-pieces" type="number" placeholder="0" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="special-handling">Special Handling Requirements</Label>
                          <Textarea
                            id="special-handling"
                            placeholder="Please specify any special handling requirements..."
                            rows={2}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Additional Services</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox id="route-survey" />
                            <Label htmlFor="route-survey">Route Survey</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="engineering" />
                            <Label htmlFor="engineering">Engineering Support</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="permits" />
                            <Label htmlFor="permits">Permits & Escorts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="installation" />
                            <Label htmlFor="installation">Installation Support</Label>
                          </div>
                        </div>
                      </div>

                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Submit Project Quote Request <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Warehousing Quote Form */}
              <TabsContent value="warehousing">
                <Card>
                  <CardHeader>
                    <CardTitle>Warehousing Services Quote</CardTitle>
                    <CardDescription>
                      Request a quote for our comprehensive warehousing and distribution services.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-6">
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-name">Full Name</Label>
                            <Input id="warehouse-name" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-company">Company Name</Label>
                            <Input id="warehouse-company" placeholder="Your Company Ltd" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-email">Email</Label>
                            <Input id="warehouse-email" type="email" placeholder="john@example.com" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-phone">Phone</Label>
                            <Input id="warehouse-phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Warehousing Requirements</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-location">Preferred Location</Label>
                            <Input id="warehouse-location" placeholder="City, Country" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-type">Warehouse Type</Label>
                            <Select>
                              <SelectTrigger id="warehouse-type">
                                <SelectValue placeholder="Select warehouse type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="general">General Storage</SelectItem>
                                <SelectItem value="temperature">Temperature Controlled</SelectItem>
                                <SelectItem value="bonded">Bonded Warehouse</SelectItem>
                                <SelectItem value="distribution">Distribution Center</SelectItem>
                                <SelectItem value="specialized">Specialized Storage</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="space-required">Space Required (m²)</Label>
                            <Input id="space-required" type="number" placeholder="0" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="storage-duration">Storage Duration</Label>
                            <Select>
                              <SelectTrigger id="storage-duration">
                                <SelectValue placeholder="Select duration" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="short">Short-term (less than 3 months)</SelectItem>
                                <SelectItem value="medium">Medium-term (3-12 months)</SelectItem>
                                <SelectItem value="long">Long-term (more than 12 months)</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="start-date">Start Date</Label>
                            <Input id="start-date" type="date" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="goods-description">Goods Description</Label>
                          <Textarea
                            id="goods-description"
                            placeholder="Please describe the type of goods to be stored..."
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Additional Services</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox id="inventory" />
                            <Label htmlFor="inventory">Inventory Management</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="picking" />
                            <Label htmlFor="picking">Order Picking & Packing</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="distribution" />
                            <Label htmlFor="distribution">Distribution Services</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="value-added" />
                            <Label htmlFor="value-added">Value-Added Services (Labeling, Kitting, etc.)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox id="customs-bonded" />
                            <Label htmlFor="customs-bonded">Customs Bonded Storage</Label>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="additional-requirements">Additional Requirements</Label>
                        <Textarea
                          id="additional-requirements"
                          placeholder="Please specify any additional requirements or information..."
                          rows={3}
                        />
                      </div>

                      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                        Submit Warehousing Quote Request <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
