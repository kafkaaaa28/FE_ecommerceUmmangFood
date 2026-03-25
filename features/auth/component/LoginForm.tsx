'use client';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Checkbox } from '@/components/ui/checkbox';
import { LoadingButton } from '@/components/common/ButtonLoading';
type Props = {
  email: string;
  onEmailChange: (value: string) => void;
  emailError?: string;
  submitting: boolean;
};

export function LoginForm({ email, onEmailChange, emailError, submitting }: Props) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="ummangfood@gmail.com" className="focus-visible:ring-2 focus-visible:ring-red-400" value={email} onChange={(e) => onEmailChange(e.target.value)} required />
        {emailError && <p className="text-sm text-red-500">{emailError}</p>}
      </div>
      <Field orientation="horizontal">
        <Checkbox id="terms-checkbox" name="terms-checkbox" />
        <Label htmlFor="terms-checkbox" className="text-sm text-muted-foreground">
          Remember Me
        </Label>
      </Field>
      <LoadingButton type="submit" variant={'red'} isLoading={submitting}>
        {submitting ? 'Mengirim...' : 'Kirim OTP'}
      </LoadingButton>
    </div>
  );
}
