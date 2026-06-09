import { redirect } from 'next/navigation';
import { auth } from '@/auth/auth.config';
import PaymentCallbackClient from './PaymentCallbackClient';

export default async function PaymentCallbackPage({ params }: { params: Promise<{ id: string; status: string }> }) {
  const session = await auth();
  if (!session?.user) {
    redirect('/login');
  }
  const { id, status } = await params;
  return <PaymentCallbackClient orderId={id} status={status} />;
}
