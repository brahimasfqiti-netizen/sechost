import Link from 'next/link';
import {getServices} from '@/lib/catalog';
import {RATE,LOCATION} from '@/lib/plans';
import {Plan,money,Flag} from '@/components/ui';
import Builder from '@/components/Builder';
import Finder from '@/components/Finder';
export const dynamic='force-dynamic';
export default function Home(){
 const s=getServices(),from=k=>money(s[k].plans[0].price);
 return <div className="wrap">
  <section className="grid items-center gap-10 py-14 lg:grid-cols-2">
   <div><h1 className="!text-5xl md:!text-7xl">Host your server with <span className="shine">Security Host</span></h1>
    <p className="mt-6 max-w-lg text-lg text-neutral-400">Minecraft from {from('minecraft')}/mo and Discord bots from {from('discord')}/mo, with NVMe storage and DDoS protection.</p>
    <div className="mt-8 flex flex-wrap gap-3"><a className="btn" href="#plans">See plans</a><Link className="btn-outline" href="/panel">Open the panel</Link></div>
    <p className="mt-8 flex items-center gap-2 text-neutral-400">Servers in {LOCATION.name} <Flag/></p></div>
   <div className="orbit">
    <svg viewBox="0 0 500 500" aria-hidden="true">{[0,60,120].map(a=><g key={a} transform={`rotate(${a} 250 250)`}><ellipse cx="250" cy="250" rx="230" ry="95" fill="none" stroke="#ffffff55" strokeDasharray="2 9"/><circle r="6" fill="#fff"><animateMotion dur={12+a/20+'s'} repeatCount="indefinite" path="M20 250a230 95 0 1 0 460 0a230 95 0 1 0-460 0"/></circle></g>)}</svg>
    <img src="/logo.png" alt="SECURITY HOST shield"/>
    <p className="float left-0 top-4"><b>{from('minecraft')}</b> Minecraft<br/><b>{from('discord')}</b> Discord bots</p>
    <p className="float right-0 top-0"><b className="text-4xl">24/7</b><br/>ticket support</p>
    <p className="float bottom-0 right-8"><b className="text-4xl">3</b><br/>services</p>
   </div>
  </section>
  <h2 id="plans">Minecraft plans</h2>
  <Finder plans={s.minecraft.plans}/>
  <div className="plans">{s.minecraft.plans.map(p=><Plan key={p.id} plan={p} perks={s.minecraft.perks}/>)}</div>
  <section className="card mt-6 flex flex-wrap items-center justify-between gap-4"><div><h3 className="text-xl">Need something bigger?</h3><p className="text-neutral-400">Custom RAM, CPU and storage around your budget.</p></div><Link className="btn" href="/support">Get a custom quote</Link></section>
  <div className="mt-14 grid gap-5 md:grid-cols-3">{[['▤','Run your own jar','Plugins and modpacks on the Java version you need.'],['⌘','One simple panel','Console, files and power buttons in one place.'],['✉','Help when you need it','Open a ticket or talk to us on Discord.']].map(([i,a,b])=><div key={a} className="card relative !pt-10"><span className="badge">{i}</span><h3 className="text-xl">{a}</h3><p className="mt-2 text-neutral-400">{b}</p></div>)}</div>
  <h2>Or build your own size</h2><div className="mx-auto max-w-xl"><Builder rate={RATE}/></div>
 </div>;
}
