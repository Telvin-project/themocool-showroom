type Req = import('node:http').IncomingMessage;
interface Res { setHeader(name:string,value:string):this; status(code:number):this; json(body:unknown):this; }
export default function handler(req:Req,res:Res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Method not allowed.'});}
  return res.status(200).json({
    paystackConfigured:Boolean(process.env.PAYSTACK_SECRET_KEY&&process.env.VITE_PAYSTACK_PUBLIC_KEY),
    paystackPublicKey:process.env.VITE_PAYSTACK_PUBLIC_KEY||null,
    credablyConfigured:Boolean(process.env.CREDIBLY_API_KEY),
    credablyApiUrl:process.env.CREDIBLY_BASE_URL||'https://api.credably.ng/v1',
    bankTransferConfigured:true,paySmallSmallConfigured:true,minimumDepositPercent:30
  });
}