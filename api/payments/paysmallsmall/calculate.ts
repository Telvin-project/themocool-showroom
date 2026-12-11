type Req = import('node:http').IncomingMessage & { body?: any };
interface Res { setHeader(name:string,value:string):this; status(code:number):this; json(body:unknown):this; }
export default function handler(req:Req,res:Res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed.'});}
 const total=Number(req.body?.totalAmount),pct=Number(req.body?.depositPercent),schedule=String(req.body?.schedule||'monthly'),count=Math.max(1,Math.min(24,Math.floor(Number(req.body?.instalmentCount||3))));
 if(!Number.isFinite(total)||total<=0)return res.status(400).json({error:'A valid positive order total is required.'});
 if(!Number.isFinite(pct)||pct<30||pct>90)return res.status(400).json({error:'PaySmallSmall requires a deposit between 30% and 90%.'});
 if(!['daily','weekly','monthly'].includes(schedule))return res.status(400).json({error:'Choose a daily, weekly or monthly payment schedule.'});
 const initialDeposit=Math.ceil(total*pct/100),remainingBalance=Math.max(0,total-initialDeposit),instalmentAmount=Math.ceil(remainingBalance/count),next=new Date();
 if(schedule==='daily')next.setDate(next.getDate()+1);else if(schedule==='weekly')next.setDate(next.getDate()+7);else next.setMonth(next.getMonth()+1);
 return res.status(200).json({totalAmount:total,depositPercent:pct,initialDeposit,remainingBalance,schedule,instalmentCount:count,instalmentAmount,nextDueDate:next.toISOString().slice(0,10),releasePolicy:'Products are released only after the full balance is verified.'});
}