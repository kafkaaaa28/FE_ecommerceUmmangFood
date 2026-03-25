'use client';

import { phoneRequestController } from '../../controllers/phoneRequestController';
import { DialogVerifyOtpPhone } from '../dialog/dialogVerifyPhone';
import { RequestOtpPhone } from '../form/RequestOtpPhone';
type Props = {
  Dataphone: string;
};
export function PhoneVerificationSection({ Dataphone }: Props) {
  const { submit, form, Controller, openDialogPhone, setOpenDialogPhone, phoneValue } = phoneRequestController();
  const hasPhoneFromDb = Boolean(Dataphone);
  const {
    formState: { errors, isSubmitting },
  } = form;

  return (
    <div className="space-y-2">
      <form onSubmit={hasPhoneFromDb ? undefined : submit} className="flex flex-col gap-5">
        <Controller
          control={form.control}
          name="phone"
          render={({ field }) => (
            <RequestOtpPhone Dataphone={Dataphone} disabled={hasPhoneFromDb} hasPhoneFromDb={hasPhoneFromDb} phone={field.value} onphoneChange={field.onChange} phoneError={errors.phone?.message} submitting={isSubmitting} />
          )}
        />
      </form>

      <DialogVerifyOtpPhone phone={phoneValue} open={openDialogPhone} onOpenChange={setOpenDialogPhone} />
    </div>
  );
}
