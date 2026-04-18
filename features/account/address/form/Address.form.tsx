import { Combobox } from '@/components/common/Combobox';
import { Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CreateAddressController } from '../controller/CreateAddressController';
export default function AddressForm() {
  const createAddressController = CreateAddressController();
  const { form, onSubmit, destinations, open, setOpen, fetchDestinations } = createAddressController;
  const mappedDestinations = destinations.map((item) => ({
    label: `${item.name}, ${item.district}, ${item.city}`,
    value: item.id,
    meta: item,
  }));
  const selectedDestination = form.watch('subdistrictId');

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={'red'} size={'sm'}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Alamat
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Tambah Alamat Baru</DialogTitle>
        </DialogHeader>
        <DialogDescription className="mb-4">Isi form di bawah untuk menambahkan alamat baru ke akun Anda.</DialogDescription>
        <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
          <div className="space-y-2">
            <Label htmlFor="label">Label Alamat</Label>
            <Input id="label" placeholder="Contoh: Rumah, Kantor" {...form.register('label')} />
            {form.formState.errors.label && <p className="text-sm text-destructive">{form.formState.errors.label.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="recipientName">Nama Penerima</Label>
            <Input id="recipientName" placeholder="Nama penerima" {...form.register('recipientName')} />
            {form.formState.errors.recipientName && <p className="text-sm text-destructive">{form.formState.errors.recipientName.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Nomor Telepon</Label>
            <Input id="phone" placeholder="Nomor telepon aktif" {...form.register('phone')} />
            {form.formState.errors.phone && <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>}
          </div>

          <div className="space-y-2">
            <Label>Pilih Area (Kelurahan / Kecamatan)</Label>
            <Combobox
              data={mappedDestinations}
              value={selectedDestination || ''}
              placeholder="Cari Kelurahan / Kecamatan"
              onSearch={(q) => fetchDestinations(q)}
              onChange={(val) => {
                const selected = mappedDestinations.find((d) => d.value === val);
                if (!selected) return;

                const meta = selected.meta;

                form.setValue('subdistrictId', meta.id);
                form.setValue('districtId', meta.districtId || null);
                form.setValue('cityId', meta.cityId || null);
                form.setValue('provinceId', meta.provinceId || null);

                form.setValue('kelurahan', meta.name || '');
                form.setValue('kecamatan', meta.district || '');
                form.setValue('kota', meta.city || '');
                form.setValue('provinsi', meta.provinsi || '');
              }}
            />
            {form.formState.errors.kelurahan && <p className="text-sm text-destructive">Area wajib dipilih</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="kodePos">Kode Pos</Label>
            <Input id="kodePos" placeholder="Kode Pos" {...form.register('kodePos')} />
            {form.formState.errors.kodePos && <p className="text-sm text-destructive">{form.formState.errors.kodePos.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="jalan">Alamat Lengkap</Label>
            <Input id="jalan" placeholder="Nama jalan, gedung, no. rumah" {...form.register('jalan')} />
            {form.formState.errors.jalan && <p className="text-sm text-destructive">{form.formState.errors.jalan.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="detail">Detail (Opsional)</Label>
            <Input id="detail" placeholder="Blok / Patokan (contoh: Pagar Hitam)" {...form.register('detail')} />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Batal
            </Button>
            <Button type="submit">Simpan Alamat</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
