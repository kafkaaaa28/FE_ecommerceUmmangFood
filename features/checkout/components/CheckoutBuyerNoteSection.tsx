import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

type CheckoutBuyerNoteSectionProps = {
  value: string;
  onChange: (value: string) => void;
};

export function CheckoutBuyerNoteSection({ value, onChange }: CheckoutBuyerNoteSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Catatan Pesanan</CardTitle>
        <CardDescription>Opsional. Simpan kebutuhan khusus pembeli agar mudah diteruskan saat order backend sudah dihubungkan.</CardDescription>
      </CardHeader>
      <CardContent>
        <Textarea placeholder="Contoh: kirim sore hari, bungkus terpisah per varian, atau catatan lain." value={value} onChange={(event) => onChange(event.target.value)} />
      </CardContent>
    </Card>
  );
}
