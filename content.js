/* Fills every element marked data-c="section.key" with text from content.json.
   Long texts (data-rich) use a simple format: blank line = new paragraph, "## " = heading,
   "- " = bullet, "1. " = numbered item, **bold**, [link text](https://...). */
(function(){
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function inline(s){
  s=esc(s);
  s=s.replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  s=s.replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:|[a-z0-9_-]+\.html)[^)\s]*)\)/gi,function(m,t,u){var ext=/^https?:/i.test(u);return '<a href="'+u+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+t+'</a>'});
  return s}
function rich(text){
  var out=[],list=null,lt="";
  function close(){if(list){out.push("<"+lt+">"+list.join("")+"</"+lt+">");list=null}}
  String(text||"").replace(/\r/g,"").split(/\n\s*\n/).forEach(function(block){
    var lines=block.split("\n").filter(function(l){return l.trim()});
    if(!lines.length)return;
    lines.forEach(function(l){
      var m;
      if((m=l.match(/^##\s+(.*)/))){close();var id=m[1].toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");out.push('<h2 id="'+id+'">'+inline(m[1])+"</h2>")}
      else if((m=l.match(/^[-*]\s+(.*)/))){if(!list||lt!=="ul"){close();list=[];lt="ul"}list.push("<li>"+inline(m[1])+"</li>")}
      else if((m=l.match(/^\d+[.)]\s+(.*)/))){if(!list||lt!=="ol"){close();list=[];lt="ol"}list.push("<li>"+inline(m[1])+"</li>")}
      else{close();out.push("<p>"+inline(l)+"</p>")}
    });
    close();
  });
  return out.join("\n")}
function get(o,path){return path.split(".").reduce(function(a,k){return a&&a[k]},o)}
window.irRich=rich;window.irEsc=esc;
var ready=fetch("content.json?"+Date.now()).then(function(r){if(!r.ok)throw 0;return r.json()});
window.irContent=ready;
ready.then(function(c){
  document.querySelectorAll("[data-c]").forEach(function(el){
    var v=get(c,el.getAttribute("data-c"));if(v==null||v==="")return;
    if(el.hasAttribute("data-rich"))el.innerHTML=rich(v);else el.textContent=v});
  var t=document.querySelector("meta[name=ir-title]");
  if(t&&c.site){var key=t.getAttribute("content");var pageTitle=get(c,key);document.title=(pageTitle?pageTitle+" | ":"")+(c.site.brand||"ir3d3um")}
}).catch(function(){});
})();
