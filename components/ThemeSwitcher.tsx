
'use client';

import { useEffect, useState } from 'react';
import { Check, Palette } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Theme = {
  name: string;
  primary: { h: number; s: number; l: number };
};

const themes: Theme[] = [
  { name: 'Naranja Neón', primary: { h: 22, s: 100, l: 50 } },
  { name: 'Azul Eléctrico', primary: { h: 217, s: 91, l: 60 } },
  { name: 'Verde Matrix', primary: { h: 142, s: 71, l: 45 } },
  { name: 'Magenta Cyber', primary: { h: 291, s: 87, l: 60 } },
  { name: 'Amarillo Volt', primary: { h: 53, s: 98, l: 50 } },
  { name: 'Rojo Alerta', primary: { h: 0, s: 84, l: 60 } },
];

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  const { h, s, l } = theme.primary;
  root.style.setProperty('--primary', `${h} ${s}% ${l}%`);
  root.style.setProperty('--secondary', `${h} ${s}% ${l-25}%`);
  root.style.setProperty('--accent', `${h} ${s}% ${l}%`);
  root.style.setProperty('--ring', `${h} ${s}% ${l+10}%`);
  root.style.setProperty('--border', `${h} ${s}% ${l-25}%`);
  root.style.setProperty('--input', `${h} ${s}% ${l-25}%`);
  root.style.setProperty('--chart-1', `${h} ${s}% ${l}%`);
  root.style.setProperty('--chart-2', `${h} ${s}% ${l+10}%`);
  root.style.setProperty('--chart-3', `${h} ${s}% ${l+20}%`);
  root.style.setProperty('--chart-4', `${h} ${s}% ${l+30}%`);
  root.style.setProperty('--chart-5', `${h} ${s}% ${l+40}%`);
  root.style.setProperty('--sidebar-primary', `${h} ${s}% ${l}%`);
  root.style.setProperty('--sidebar-accent', `${h} ${s}% ${l}%`);
  root.style.setProperty('--sidebar-ring', `${h} ${s}% ${l+10}%`);
  localStorage.setItem('app-theme', theme.name);
};

const ThemeSwitcher = ({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) => {
  const [selectedTheme, setSelectedTheme] = useState<Theme>(themes[0]);

  useEffect(() => {
    const savedThemeName = localStorage.getItem('app-theme');
    const savedTheme = themes.find(t => t.name === savedThemeName) || themes[0];
    setSelectedTheme(savedTheme);
    applyTheme(savedTheme);
  }, []);

  const handleThemeSelect = (theme: Theme) => {
    setSelectedTheme(theme);
    applyTheme(theme);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-primary/50">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl text-primary flex items-center gap-2">
            <Palette /> Cambiar Tema
          </DialogTitle>
          <DialogDescription className="text-foreground/80 pt-4 text-base">
            Elige el color principal de la interfaz.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-4 py-4">
            {themes.map((theme) => {
                const isActive = selectedTheme.name === theme.name;
                const {h, s, l} = theme.primary;
                return (
                    <button
                        key={theme.name}
                        onClick={() => handleThemeSelect(theme)}
                        className={cn(
                            "p-4 rounded-md text-white font-semibold flex items-center justify-between transition-all",
                            isActive ? 'ring-2 ring-offset-2 ring-offset-background ring-white' : 'hover:scale-105'
                        )}
                        style={{ backgroundColor: `hsl(${h}, ${s}%, ${l}%)` }}
                    >
                        <span>{theme.name}</span>
                        {isActive && <Check className="h-5 w-5" />}
                    </button>
                )
            })}
        </div>
        <DialogFooter>
          <Button
            onClick={() => onOpenChange(false)}
            variant="outline"
            className="h-12 w-full"
          >
            Cerrar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ThemeSwitcher;
