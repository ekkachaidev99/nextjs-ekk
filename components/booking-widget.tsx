"use client";

import { useState } from "react";
import { Plane, Hotel, MapPin, Calendar, User, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

export function BookingWidget() {
    // Simple state to mock interaction
    const [date, setDate] = useState("");

    const handleSearch = () => {
        alert("This would initiate a search for available transfers!");
    };

    return (
        <Card className="w-full max-w-4xl mx-auto shadow-xl bg-white/95 backdrop-blur-sm border-0 ring-1 ring-black/5">
            <CardContent className="p-6">
                <Tabs defaultValue="airport-pickup" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 mb-6 h-auto p-1 bg-muted/50 rounded-xl">
                        <TabsTrigger
                            value="airport-pickup"
                            className="py-3 text-base font-medium rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all"
                        >
                            <div className="flex items-center gap-2">
                                <Plane className="h-4 w-4" />
                                <span>From Airport</span>
                            </div>
                        </TabsTrigger>
                        <TabsTrigger
                            value="hotel-pickup"
                            className="py-3 text-base font-medium rounded-lg data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm transition-all"
                        >
                            <div className="flex items-center gap-2">
                                <Hotel className="h-4 w-4" />
                                <span>To Airport</span>
                            </div>
                        </TabsTrigger>
                    </TabsList>

                    {/* From Airport Form */}
                    <TabsContent value="airport-pickup" className="animate-in fade-in slide-in-from-bottom-2">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                            <div className="md:col-span-3 space-y-2">
                                <Label htmlFor="airport-select">Pickup Airport</Label>
                                <Select defaultValue="BKK">
                                    <SelectTrigger id="airport-select" className="h-12 bg-background">
                                        <SelectValue placeholder="Select Airport" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="BKK">Suvarnabhumi (BKK)</SelectItem>
                                        <SelectItem value="DMK">Don Mueang (DMK)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="md:col-span-4 space-y-2">
                                <Label htmlFor="hotel-dropoff">Dropoff Hotel</Label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                                    <Input
                                        id="hotel-dropoff"
                                        placeholder="Enter hotel name..."
                                        className="h-12 pl-10 bg-background"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-3 space-y-2">
                                <Label htmlFor="pickup-date">Date & Time</Label>
                                <div className="relative">
                                    <Input
                                        id="pickup-date"
                                        type="datetime-local"
                                        className="h-12 bg-background"
                                        onChange={(e) => setDate(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <Button
                                    size="lg"
                                    className="w-full h-12 text-base font-serif"
                                    onClick={handleSearch}
                                >
                                    Search
                                </Button>
                            </div>
                        </div>
                    </TabsContent>

                    {/* To Airport Form */}
                    <TabsContent value="hotel-pickup" className="animate-in fade-in slide-in-from-bottom-2">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                            <div className="md:col-span-4 space-y-2">
                                <Label htmlFor="hotel-pickup-input">Pickup Hotel</Label>
                                <div className="relative">
                                    <Hotel className="absolute left-3 top-3.5 h-5 w-5 text-muted-foreground" />
                                    <Input
                                        id="hotel-pickup-input"
                                        placeholder="Enter hotel name..."
                                        className="h-12 pl-10 bg-background"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-3 space-y-2">
                                <Label htmlFor="airport-dropoff">Dropoff Airport</Label>
                                <Select defaultValue="BKK">
                                    <SelectTrigger id="airport-dropoff" className="h-12 bg-background">
                                        <SelectValue placeholder="Select Airport" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="BKK">Suvarnabhumi (BKK)</SelectItem>
                                        <SelectItem value="DMK">Don Mueang (DMK)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="md:col-span-3 space-y-2">
                                <Label htmlFor="dropoff-date">Pickup Date & Time</Label>
                                <div className="relative">
                                    <Input
                                        id="dropoff-date"
                                        type="datetime-local"
                                        className="h-12 bg-background"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <Button
                                    size="lg"
                                    className="w-full h-12 text-base font-serif"
                                    onClick={handleSearch}
                                >
                                    Search
                                </Button>
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
