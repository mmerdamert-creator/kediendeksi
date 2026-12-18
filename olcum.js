(()=>{
// GA4: basic consent mode. Do not load Google until analytics consent is granted.
const id='G-K2Q65DKHDL',key='ke-olcum-v1';
let started=false;
window.dataLayer=window.dataLayer||[];
window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
const tag=window.gtag;
tag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
let choice;
try{choice=localStorage.getItem(key)}catch{}
const panel=document.createElement('aside');
panel.setAttribute('aria-label','Analiz çerezleri');
panel.style.cssText='position:fixed;bottom:12px;left:12px;width:min(420px,calc(100% - 24px));box-sizing:border-box;background:#fffaf0;color:#222;padding:18px;border:1px solid #333;border-radius:16px;box-shadow:0 6px 28px #0002;z-index:99999;font:15px/1.45 system-ui;max-height:80vh;overflow:auto';
panel.innerHTML='<b>Analiz çerezlerine izin verir misin?</b><p style="margin:8px 0 14px;color:inherit;font:inherit">Hangi sayfaların ve araçların kullanıldığını Google Analytics ile ölçmek istiyoruz. Hesaplama değerlerini paylaşmıyoruz. <a style="color:inherit;text-decoration:underline" href="/gizlilik/">Ayrıntılar</a></p>';
function save(v){try{localStorage.setItem(key,v)}catch{}panel.hidden=true;
if(v==='yes'&&choice!=='yes')start();
if(v==='no'&&choice==='yes'){
window['ga-disable-'+id]=true;
tag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
for(const c of document.cookie.split(';')){const n=c.trim().split('=')[0];if(/^_ga($|_)/.test(n))for(const d of ['','; Domain=kediendeksi.com'])document.cookie=n+'=; Max-Age=0; Path=/'+d}
location.reload()}
choice=v}
for(const [v,label] of [['no','Reddet'],['yes','Kabul et']]){
const b=document.createElement('button');b.textContent=label;b.style.cssText='background:#242722;color:white;cursor:pointer;border:none;border-radius:9px;font:bold 15px system-ui;padding:11px 17px;margin:0 8px 0 0;width:auto';b.onclick=()=>save(v);panel.append(b)}
document.body.append(panel);
panel.hidden=!!choice;
const link=document.querySelector('footer a[href="/gizlilik/"]');
if(link){const a=document.createElement('a');a.href='#olcum';a.textContent='Çerez tercihleri';a.onclick=e=>{e.preventDefault();panel.hidden=false;panel.querySelector('button').focus()};link.after(a)}
if(choice==='yes')start();
function start(){
if(started)return;
started=true;
window['ga-disable-'+id]=false;
tag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
tag('js',new Date());
tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:document.referrer?new URL(document.referrer).origin:'',cookie_expires:15552000});
const script=document.createElement('script');script.async=true;script.src='https://www.googletagmanager.com/gtag/js?id=G-K2Q65DKHDL';document.head.append(script);
document.querySelector('form#calc')?.addEventListener('input',e=>{if(e.isTrusted)tag('event','arac_kullanimi',{arac:location.pathname})},{once:true})
}
})();