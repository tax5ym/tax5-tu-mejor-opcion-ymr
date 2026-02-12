'use client';

import { useState, useEffect } from 'react';
import * as Tone from 'tone';
import {
  Phone,
  FileText,
  Share2,
  QrCode,
  MessageCircle,
  Gamepad2,
  Gift,
  BrainCircuit,
  Sigma,
  Car,
  Calculator,
  Activity,
  Mail,
  Download,
  Contact,
  Palette,
  Instagram,
  Facebook,
  UserPlus,
  Percent,
  ArrowLeft,
  Package,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import Game from './Game';
import SnakeGame from './SnakeGame';
import RacingGame from './RacingGame';
import PulseGame from './PulseGame';
import PriceCalculator from './PriceCalculator';
import SuggestionBox from './SuggestionBox';
import ClientRegistration from './ClientRegistration';

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.5.04-4.88-1.07-6.52-2.99-1.63-1.9-2.43-4.3-2.28-6.6.15-2.26 1.31-4.34 3.06-5.59 1.75-1.24 3.9-1.62 5.95-1.25.04 1.5.02 3 .01 4.5.01 1.63-.4 3.27-1.18 4.66-1.08 1.87-3.12 2.9-5.18 2.87-1.91-.03-3.6-1.1-4.52-2.79-.34-.63-.5-1.34-.5-2.07.03-1.55.5-3.09 1.36-4.38.85-1.28 2.08-2.18 3.49-2.58.21-.06.43-.1.64-.15.53-.13 1.08-.2 1.62-.27v4.03c-.6.11-1.2.25-1.78.48-.9.38-1.65.95-2.23 1.65-.11.13-.21.26-.3.4-.29.43-.51.92-.62 1.43-.14.63-.16 1.31-.02 1.95.12.52.33 1.01.63 1.43.3.41.7.75 1.17.99.47.24.99.4 1.52.47.53.06 1.07.06 1.6.02.99-.08 1.94-.4 2.78-1.02.77-.56 1.39-1.31 1.78-2.18.24-.53.4-1.11.48-1.71.13-1.02.06-2.07-.23-3.02-.01-.06-.01-.12-.02-.18-.21-1.12-.56-2.19-1.08-3.18z" />
    </svg>
  );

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

const usageGuide = [
  {
    id: '1',
    stepNumber: 1,
    title: 'Instala la App en tu Móvil',
    instructionText:
      'Para una experiencia más rápida, instala TAX5 en tu pantalla de inicio. En Android (Chrome): Toca el menú (⋮) y luego "Instalar aplicación". En iOS (Safari): Toca el ícono de Compartir (↑) y luego "Agregar a la pantalla de inicio".',
  },
  {
    id: '8',
    stepNumber: 2,
    title: 'Comunicación sin Conexión',
    instructionText:
      'Te recomendamos guardar nuestro número de TAX5 en tus contactos. De esta manera, si en algún momento no dispones de conexión a internet, siempre podrás solicitarnos un servicio a través de una llamada telefónica tradicional.',
  },
  {
    id: '2',
    stepNumber: 3,
    title: 'Pide un Viaje',
    instructionText:
      'Usa el botón "Pedir un Viaje" para elegir entre Carro, Moto o Encomienda y luego contactar a un conductor inmediatamente.',
  },
  {
    id: '9',
    stepNumber: 4,
    title: 'Síguenos en Redes',
    instructionText:
      'Presiona el botón "Redes Sociales" para acceder a nuestros perfiles en Instagram, TikTok y Facebook. ¡No te pierdas ninguna novedad!',
  },
  {
    id: '4',
    stepNumber: 5,
    title: 'Comparte la App',
    instructionText:
      'Usa el botón "Compartir app" para enviar un enlace directo o mostrar un código QR a tus amigos.',
  },
  {
    id: '3',
    stepNumber: 6,
    title: 'Calcula tu Viaje',
    instructionText:
      'Usa la calculadora para estimar el costo de tu viaje. Primero elige el tipo de servicio (Carro o Moto). Para el origen, puedes escribir una dirección, seleccionarla de la lista o usar tu ubicación actual con el botón "GPS". Para el destino, simplemente escribe la dirección o selecciónala de la lista de sugerencias.',
  },
  {
    id: '6',
    stepNumber: 7,
    title: 'Personaliza tu Experiencia',
    instructionText:
      'Toca en "Personaliza tu fondo" o "Cambiar Tema" para ajustar la apariencia de la aplicación a tu gusto.',
  },
  {
    id: '7',
    stepNumber: 8,
    title: 'Danos tu Opinión',
    instructionText:
      'Tu feedback es valioso. Usa el "Buzón de Sugerencias" para calificar nuestro servicio y dejarnos tus comentarios. ¡Ahora con IA para analizar tu opinión!',
  },
  {
    id: '10',
    stepNumber: 9,
    title: 'Consulta Nuestras Promociones',
    instructionText:
      'Haz clic en "Promociones TAX5" para ver los descuentos y ofertas especiales que tenemos para ti. ¡No te pierdas la oportunidad de ahorrar en tus viajes!',
  },
  {
    id: '5',
    stepNumber: 10,
    title: 'Diviértete un Rato',
    instructionText:
      'Presiona "Jugar" para acceder a nuestra Zona de Juegos y pasar el tiempo mientras esperas.',
  },
];

const playSound = (sound: 'click' | 'open' | 'close') => {
  // This will only run on the client
  (async () => {
    try {
      await Tone.start();
      const now = Tone.now();
      if (sound === 'click') {
        const synth = new Tone.MembraneSynth({
            "pitchDecay" : 0.01,
            "octaves" : 6,
            "oscillator" : {
                "type" : "fmsquare",
                "modulationType": "sine",
                "modulationIndex": 0.2,
                "harmonicity": 0.5
            },
            "envelope" : {
                "attack" : 0.001,
                "decay" : 0.3,
                "sustain" : 0.01,
                "release" : 0.2,
                "attackCurve" : "exponential"
            }
        }).toDestination();
        synth.triggerAttackRelease('C2', '8n', now);
      } else if (sound === 'open') {
        const synth = new Tone.FMSynth().toDestination();
        synth.triggerAttackRelease('C4', '8n', now);
      } else if (sound === 'close') {
        const synth = new Tone.FMSynth().toDestination();
        synth.triggerAttackRelease('C3', '8n', now);
      }
    } catch (error) {
      console.error(`Could not play sound: ${sound}`, error);
    }
  })();
};

const AppButtons = ({ appConfig }: { appConfig: any }) => {
  const [isGuideOpen, setGuideOpen] = useState(false);
  const [isShareOpen, setShareOpen] = useState(false);
  const [isSocialsOpen, setSocialsOpen] = useState(false);
  const [isCalculatorOpen, setCalculatorOpen] = useState(false);
  const [isGameSelectionOpen, setGameSelectionOpen] = useState(false);
  const [isSuggestionBoxOpen, setSuggestionBoxOpen] = useState(false);
  const [isRegistrationOpen, setRegistrationOpen] = useState(false);
  const [isPromotionsOpen, setPromotionsOpen] = useState(false);
  const [isServiceSelectionOpen, setServiceSelectionOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<'car' | 'moto' | 'encomienda' | null>(null);
  const [activeGame, setActiveGame] = useState<
    null | 'memory' | 'snake' | 'racing' | 'pulse'
  >(null);
  const [showPrizeAlert, setShowPrizeAlert] = useState(false);
  const { toast } = useToast();

  const currentUrl = typeof window !== 'undefined' 
    ? window.location.origin + window.location.pathname
    : '';
    
  const promotions = [
    {
      id: '1',
      title: 'Descuento de Fin de Semana',
      description: 'Disfruta de un 10% de descuento en todos tus viajes durante el fin de semana. Viajes más económicos para que disfrutes al máximo.',
      discount: '10% activo',
      validUntil: 'Válido sábados y domingos',
    },
    {
      id: '2',
      title: 'Viaja y Ahorra',
      description: 'Realiza 5 viajes con nosotros y obtén un 50% de descuento en tu sexto viaje. ¡Tu lealtad tiene recompensa!',
      discount: '50% activo',
      validUntil: 'Válido por un mes',
      code: 'VIAJA5',
    },
      {
      id: '3',
      title: 'Referido TAX5',
      description: 'Invita a un amigo a usar la aplicación y ambos recibirán un cupón de 0,50$ de descuento para su próximo viaje.',
      discount: '0,50$ DESCUENTO',
      validUntil: 'Permanente',
    },
    {
      id: '4',
      title: 'Colecciona y Gana',
      description: '¡No olvides pedir tu sticker al conductor al final de cada viaje! Reúne 20 stickers y reclama un obsequio especial de TAX5.',
      discount: 'OBSEQUIO',
      validUntil: 'Acumulativo',
    },
  ];

  const handleClaimPrize = () => {
    setShowPrizeAlert(true);
    // Close any active game dialog
    setActiveGame(null);
  };

  const openGame = (game: 'memory' | 'snake' | 'racing' | 'pulse') => {
    playSound('open');
    setActiveGame(game);
    setGameSelectionOpen(false);
  };
  
  const closeGame = () => {
      playSound('close');
      setActiveGame(null);
  }

  const handleShare = async () => {
    playSound('click');
    if (!currentUrl) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'No se pudo obtener la URL para compartir.',
      });
      return;
    }

    const shareData = {
      title: `${appConfig?.appName} - ${appConfig?.appSlogan}`,
      text:
        appConfig?.shareMessage ||
        'Usa TAX5 para pedir tu taxi de forma rápida y segura.',
      url: currentUrl,
    };

    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(currentUrl);
        toast({
          title: 'Enlace Copiado',
          description: 'El enlace de la app se ha copiado al portapapeles.',
        });
      } catch (err) {
        console.error('Failed to copy: ', err);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'No se pudo copiar el enlace.',
        });
      }
    }
  };
  
  const handleServiceSelectionClose = (isOpen: boolean) => {
    if (!isOpen) {
        // Reset selected service when dialog is closed
        setTimeout(() => setSelectedService(null), 200);
    }
    setServiceSelectionOpen(isOpen);
  }

  const getServiceTitle = () => {
      switch(selectedService) {
          case 'car': return 'Viaje en Carro';
          case 'moto': return 'Viaje en Moto';
          case 'encomienda': return 'Encomienda / Delivery';
          default: return 'Selecciona tu Servicio';
      }
  }

  const getServiceIcon = () => {
      switch(selectedService) {
          case 'car': return <Car />;
          case 'moto': return <MopedIcon />;
          case 'encomienda': return <Package />;
          default: return null;
      }
  }

  const buttonStyle =
    'h-20 w-full max-w-md text-lg font-semibold tracking-wider border-2 border-primary/50 bg-transparent backdrop-blur-sm hover:bg-primary/20 hover:border-primary rounded-full uppercase';

  const qrCodeUrl = currentUrl
    ? `https://api.qrserver.com/v1/create-qr-code/?size=256x256&data=${encodeURIComponent(
        currentUrl
      )}&bgcolor=000000&color=FF5F00&qzone=1`
    : '';

  return (
    <>
      <div className="flex w-full flex-col items-center space-y-4">
        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setGuideOpen(true);
          }}
        >
          <FileText className="mr-3 h-6 w-6" /> Guía de uso
        </Button>

        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setServiceSelectionOpen(true);
          }}
        >
          <Car className="mr-3 h-6 w-6" /> Pedir un Viaje
        </Button>

        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setSocialsOpen(true);
          }}
        >
          <Share2 className="mr-3 h-6 w-6" /> Redes Sociales
        </Button>

        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setShareOpen(true);
          }}
        >
          <QrCode className="mr-3 h-6 w-6" /> Compartir app
        </Button>

        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setCalculatorOpen(true);
          }}
        >
          <Calculator className="mr-3 h-6 w-6" /> Calcula tu viaje
        </Button>

        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setGameSelectionOpen(true);
          }}
        >
          <Gamepad2 className="mr-3 h-6 w-6" /> Jugar
        </Button>
        
        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setSuggestionBoxOpen(true);
          }}
        >
          <Mail className="mr-3 h-6 w-6" /> Buzón de Sugerencias
        </Button>

        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setPromotionsOpen(true);
          }}
        >
          <Percent className="mr-3 h-6 w-6" /> Promociones TAX5
        </Button>

        <Button
          variant="outline"
          className={cn(buttonStyle, 'bg-transparent')}
          onClick={() => {
            playSound('open');
            setRegistrationOpen(true);
          }}
        >
          <UserPlus className="mr-3 h-6 w-6" /> Registrarme
        </Button>
      </div>
      
      {/* Service Selection Dialog */}
      <Dialog open={isServiceSelectionOpen} onOpenChange={handleServiceSelectionClose}>
        <DialogContent className="bg-card border-primary/50">
           <DialogHeader>
             <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
                {getServiceIcon()}
                {getServiceTitle()}
             </DialogTitle>
             <DialogDescription className="text-foreground/80 pt-4 text-base">
                 {selectedService ? `Contacta a un conductor para tu servicio.` : 'Elige el servicio que necesitas para continuar.'}
             </DialogDescription>
           </DialogHeader>
           <div className="py-4">
            {!selectedService ? (
                <div className='flex flex-col gap-4'>
                    <Button variant="outline" className="h-24 text-xl flex-col gap-2" onClick={() => setSelectedService('car')}>
                        <Car className="h-8 w-8"/>
                        <span>Viaje en Carro</span>
                        <p className="text-xs font-normal text-muted-foreground">Hasta 4 pasajeros, comodidad y seguridad.</p>
                    </Button>
                    <Button variant="outline" className="h-24 text-xl flex-col gap-2" onClick={() => setSelectedService('moto')}>
                        <MopedIcon className="h-8 w-8"/>
                        <span>Viaje en Moto</span>
                        <p className="text-xs font-normal text-muted-foreground">1 pasajero, la opción más rápida y económica.</p>
                    </Button>
                    <Button variant="outline" className="h-24 text-xl flex-col gap-2" onClick={() => setSelectedService('encomienda')}>
                        <Package className="h-8 w-8"/>
                        <span>Encomiendas / Delivery</span>
                        <p className="text-xs font-normal text-muted-foreground">Envío de paquetes, documentos y más.</p>
                    </Button>
                </div>
            ) : (
                <div className="flex flex-col gap-4 animate-fade-in-down">
                    <a
                      href={`tel:${
                        selectedService === 'car' ? appConfig.phoneNumber : 
                        selectedService === 'moto' ? appConfig.motoPhoneNumber : 
                        appConfig.encomiendaPhoneNumber
                      }`}
                      className={cn(buttonStyle, 'h-16 inline-flex items-center justify-center')}
                      aria-label="Llamar para pedir un servicio"
                      onClick={() => playSound('click')}
                    >
                      <Phone className="mr-3 h-6 w-6" /> Llamar Ahora
                    </a>

                    <a
                      href={`https://wa.me/${appConfig.whatsappNumber}?text=${encodeURIComponent(
                        selectedService === 'car' ? appConfig.whatsappMessage : 
                        selectedService === 'moto' ? appConfig.motoWhatsappMessage :
                        appConfig.encomiendaWhatsappMessage
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(buttonStyle, 'h-16 inline-flex items-center justify-center')}
                      aria-label="Chatear por WhatsApp para pedir un servicio"
                      onClick={() => playSound('click')}
                    >
                      <MessageCircle className="mr-3 h-6 w-6" /> Contactar por WhatsApp
                    </a>
                </div>
            )}
           </div>
           <DialogFooter className="gap-2">
            {selectedService && (
                <Button variant="ghost" onClick={() => setSelectedService(null)} className="h-12 w-full">
                    <ArrowLeft className="mr-2 h-5 w-5"/> Volver
                </Button>
            )}
            <Button
              onClick={() => {
                playSound('close');
                handleServiceSelectionClose(false);
              }}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Guide Dialog */}
      <Dialog open={isGuideOpen} onOpenChange={setGuideOpen}>
        <DialogContent className="bg-card border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <FileText /> Guía de Uso
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Cómo usar la aplicación TAX5:
            </DialogDescription>
          </DialogHeader>
          <Accordion type="single" collapsible className="w-full">
            {usageGuide
              ?.sort((a, b) => a.stepNumber - b.stepNumber)
              .map((item, index) => {
                  let Icon = FileText;
                  if (item.title.includes('Instala')) Icon = Download;
                  if (item.title.includes('Comunicación')) Icon = Contact;
                  if (item.title.includes('Pide')) Icon = Car;
                  if (item.title.includes('Calcula')) Icon = Calculator;
                  if (item.title.includes('Comparte')) Icon = QrCode;
                  if (item.title.includes('Personaliza')) Icon = Palette;
                  if (item.title.includes('Opinión')) Icon = Mail;
                  if (item.title.includes('Diviértete')) Icon = Gamepad2;
                  if (item.title.includes('Redes')) Icon = Share2;
                  if (item.title.includes('Promociones')) Icon = Percent;
                
                  return (
                    <AccordionItem value={`item-${index}`} key={item.id}>
                      <AccordionTrigger>
                        <div className='flex items-center gap-2'>
                            <Icon className="h-5 w-5 text-primary/80" />
                            {item.title}
                        </div>
                        </AccordionTrigger>
                      <AccordionContent>{item.instructionText}</AccordionContent>
                    </AccordionItem>
                  )
              })}
          </Accordion>
          <DialogFooter>
            <Button
              onClick={() => {
                playSound('close');
                setGuideOpen(false)
              }}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Share App Dialog */}
      <Dialog open={isShareOpen} onOpenChange={setShareOpen}>
        <DialogContent className="bg-card border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <QrCode /> Compartir TAX5
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              ¡Comparte la app con tus amigos!
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center gap-6 py-4">
            {qrCodeUrl ? (
              <div className="bg-black p-4 rounded-lg border-2 border-primary/50">
                <Image
                  src={qrCodeUrl}
                  alt="QR Code para compartir la PWA"
                  width={200}
                  height={200}
                />
              </div>
            ) : (
              <div className="h-[200px] w-[200px] flex items-center justify-center text-muted-foreground">
                Generando QR...
              </div>
            )}
            <p className="text-sm text-muted-foreground">
              Escanea el código QR para abrir la app.
            </p>
          </div>
          <DialogFooter className="flex-col gap-2 sm:flex-col sm:gap-2">
            <Button
              onClick={handleShare}
              className="w-full h-12 text-md"
            >
              <Share2 className="mr-2 h-5 w-5" /> Compartir Enlace
            </Button>
            <Button
              onClick={() => {
                playSound('close');
                setShareOpen(false);
              }}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      {/* Socials Dialog */}
      <Dialog open={isSocialsOpen} onOpenChange={setSocialsOpen}>
        <DialogContent className="bg-card border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Share2 /> Redes Sociales
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              ¡Síguenos para no perderte ninguna novedad!
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <a
              href="https://www.instagram.com/tax5tumejoropcion"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonStyle, 'h-16 inline-flex items-center justify-center')}
              aria-label="Síguenos en Instagram"
              onClick={() => playSound('click')}
            >
              <Instagram className="mr-3 h-6 w-6" /> Instagram
            </a>
            <a
              href="https://www.tiktok.com/@tax5tumejoropcion"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonStyle, 'h-16 inline-flex items-center justify-center')}
              aria-label="Síguenos en TikTok"
              onClick={() => playSound('click')}
            >
              <TikTokIcon className="mr-3 h-6 w-6" /> TikTok
            </a>
            <a
              href="https://www.facebook.com/taxcincotumejoropcion"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonStyle, 'h-16 inline-flex items-center justify-center')}
              aria-label="Síguenos en Facebook"
              onClick={() => playSound('click')}
            >
              <Facebook className="mr-3 h-6 w-6" /> Facebook
            </a>
          </div>
           <DialogFooter>
            <Button
              onClick={() => {
                playSound('close');
                setSocialsOpen(false);
              }}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Price Calculator Dialog */}
      <Dialog open={isCalculatorOpen} onOpenChange={setCalculatorOpen}>
        <DialogContent className="bg-card border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Calculator /> Calculadora de Precios
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Estima el costo de tu viaje.
            </DialogDescription>
          </DialogHeader>
          <PriceCalculator appConfig={appConfig} />
           <DialogFooter>
            <Button
              onClick={() => {
                playSound('close');
                setCalculatorOpen(false);
              }}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Suggestion Box Dialog */}
      <Dialog open={isSuggestionBoxOpen} onOpenChange={setSuggestionBoxOpen}>
        <DialogContent className="bg-card border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Mail /> Buzón de Sugerencias
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Tu opinión es importante para nosotros. ¡Ayúdanos a mejorar!
            </DialogDescription>
          </DialogHeader>
          <SuggestionBox />
           <DialogFooter>
            <Button
              onClick={() => {
                playSound('close');
                setSuggestionBoxOpen(false);
              }}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Registration Dialog */}
      <Dialog open={isRegistrationOpen} onOpenChange={setRegistrationOpen}>
        <DialogContent className="bg-card border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <UserPlus /> Registro de Cliente
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Completa tus datos para un servicio más personalizado.
            </DialogDescription>
          </DialogHeader>
          <ClientRegistration />
           <DialogFooter>
            <Button
              onClick={() => {
                playSound('close');
                setRegistrationOpen(false);
              }}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Promotions Dialog */}
      <Dialog open={isPromotionsOpen} onOpenChange={setPromotionsOpen}>
        <DialogContent className="bg-card border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Percent /> Promociones y Descuentos
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              ¡Ahorra en tus viajes con nuestras ofertas especiales!
            </DialogDescription>
          </DialogHeader>
          <div className="max-h-[60vh] overflow-y-auto p-1">
            <div className="flex flex-col gap-4">
              {promotions.map((promo) => (
                  <div key={promo.id} className="border border-primary/30 rounded-lg p-4 bg-muted/30">
                      <div className="flex justify-between items-start">
                          <h3 className="font-headline text-lg text-primary">{promo.title}</h3>
                          <div className="bg-primary/80 text-primary-foreground text-xs font-bold px-2 py-1 rounded-full">{promo.discount}</div>
                      </div>
                      <p className="text-sm text-foreground/80 mt-2">{promo.description}</p>
                      <div className="flex justify-between items-end mt-4">
                          <p className="text-xs text-muted-foreground">{promo.validUntil}</p>
                          {promo.code && (
                              <div className="flex items-center gap-2">
                                  <p className="text-xs text-muted-foreground">Código:</p>
                                  <p className="font-mono text-sm text-primary/90 bg-black/50 px-2 py-1 rounded">{promo.code}</p>
                              </div>
                          )}
                      </div>
                  </div>
              ))}
            </div>
          </div>
          <DialogFooter>
              <Button
              onClick={() => {
                  playSound('close');
                  setPromotionsOpen(false);
              }}
              className="h-12 w-full"
              variant="outline"
              >
              Cerrar
              </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Game Selection Dialog */}
      <Dialog open={isGameSelectionOpen} onOpenChange={setGameSelectionOpen}>
        <DialogContent className="bg-card border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Gamepad2 /> Zona de Juegos
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Elige un juego para pasar el rato.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 py-4">
            <Button
              onClick={() => openGame('memory')}
              variant="outline"
              className="h-16 text-lg uppercase tracking-wider bg-transparent border-primary/50 hover:bg-primary/20 rounded-full"
            >
              <BrainCircuit className="mr-2 h-5 w-5" />
              Cyber-Memoria
            </Button>
            <Button
              onClick={() => openGame('snake')}
              variant="outline"
              className="h-16 text-lg uppercase tracking-wider bg-transparent border-primary/50 hover:bg-primary/20 rounded-full"
            >
              <Sigma className="mr-2 h-5 w-5" />
              Cyber-Culebra
            </Button>
            <Button
              onClick={() => openGame('racing')}
              variant="outline"
              className="h-16 text-lg uppercase tracking-wider bg-transparent border-primary/50 hover:bg-primary/20 rounded-full"
            >
              <Car className="mr-2 h-5 w-5" />
              Cyber-Pista
            </Button>
             <Button
              onClick={() => openGame('pulse')}
              variant="outline"
              className="h-16 text-lg uppercase tracking-wider bg-transparent border-primary/50 hover:bg-primary/20 rounded-full"
            >
              <Activity className="mr-2 h-5 w-5" />
              Cyber-Pulso
            </Button>
          </div>
          <DialogFooter>
            <Button
              onClick={() => {
                playSound('close');
                setGameSelectionOpen(false);
              }}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Memory Game Dialog */}
      <Dialog
        open={activeGame === 'memory'}
        onOpenChange={(isOpen) => !isOpen && closeGame()}
      >
        <DialogContent className="bg-card border-primary/50 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <BrainCircuit /> Cyber-Memoria
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Encuentra todos los pares de íconos en el menor número de
              intentos.
            </DialogDescription>
          </DialogHeader>
          <Game onGameWin={handleClaimPrize} />
          <DialogFooter>
            <Button
              onClick={closeGame}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Snake Game Dialog */}
      <Dialog
        open={activeGame === 'snake'}
        onOpenChange={(isOpen) => !isOpen && closeGame()}
      >
        <DialogContent className="bg-card border-primary/50 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Sigma /> Cyber-Culebra
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Guía la culebra para comer la energía sin chocar. ¡La velocidad
              aumenta!
            </DialogDescription>
          </DialogHeader>
          <SnakeGame onGameWin={handleClaimPrize} />
          <DialogFooter>
            <Button
              onClick={closeGame}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Racing Game Dialog */}
      <Dialog
        open={activeGame === 'racing'}
        onOpenChange={(isOpen) => !isOpen && closeGame()}
      >
        <DialogContent className="bg-card border-primary/50 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Car /> Cyber-Pista
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Esquiva los obstáculos y sobrevive el mayor tiempo posible.
            </DialogDescription>
          </DialogHeader>
          <RacingGame onGameWin={handleClaimPrize} />
          <DialogFooter>
            <Button
              onClick={closeGame}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

       {/* Pulse Game Dialog */}
      <Dialog
        open={activeGame === 'pulse'}
        onOpenChange={(isOpen) => !isOpen && closeGame()}
      >
        <DialogContent className="bg-card border-primary/50 sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
              <Activity /> Cyber-Pulso
            </DialogTitle>
            <DialogDescription className="text-foreground/80 pt-4 text-base">
              Repite la secuencia de luces y sonidos. ¡La secuencia se hace más larga!
            </DialogDescription>
          </DialogHeader>
          <PulseGame onGameWin={handleClaimPrize} />
          <DialogFooter>
            <Button
              onClick={closeGame}
              className="h-12 w-full"
              variant="outline"
            >
              Cerrar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={showPrizeAlert} onOpenChange={setShowPrizeAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Gift className="text-yellow-500" /> ¡Felicidades, Campeón!
            </AlertDialogTitle>
            <AlertDialogDescription>
              {appConfig?.prizeMessage ||
                'Has demostrado tu habilidad y completado el desafío. ¡Como premio, aquí tienes un cupón para tu próximo viaje! (Función de premio en desarrollo).'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => {
                playSound('click');
                setShowPrizeAlert(false);
            }}>
              ¡Genial!
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default AppButtons;
