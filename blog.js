(function(){
function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function nice(d){try{return new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}catch(e){return d}}
var want=new URLSearchParams(location.search).get("post");
fetch("blog.json?"+Date.now()).then(function(r){return r.json()}).then(function(all){
  var today=new Date().toISOString().slice(0,10);var posts=all.filter(function(p){return p.status==="published"&&(p.date||"")<=today}).sort(function(a,b){return (b.date||"").localeCompare(a.date||"")});
  if(want){
    var p=posts.find(function(x){return x.slug===want});
    if(p){$("bloglist").hidden=true;$("post").hidden=false;$("ptitle").textContent=p.title;$("pdate").textContent=nice(p.date);
      if(p.cover){$("pcover").src=p.cover;$("pcover").alt=p.title;$("pcover").hidden=false}
      $("pbody").innerHTML=window.irRich?window.irRich(p.body):window.irEsc(p.body);document.title=p.title+" | ir3d3um";return}
  }
  var box=$("posts");
  if(!posts.length){box.appendChild(el("p","hint","The first post is on its way."));return}
  posts.forEach(function(p){
    var a=el("a","postcard");a.href="blog.html?post="+encodeURIComponent(p.slug);
    if(p.cover){var i=new Image();i.src=p.cover;i.alt="";i.loading="lazy";a.appendChild(i)}
    var t=el("div","pc-text");t.appendChild(el("p","pdate",nice(p.date)));t.appendChild(el("h2","",p.title));if(p.excerpt)t.appendChild(el("p","",p.excerpt));t.appendChild(el("span","more","Read more →"));
    a.appendChild(t);box.appendChild(a)});
}).catch(function(){$("posts").textContent="Posts could not be loaded. Please refresh the page."});
})();
