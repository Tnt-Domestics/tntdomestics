import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CallButton({ lightSurface = false }: { lightSurface?: boolean }) {
  return (
    <Button size="lg" variant={lightSurface ? 'default' : 'secondary'} className="shadow-elevated" asChild>
      <a href="tel:830-500-5791">
        <Phone aria-hidden="true" className="w-5 h-5 mr-2" />
        Call Us: 830-500-5791
      </a>
    </Button>
  );
}