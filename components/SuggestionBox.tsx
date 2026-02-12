
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Star, Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const SuggestionBox = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [suggestion, setSuggestion] = useState('');
  const { toast } = useToast();

  const handleSendSuggestion = () => {
    if (rating === 0) {
      toast({
        variant: 'destructive',
        title: 'Calificación requerida',
        description: 'Por favor, selecciona una calificación de estrellas.',
      });
      return;
    }
    if (suggestion.trim() === '') {
      toast({
        variant: 'destructive',
        title: 'Opinión requerida',
        description: 'Por favor, escribe tu opinión o sugerencia.',
      });
      return;
    }

    const email = 'tax5tumejoropcion@gmail.com';
    const subject = `Sugerencia y Calificación de Servicio: ${rating} Estrella(s)`;
    const body = `
Calificación del Servicio:
${'★'.repeat(rating)}${'☆'.repeat(5 - rating)} (${rating}/5)

Opinión del Cliente:
${suggestion}
    `;

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    
    toast({
        title: '¡Gracias por tu opinión!',
        description: 'Se está abriendo tu cliente de correo para enviar la sugerencia.'
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4">
        <div className="grid gap-2 text-center">
          <Label htmlFor="rating">Califica nuestro servicio</Label>
          <div className="flex justify-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  'h-8 w-8 cursor-pointer transition-colors',
                  (hoverRating || rating) >= star
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-muted-foreground'
                )}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              />
            ))}
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="suggestion">Tu opinión</Label>
          <Textarea
            id="suggestion"
            placeholder="Escribe aquí tu experiencia, quejas o sugerencias..."
            value={suggestion}
            onChange={(e) => setSuggestion(e.target.value)}
            className="min-h-[120px] bg-muted/50"
          />
        </div>
      </div>

      <Button onClick={handleSendSuggestion} className="h-14 text-md">
        <Send className="mr-2 h-5 w-5" />
        Enviar Sugerencia
      </Button>
    </div>
  );
};

export default SuggestionBox;
