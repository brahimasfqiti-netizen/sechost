export const config={matcher:'/admin/:path*'};
export function middleware(req){
 const pass=process.env.ADMIN_PASSWORD;
 if(pass&&pass.length>=16&&req.headers.get('authorization')==='Basic '+btoa('admin:'+pass))return;
 return new Response('Admin access required',{status:401,headers:{'WWW-Authenticate':'Basic realm="admin"'}});
}
