
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ClientRegistration = () => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleRegistration = () => {
    if (!fullName.trim() || !phone.trim() || !email.trim()) {
      toast({
        variant: 'destructive',
        title: 'Datos incompletos',
        description: 'Por favor, completa todos los campos para registrarte.',
      });
      return;
    }

    const recipientEmail = 'tax5tumejoropcion@gmail.com';
    const subject = `Registro de Nuevo Cliente: ${fullName}`;
    const body = `
Se ha registrado un nuevo cliente con los siguientes datos:

Nombre Completo: ${fullName}
Teléfono: ${phone}
Correo Electrónico: ${email}

---------------------------------
Este correo fue generado automáticamente desde la PWA de TAX5.
    `;

    const mailtoLink = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    
    toast({
        title: '¡Gracias por registrarte!',
        description: 'Se está abriendo tu cliente de correo para completar el registro.'
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="full-name">Nombre Completo</Label>
          <Input
            id="full-name"
            placeholder="Ej: Juan Pérez"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="bg-muted/50"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="phone">Teléfono</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="Ej: 04141234567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="bg-muted/50"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Correo Electrónico</Label>
          <Input
            id="email"
            type="email"
            placeholder="Ej: juan.perez@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-muted/50"
          />
        </div>
      </div>

      <Button onClick={handleRegistration} className="h-14 text-md">
        <Send className="mr-2 h-5 w-5" />
        Enviar Registro
      </Button>
    </div>
  );
};

export default ClientRegistration;
