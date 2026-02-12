'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Clock, Route, LocateFixed, Check, ChevronsUpDown, Car, Package } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { locations, getLocationCoords, haversineDistance } from '@/lib/caracas-distances';
import { cn } from '@/lib/utils';

const MopedIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M5 16l-1.5-3.5a1.5 1.5 0 0 1 1.5-2h8a2 2 0 0 0 2-2V6.5a2.5 2.5 0 0 0-2.5-2.5H12"/>
      <circle cx="17" cy="16" r="3"/>
      <circle cx="6" cy="16" r="3"/>
      <path d="M10 10.5h1.5l1.5 2.5"/>
      <path d="M12 6.5V11"/>
    </svg>
);

const PriceCalculator = ({ appConfig }: { appConfig: any }) => {
  const [origin, setOrigin] = useState('');
  const [useGps, setUseGps] = useState(false);
  const [destination, setDestination] = useState('');
  const [serviceType, setServiceType] = useState<'car' | 'moto' | 'encomienda'>('car');
  const [result, setResult] = useState<{
    distance: number;
    duration: number;
    price: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [openOrigin, setOpenOrigin] = useState(false)
  const [openDestination, setOpenDestination] = useState(false)

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setIsLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUseGps(true);
          setOrigin('gps-location'); 
          toast({ title: 'Ubicación Obtenida', description: 'Se usará tu ubicación GPS como origen.' });
          setIsLoading(false);
        },
        (error) => {
          let errorMessage = 'No se pudo obtener tu ubicación.';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Permiso de ubicación denegado.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'La información de ubicación no está disponible.';
              break;
            case error.TIMEOUT:
              errorMessage = 'La solicitud de ubicación ha caducado.';
              break;
          }
          toast({ variant: 'destructive', title: 'Error de Ubicación', description: errorMessage });
          setIsLoading(false);
        }
      );
    } else {
      toast({ variant: 'destructive', title: 'GPS no Soportado', description: 'Tu navegador no soporta la geolocalización.' });
    }
  };

  const handleCalculate = () => {
    if ((!origin || origin === 'gps-location' && !useGps) || !destination) {
      toast({
        variant: 'destructive',
        title: 'Faltan datos',
        description: 'Por favor, selecciona un origen y un destino válidos.',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    const performCalculation = (startCoords: { lat: number; lng: number } | null) => {
        if (!startCoords) {
            toast({ variant: 'destructive', title: 'Error de Cálculo', description: 'No se pudieron obtener las coordenadas para el origen.' });
            setIsLoading(false);
            return;
        }

        const destCoords = getLocationCoords(destination);

        if (destCoords) {
            let pricePerKm;
            let minFare;
            let durationFactor;

            switch(serviceType) {
                case 'moto':
                    pricePerKm = appConfig.pricePerKmMoto;
                    minFare = 3.0;
                    durationFactor = 2.5;
                    break;
                case 'encomienda':
                    pricePerKm = appConfig.pricePerKmEncomienda;
                    minFare = 3.0;
                    durationFactor = 3.5; // Deliveries might take longer due to stops
                    break;
                case 'car':
                default:
                    pricePerKm = appConfig.pricePerKmCar;
                    minFare = 5.0;
                    durationFactor = 3;
                    break;
            }

            const straightLineDistance = haversineDistance(startCoords, destCoords);
            const roadDistance = straightLineDistance * 1.4; // Correction factor
            const estimatedDuration = roadDistance * durationFactor;
            const calculatedPrice = Math.max(roadDistance * pricePerKm, minFare);

            setResult({
              distance: parseFloat(roadDistance.toFixed(1)),
              duration: Math.round(estimatedDuration),
              price: parseFloat(calculatedPrice.toFixed(2)),
            });
        } else {
            toast({ variant: 'destructive', title: 'Error de Cálculo', description: 'No se pudieron obtener las coordenadas para el destino.' });
        }
        setIsLoading(false);
    };

    if (useGps) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                performCalculation({ lat: latitude, lng: longitude });
            },
            (error) => {
                toast({ variant: 'destructive', title: 'Error de GPS', description: 'No se pudo obtener tu ubicación actual para el cálculo.' });
                setIsLoading(false);
            }
        );
    } else {
        const startCoords = getLocationCoords(origin);
        performCalculation(startCoords);
    }
  };

  const getResultTitle = () => {
      switch(serviceType) {
          case 'moto': return 'en Moto';
          case 'encomienda': return 'en Encomienda';
          case 'car':
          default: return 'en Carro';
      }
  }
  
  const buttonStyle =
    'h-14 w-full text-lg font-semibold tracking-wider border-2 border-primary/50 bg-transparent backdrop-blur-sm hover:bg-primary/20 hover:border-primary rounded-full uppercase';

  const findLocationName = (value: string) => {
    return locations.find((loc) => loc.toLowerCase() === value.toLowerCase()) || value;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4">
        <div className="grid gap-2">
            <Label htmlFor="service-type">Tipo de Servicio</Label>
            <RadioGroup
                defaultValue="car"
                onValueChange={(value) => setServiceType(value as 'car' | 'moto' | 'encomienda')}
                className="grid grid-cols-3 gap-2"
            >
                <Label className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                    <RadioGroupItem value="car" id="car" className="sr-only" />
                    <Car className="mb-3 h-6 w-6" />
                    Carro
                </Label>
                <Label className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                    <RadioGroupItem value="moto" id="moto" className="sr-only" />
                    <MopedIcon className="mb-3 h-6 w-6" />
                    Moto
                </Label>
                <Label className="flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground [&:has([data-state=checked])]:border-primary">
                    <RadioGroupItem value="encomienda" id="encomienda" className="sr-only" />
                    <Package className="mb-3 h-6 w-6" />
                    Encomienda
                </Label>
            </RadioGroup>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="origin">Ubicación de Origen</Label>
          <div className="relative flex items-center gap-2">
            <Popover open={openOrigin} onOpenChange={setOpenOrigin}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  role="combobox"
                  aria-expanded={openOrigin}
                  className="w-full h-12 justify-between"
                  onClick={() => {
                    if (useGps) {
                      setUseGps(false);
                      setOrigin('');
                    }
                  }}
                >
                  {useGps ? "Ubicación GPS activa" : (origin ? findLocationName(origin) : "Escribe o selecciona un origen...")}
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                <Command>
                  <CommandInput placeholder="Busca un origen..." />
                  <CommandList>
                    <CommandEmpty>No se encontró el lugar.</CommandEmpty>
                    <CommandGroup>
                      {locations.map((loc) => (
                        <CommandItem
                          key={loc}
                          value={loc}
                          onSelect={(currentValue) => {
                            setUseGps(false);
                            setOrigin(currentValue === origin ? "" : currentValue)
                            setOpenOrigin(false)
                          }}
                        >
                          <Check
                            className={cn(
                              "mr-2 h-4 w-4",
                              !useGps && origin.toLowerCase() === loc.toLowerCase() ? "opacity-100" : "opacity-0"
                            )}
                          />
                          {loc}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            <Button variant="outline" onClick={handleGetLocation} disabled={isLoading} className="h-12 px-3 border-primary/50 text-primary hover:bg-primary/20 shrink-0">
                <LocateFixed className={cn("mr-2 h-6 w-6", useGps && "animate-pulse text-green-400")} />
                GPS
            </Button>
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="destination">Destino</Label>
          <Popover open={openDestination} onOpenChange={setOpenDestination}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                role="combobox"
                aria-expanded={openDestination}
                className="w-full h-12 justify-between"
              >
                {destination
                  ? findLocationName(destination)
                  : "Escribe o selecciona un destino..."}
                <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
              <Command>
                <CommandInput placeholder="Busca un destino..." />
                 <CommandList>
                    <CommandEmpty>No se encontró el lugar.</CommandEmpty>
                    <CommandGroup>
                    {locations.map((loc) => (
                        <CommandItem
                        key={loc}
                        value={loc}
                        onSelect={(currentValue) => {
                            setDestination(currentValue === destination ? "" : currentValue)
                            setOpenDestination(false)
                        }}
                        >
                        <Check
                            className={cn(
                            "mr-2 h-4 w-4",
                            destination.toLowerCase() === loc.toLowerCase() ? "opacity-100" : "opacity-0"
                            )}
                        />
                        {loc}
                        </CommandItem>
                    ))}
                    </CommandGroup>
                 </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <Button onClick={handleCalculate} disabled={isLoading} className={cn(buttonStyle, 'h-14 text-md')}>
        {isLoading ? 'Calculando...' : 'Calcular Precio'}
      </Button>

      {result && (
        <div className="mt-4 p-4 border border-dashed border-primary/50 rounded-lg animate-fade-in-down">
          <h3 className="text-lg font-headline text-center text-primary mb-4">
            Precio Estimado {getResultTitle()}
          </h3>
          <div className="text-center mb-4">
            <span className="text-5xl font-bold text-white">${result.price.toFixed(2)}</span>
            <p className="text-xs text-muted-foreground mt-1">(Expresado en USD a la tasa BCV)</p>
          </div>
          <Separator className="my-4 bg-primary/20" />
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="flex flex-col items-center gap-1">
              <Route className="h-6 w-6 text-muted-foreground" />
              <span className="font-semibold">{result.distance} km</span>
              <span className="text-xs text-muted-foreground">Distancia (aprox.)</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Clock className="h-6 w-6 text-muted-foreground" />
              <span className="font-semibold">{result.duration} min</span>
              <span className="text-xs text-muted-foreground">Duración (aprox.)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PriceCalculator;
