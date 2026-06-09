import { Award, RefreshCw, Shield, Truck } from 'lucide-react';

export function ProductsSectionTrustBadges() {
  return (
    <div className="mt-16 border-t pt-8">
      <div className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
        <div className="flex flex-col items-center gap-2">
          <Truck className="h-8 w-8 text-primary" />
          <p className="font-semibold">Gratis Ongkir</p>
          <p className="text-xs text-muted-foreground">Min. belanja Rp100rb</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Shield className="h-8 w-8 text-primary" />
          <p className="font-semibold">Garansi 100%</p>
          <p className="text-xs text-muted-foreground">Pengembalian 14 hari</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <RefreshCw className="h-8 w-8 text-primary" />
          <p className="font-semibold">Mudah Tukar</p>
          <p className="text-xs text-muted-foreground">Proses cepat & mudah</p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Award className="h-8 w-8 text-primary" />
          <p className="font-semibold">Produk Original</p>
          <p className="text-xs text-muted-foreground">100% asli & berkualitas</p>
        </div>
      </div>
    </div>
  );
}
