import {notFound} from 'next/navigation';
import {db} from '@/lib/db';
import {Page} from '@/components/ui';
import Form from '@/components/Form';
export const metadata={title:'Your order',robots:{index:false}};
export default async function Done({params}){
 const o=db().prepare('SELECT * FROM orders WHERE id=?').get((await params).id);if(!o)notFound();
 return <Page title={o.status==='paid'?'Payment received':'Order created'} text={`Order ${o.id}`}>
  <div className="card max-w-lg space-y-3"><p>{o.title}, ${o.price}. Status: <b className="text-white">{o.status}</b></p>
  {o.status==='pending payment'&&(process.env.STRIPE_SECRET_KEY?<><p>If you have just paid, refresh in a moment before paying again.</p><Form action="pay" hidden={{order:o.id}} button="Pay with Stripe"/></>:<p>Online payment is not set up yet. You have not been charged. Keep this order number.</p>)}</div>
 </Page>;
}
