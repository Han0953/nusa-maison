import { OrderReceiptView } from '@/components/storefront/pages/OrderReceiptView';

export const metadata = {
  title: 'Tanda Terima Pesanan',
};

export default async function OrderReceiptPage(props: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await props.params;
  return <OrderReceiptView orderNumber={orderNumber} />;
}
