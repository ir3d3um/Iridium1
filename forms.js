/* Contact and commission forms. Messages are saved in Iridium's own Google Form ("ir3d3um enquiry"),
   which only she can read; Google can email her about each new response.
   The form link and field codes are set in site-config.js (IR_GFORM). Until it is set, visitors are pointed to Instagram. */
(function(){
var G=window.IR_GFORM||{},OK=/^https:\/\/docs\.google\.com\/forms\/d\/e\/[A-Za-z0-9_-]+\/formResponse$/.test(G.action||"")&&G.fields;
var q=new URLSearchParams(location.search);
document.querySelectorAll("form.irform[data-enquiry]").forEach(function(f){
  var st=f.querySelector(".formstatus"),it=f.querySelector("[name=intent]"),buy=f.querySelector(".buyfields"),art=f.querySelector("[name=artwork]");
  if(q.get("artwork")&&art)art.value=q.get("artwork");
  if(q.get("intent")&&it&&it.tagName==="SELECT"&&it.querySelector('option[value="'+q.get("intent")+'"]'))it.value=q.get("intent");
  function tog(){if(buy&&it)buy.hidden=it.value!=="buy"}
  if(it&&it.tagName==="SELECT"){it.addEventListener("change",tog);tog()}
  var hp=document.createElement("input");hp.type="text";hp.name="_gotcha";hp.tabIndex=-1;hp.autocomplete="off";hp.style.display="none";f.appendChild(hp);
  function say(t,bad){if(st){st.textContent=t;st.classList.toggle("bad",!!bad)}}
  function val(n){var e=f.querySelector("[name="+n+"]");return e&&!(e.closest(".buyfields")&&e.closest(".buyfields").hidden)?String(e.value||"").trim():""}
  f.addEventListener("submit",function(e){
    e.preventDefault();
    if(!OK){say("The message form is being set up. Please message me on Instagram @ir3d3um for now.",1);return}
    if(hp.value)return;
    var what=it?(it.tagName==="SELECT"?it.options[it.selectedIndex].text:it.value):"Enquiry";
    var data={name:val("name"),email:val("email"),intent:what,artwork:val("artwork"),size:val("size"),country:val("country"),phone:val("phone"),message:val("message")};
    var body=new URLSearchParams();
    Object.keys(G.fields).forEach(function(k){if(data[k])body.append(G.fields[k],data[k].slice(0,4000))});
    var b=f.querySelector("button[type=submit],button:not([type])"),label=b?b.textContent:"";
    if(b){b.disabled=true;b.textContent="Sending…"}
    say("");
    var done=function(){if(b){b.disabled=false;b.textContent=label}};
    var timer=setTimeout(function(){done();say("This is taking too long. Please try again, or message me on Instagram @ir3d3um.",1)},20000);
    // Google does not let other websites read its reply, so a finished request counts as sent.
    fetch(G.action,{method:"POST",mode:"no-cors",body:body}).then(function(){
      clearTimeout(timer);
      document.dispatchEvent(new CustomEvent("ir-enquiry",{detail:{piece:data.artwork,intent:what,message:data.message}}));
      if(window.irTrack)window.irTrack("sent",what);
      location.href="thanks.html";
    }).catch(function(){clearTimeout(timer);done();say("Your message could not be sent. Please check your internet and try again, or message me on Instagram @ir3d3um.",1)});
  });
});
})();
