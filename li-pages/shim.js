/* Long i = i_e fixes: plays the fixed word clips and the fixed lesson data from GitHub Pages,
   while the page itself (copied from Vercel) loads everything else from Vercel. */
(function(){
var GH='https://caligal91.github.io/pioneers-quiz/';
var FIX={pip:1,dice:1,bite:1,fin:1,hid:1,map:1,mime:1,hive:1,chime:1,pony:1};
function fix(u){
  try{
    var s=String(u); var a=new URL(s,document.baseURI).href;
    var m=a.match(/\/audio\/w\/([a-z]+)\.mp3/);
    if(m&&FIX[m[1]]) return GH+'games/audio/w/'+m[1]+'.mp3?v=1214';
    if(/\/lessons\/long-i-ie\.json/.test(a)) return GH+'lessons/long-i-ie.json?v=1214';
    var r=a.match(/\/reader\/books\/(clive-s-bike|the-big-hike)\.json/);
    if(r) return GH+'reader/books/'+r[1]+'.json?v=1214';
    if(/\/reader\/books\/clive-s-bike\/p13\.jpg/.test(a)) return GH+'reader/books/clive-s-bike/p13.jpg?v=1214';
  }catch(e){}
  return u;
}
var of=window.fetch; window.fetch=function(u,o){ if(typeof u==='string') u=fix(u); else if(u&&u.url){ var f=fix(u.url); if(f!==u.url) u=f; } return of.call(this,u,o); };
var A=window.Audio; window.Audio=function(s){ var a=s===undefined?new A():new A(fix(s)); return a; }; window.Audio.prototype=A.prototype;
var d=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'src');
if(d&&d.set) Object.defineProperty(HTMLMediaElement.prototype,'src',{get:d.get,set:function(v){d.set.call(this,fix(v));},configurable:true});
var di=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
if(di&&di.set) Object.defineProperty(HTMLImageElement.prototype,'src',{get:di.get,set:function(v){di.set.call(this,fix(v));},configurable:true});
var sa=Element.prototype.setAttribute; Element.prototype.setAttribute=function(n,v){ if(n==='src'&&(this instanceof HTMLMediaElement||this instanceof HTMLImageElement)) v=fix(v); return sa.call(this,n,v); };
})();
