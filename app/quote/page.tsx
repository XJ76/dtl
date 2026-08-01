"use client"

import { useState, type FormEvent } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import PageHero from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Send, TruckIcon, ShipIcon, PackageIcon, WarehouseIcon } from "lucide-react"
import { postForm, FormsApiError } from "@/lib/forms-api"

export default function QuotePage() {
  const [quoteSending, setQuoteSending] = useState<string | null>(null)

  const [tCargoType, setTCargoType] = useState("")
  const [tTransportType, setTTransportType] = useState("")
  const [tExtras, setTExtras] = useState({
    tracking: false,
    insurance: false,
    customs: false,
    loading: false,
  })

  const [fFreightType, setFFreightType] = useState("")
  const [fIncoterm, setFIncoterm] = useState("")
  const [fExtras, setFExtras] = useState({
    insurance: false,
    customs: false,
    packing: false,
    warehousing: false,
  })

  const [pExtras, setPExtras] = useState({
    routeSurvey: false,
    engineering: false,
    permits: false,
    installation: false,
  })

  const [wType, setWType] = useState("")
  const [wDuration, setWDuration] = useState("")
  const [wExtras, setWExtras] = useState({
    inventory: false,
    picking: false,
    distribution: false,
    valueAdded: false,
    customsBonded: false,
  })

  async function handleQuoteSubmit(
    kind: "transport" | "freight" | "project" | "warehousing",
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault()
    setQuoteSending(kind)
    try {
      const data = Object.fromEntries(new FormData(e.currentTarget).entries())
      await postForm("/forms/quote", { kind, data })
      alert("Thank you. We have received your quote request and will respond soon.")
    } catch (err) {
      alert(
        err instanceof FormsApiError
          ? err.message
          : "Could not submit your request. Please try again or email info@dtlinternational.co.za."
      )
    } finally {
      setQuoteSending(null)
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <PageHero
        title="Request a Quote"
        description="Fill out the form below to receive a detailed quote for your logistics needs."
        image="https://images.unsplash.com/photo-1586528116493-ce4c9c05ddbe?auto=format&fit=crop&q=80&w=1920"
        imageAlt="Quote Request Background"
      />

      {/* Quote Form Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-primary text-xs font-semibold tracking-[0.2em] uppercase mb-3">Get a Quote</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">Select Your Service</h2>
            </div>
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
                    <form className="space-y-6" onSubmit={(e) => handleQuoteSubmit("transport", e)}>
                      <input type="hidden" name="cargoType" value={tCargoType} />
                      <input type="hidden" name="transportMode" value={tTransportType} />
                      <input type="hidden" name="extra_realTimeTracking" value={tExtras.tracking ? "yes" : "no"} />
                      <input type="hidden" name="extra_cargoInsurance" value={tExtras.insurance ? "yes" : "no"} />
                      <input type="hidden" name="extra_customsClearance" value={tExtras.customs ? "yes" : "no"} />
                      <input type="hidden" name="extra_loadingUnloading" value={tExtras.loading ? "yes" : "no"} />
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="transport-name">Full Name</Label>
                            <Input id="transport-name" name="fullName" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="transport-company">Company Name</Label>
                            <Input id="transport-company" name="company" placeholder="Your Company Ltd" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="transport-email">Email</Label>
                            <Input
                              id="transport-email"
                              name="email"
                              type="email"
                              placeholder="john@example.com"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="transport-phone">Phone</Label>
                            <Input id="transport-phone" name="phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Transport Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="transport-origin">Origin</Label>
                            <Input id="transport-origin" name="origin" placeholder="City, Country" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="transport-destination">Destination</Label>
                            <Input id="transport-destination" name="destination" placeholder="City, Country" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="cargo-type">Cargo Type</Label>
                            <Select value={tCargoType} onValueChange={setTCargoType}>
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
                            <Label htmlFor="transport-transport-type">Transport Type</Label>
                            <Select value={tTransportType} onValueChange={setTTransportType}>
                              <SelectTrigger id="transport-transport-type">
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
                            <Label htmlFor="transport-weight">Weight (kg)</Label>
                            <Input id="transport-weight" name="weightKg" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="transport-volume">Volume (m³)</Label>
                            <Input id="transport-volume" name="volumeM3" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="transport-pieces">Number of Pieces</Label>
                            <Input id="transport-pieces" name="pieceCount" type="number" placeholder="0" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="transport-special">Special Requirements</Label>
                          <Textarea
                            id="transport-special"
                            name="specialRequirements"
                            placeholder="Please specify any special requirements or additional information..."
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Additional Services</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="tracking"
                              checked={tExtras.tracking}
                              onCheckedChange={(c) => setTExtras((x) => ({ ...x, tracking: !!c }))}
                            />
                            <Label htmlFor="tracking">Real-time Tracking</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="insurance"
                              checked={tExtras.insurance}
                              onCheckedChange={(c) => setTExtras((x) => ({ ...x, insurance: !!c }))}
                            />
                            <Label htmlFor="insurance">Cargo Insurance</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="customs"
                              checked={tExtras.customs}
                              onCheckedChange={(c) => setTExtras((x) => ({ ...x, customs: !!c }))}
                            />
                            <Label htmlFor="customs">Customs Clearance</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="loading"
                              checked={tExtras.loading}
                              onCheckedChange={(c) => setTExtras((x) => ({ ...x, loading: !!c }))}
                            />
                            <Label htmlFor="loading">Loading/Unloading Services</Label>
                          </div>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90"
                        disabled={quoteSending === "transport"}
                      >
                        {quoteSending === "transport" ? "Sending..." : <>Submit Quote Request <Send className="ml-2 h-4 w-4" /></>}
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
                    <form className="space-y-6" onSubmit={(e) => handleQuoteSubmit("freight", e)}>
                      <input type="hidden" name="freightType" value={fFreightType} />
                      <input type="hidden" name="incoterm" value={fIncoterm} />
                      <input type="hidden" name="extra_cargoInsurance" value={fExtras.insurance ? "yes" : "no"} />
                      <input type="hidden" name="extra_customsClearance" value={fExtras.customs ? "yes" : "no"} />
                      <input type="hidden" name="extra_packingServices" value={fExtras.packing ? "yes" : "no"} />
                      <input type="hidden" name="extra_warehousing" value={fExtras.warehousing ? "yes" : "no"} />
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-name">Full Name</Label>
                            <Input id="freight-name" name="fullName" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-company">Company Name</Label>
                            <Input id="freight-company" name="company" placeholder="Your Company Ltd" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-email">Email</Label>
                            <Input id="freight-email" name="email" type="email" placeholder="john@example.com" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-phone">Phone</Label>
                            <Input id="freight-phone" name="phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Shipment Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-origin">Origin</Label>
                            <Input id="freight-origin" name="origin" placeholder="City, Country" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-destination">Destination</Label>
                            <Input id="freight-destination" name="destination" placeholder="City, Country" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="freight-type">Freight Type</Label>
                            <Select value={fFreightType} onValueChange={setFFreightType}>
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
                            <Label htmlFor="freight-incoterm">Incoterm</Label>
                            <Select value={fIncoterm} onValueChange={setFIncoterm}>
                              <SelectTrigger id="freight-incoterm">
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
                            <Input id="freight-weight" name="weightKg" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-volume">Volume (m³)</Label>
                            <Input id="freight-volume" name="volumeM3" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="freight-value">Cargo Value (USD)</Label>
                            <Input id="freight-value" name="cargoValueUsd" type="number" placeholder="0.00" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="freight-description">Cargo Description</Label>
                          <Textarea
                            id="freight-description"
                            name="cargoDescription"
                            placeholder="Please provide a detailed description of your cargo..."
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Additional Services</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="freight-insurance"
                              checked={fExtras.insurance}
                              onCheckedChange={(c) => setFExtras((x) => ({ ...x, insurance: !!c }))}
                            />
                            <Label htmlFor="freight-insurance">Cargo Insurance</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="freight-customs"
                              checked={fExtras.customs}
                              onCheckedChange={(c) => setFExtras((x) => ({ ...x, customs: !!c }))}
                            />
                            <Label htmlFor="freight-customs">Customs Clearance</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="freight-packing"
                              checked={fExtras.packing}
                              onCheckedChange={(c) => setFExtras((x) => ({ ...x, packing: !!c }))}
                            />
                            <Label htmlFor="freight-packing">Packing Services</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="freight-warehousing"
                              checked={fExtras.warehousing}
                              onCheckedChange={(c) => setFExtras((x) => ({ ...x, warehousing: !!c }))}
                            />
                            <Label htmlFor="freight-warehousing">Warehousing</Label>
                          </div>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90"
                        disabled={quoteSending === "freight"}
                      >
                        {quoteSending === "freight" ? "Sending..." : <>Submit Quote Request <Send className="ml-2 h-4 w-4" /></>}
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
                    <form className="space-y-6" onSubmit={(e) => handleQuoteSubmit("project", e)}>
                      <input type="hidden" name="extra_routeSurvey" value={pExtras.routeSurvey ? "yes" : "no"} />
                      <input type="hidden" name="extra_engineeringSupport" value={pExtras.engineering ? "yes" : "no"} />
                      <input type="hidden" name="extra_permitsEscorts" value={pExtras.permits ? "yes" : "no"} />
                      <input type="hidden" name="extra_installationSupport" value={pExtras.installation ? "yes" : "no"} />
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-name">Full Name</Label>
                            <Input id="project-name" name="fullName" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-company">Company Name</Label>
                            <Input id="project-company" name="company" placeholder="Your Company Ltd" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-email">Email</Label>
                            <Input id="project-email" name="email" type="email" placeholder="john@example.com" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-phone">Phone</Label>
                            <Input id="project-phone" name="phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Project Details</h3>
                        <div className="space-y-2">
                          <Label htmlFor="project-title">Project Title</Label>
                          <Input
                            id="project-title"
                            name="projectTitle"
                            placeholder="e.g., Mining Equipment Transport"
                            required
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-origin">Origin</Label>
                            <Input id="project-origin" name="origin" placeholder="City, Country" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-destination">Destination</Label>
                            <Input id="project-destination" name="destination" placeholder="City, Country" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-start">Estimated Start Date</Label>
                            <Input id="project-start" name="estimatedStart" type="date" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-completion">Required Completion Date</Label>
                            <Input id="project-completion" name="requiredCompletion" type="date" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="project-description">Project Description</Label>
                          <Textarea
                            id="project-description"
                            name="projectDescription"
                            placeholder="Please provide details about your project cargo requirements..."
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Cargo Specifications</h3>
                        <div className="space-y-2">
                          <Label htmlFor="project-cargo-description">Cargo Description</Label>
                          <Textarea
                            id="project-cargo-description"
                            name="cargoDescription"
                            placeholder="Please describe the type of cargo (e.g., industrial equipment, construction machinery)..."
                            rows={2}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="project-cargo-dimensions">Dimensions (L×W×H in m)</Label>
                            <Input id="project-cargo-dimensions" name="cargoDimensions" placeholder="e.g., 12×3×4" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-cargo-weight">Weight (tons)</Label>
                            <Input id="project-cargo-weight" name="cargoWeightTons" type="number" placeholder="0.00" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="project-cargo-pieces">Number of Pieces</Label>
                            <Input id="project-cargo-pieces" name="cargoPieceCount" type="number" placeholder="0" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="special-handling">Special Handling Requirements</Label>
                          <Textarea
                            id="special-handling"
                            name="specialHandling"
                            placeholder="Please specify any special handling requirements..."
                            rows={2}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Additional Services</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="route-survey"
                              checked={pExtras.routeSurvey}
                              onCheckedChange={(c) => setPExtras((x) => ({ ...x, routeSurvey: !!c }))}
                            />
                            <Label htmlFor="route-survey">Route Survey</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="engineering"
                              checked={pExtras.engineering}
                              onCheckedChange={(c) => setPExtras((x) => ({ ...x, engineering: !!c }))}
                            />
                            <Label htmlFor="engineering">Engineering Support</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="permits"
                              checked={pExtras.permits}
                              onCheckedChange={(c) => setPExtras((x) => ({ ...x, permits: !!c }))}
                            />
                            <Label htmlFor="permits">Permits & Escorts</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="installation"
                              checked={pExtras.installation}
                              onCheckedChange={(c) => setPExtras((x) => ({ ...x, installation: !!c }))}
                            />
                            <Label htmlFor="installation">Installation Support</Label>
                          </div>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90"
                        disabled={quoteSending === "project"}
                      >
                        {quoteSending === "project" ? (
                          "Sending..."
                        ) : (
                          <>Submit Project Quote Request <Send className="ml-2 h-4 w-4" /></>
                        )}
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
                    <form className="space-y-6" onSubmit={(e) => handleQuoteSubmit("warehousing", e)}>
                      <input type="hidden" name="warehouseType" value={wType} />
                      <input type="hidden" name="storageDuration" value={wDuration} />
                      <input type="hidden" name="extra_inventoryManagement" value={wExtras.inventory ? "yes" : "no"} />
                      <input type="hidden" name="extra_orderPickingPacking" value={wExtras.picking ? "yes" : "no"} />
                      <input type="hidden" name="extra_distributionServices" value={wExtras.distribution ? "yes" : "no"} />
                      <input type="hidden" name="extra_valueAddedServices" value={wExtras.valueAdded ? "yes" : "no"} />
                      <input type="hidden" name="extra_customsBondedStorage" value={wExtras.customsBonded ? "yes" : "no"} />
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-name">Full Name</Label>
                            <Input id="warehouse-name" name="fullName" placeholder="John Doe" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-company">Company Name</Label>
                            <Input id="warehouse-company" name="company" placeholder="Your Company Ltd" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-email">Email</Label>
                            <Input id="warehouse-email" name="email" type="email" placeholder="john@example.com" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-phone">Phone</Label>
                            <Input id="warehouse-phone" name="phone" placeholder="+1 (555) 000-0000" required />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Warehousing Requirements</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-location">Preferred Location</Label>
                            <Input id="warehouse-location" name="preferredLocation" placeholder="City, Country" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="warehouse-type-select">Warehouse Type</Label>
                            <Select value={wType} onValueChange={setWType}>
                              <SelectTrigger id="warehouse-type-select">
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
                            <Input id="space-required" name="spaceRequiredM2" type="number" placeholder="0" />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="storage-duration-select">Storage Duration</Label>
                            <Select value={wDuration} onValueChange={setWDuration}>
                              <SelectTrigger id="storage-duration-select">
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
                            <Label htmlFor="warehouse-start-date">Start Date</Label>
                            <Input id="warehouse-start-date" name="startDate" type="date" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="goods-description">Goods Description</Label>
                          <Textarea
                            id="goods-description"
                            name="goodsDescription"
                            placeholder="Please describe the type of goods to be stored..."
                            rows={3}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold">Additional Services</h3>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="inventory"
                              checked={wExtras.inventory}
                              onCheckedChange={(c) => setWExtras((x) => ({ ...x, inventory: !!c }))}
                            />
                            <Label htmlFor="inventory">Inventory Management</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="picking"
                              checked={wExtras.picking}
                              onCheckedChange={(c) => setWExtras((x) => ({ ...x, picking: !!c }))}
                            />
                            <Label htmlFor="picking">Order Picking & Packing</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="distribution"
                              checked={wExtras.distribution}
                              onCheckedChange={(c) => setWExtras((x) => ({ ...x, distribution: !!c }))}
                            />
                            <Label htmlFor="distribution">Distribution Services</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="value-added"
                              checked={wExtras.valueAdded}
                              onCheckedChange={(c) => setWExtras((x) => ({ ...x, valueAdded: !!c }))}
                            />
                            <Label htmlFor="value-added">Value-Added Services (Labeling, Kitting, etc.)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="customs-bonded"
                              checked={wExtras.customsBonded}
                              onCheckedChange={(c) => setWExtras((x) => ({ ...x, customsBonded: !!c }))}
                            />
                            <Label htmlFor="customs-bonded">Customs Bonded Storage</Label>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="additional-requirements">Additional Requirements</Label>
                        <Textarea
                          id="additional-requirements"
                          name="additionalRequirements"
                          placeholder="Please specify any additional requirements or information..."
                          rows={3}
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full bg-primary hover:bg-primary/90"
                        disabled={quoteSending === "warehousing"}
                      >
                        {quoteSending === "warehousing" ? (
                          "Sending..."
                        ) : (
                          <>Submit Warehousing Quote Request <Send className="ml-2 h-4 w-4" /></>
                        )}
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
