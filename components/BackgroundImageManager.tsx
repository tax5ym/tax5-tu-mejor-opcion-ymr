
'use client';

import { useRef, type ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { ImageUp, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type BackgroundImageManagerProps = {
  onImageUpload: (dataUrl: string) => void;
  onImageRemove: () => void;
  hasCustomImage: boolean;
};

const BackgroundImageManager = ({
  onImageUpload,
  onImageRemove,
  hasCustomImage,
}: BackgroundImageManagerProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        variant: 'destructive',
        title: 'Archivo no válido',
        description: 'Por favor, selecciona un archivo de imagen.',
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string;
      onImageUpload(dataUrl);
      toast({
        title: 'Fondo actualizado',
        description: 'Tu imagen de fondo se ha guardado.',
      });
    };
    reader.readAsDataURL(file);
  };
  
  const handleRemoveClick = () => {
      onImageRemove();
      toast({
          title: 'Fondo restaurado',
          description: 'Se ha restaurado el fondo original.'
      })
  }

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
      <Button
        variant="outline"
        className="h-12 text-md rounded-full bg-transparent backdrop-blur-sm border-primary/50 hover:bg-primary/20"
        onClick={handleButtonClick}
      >
        <ImageUp className="mr-2 h-5 w-5" />
        Personaliza tu fondo
      </Button>
      {hasCustomImage && (
        <Button
          variant="destructive"
          className="h-12 text-md rounded-full bg-red-900/50 backdrop-blur-sm border-red-500/50 hover:bg-red-900/80"
          onClick={handleRemoveClick}
        >
          <Trash2 className="mr-2 h-5 w-5" />
          Restaurar fondo
        </Button>
      )}
    </>
  );
};

export default BackgroundImageManager;
