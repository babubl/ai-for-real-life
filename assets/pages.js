/* Inner pages: glossary search, share and print buttons */
(function(){
  var A=window.AIRL;
  var q=document.getElementById('glq');
  if(q){
    var items=[].slice.call(document.querySelectorAll('#gl>div')),count=document.getElementById('glCount'),none=document.getElementById('glNone');
    var run=function(){var t=q.value.trim().toLowerCase(),n=0;items.forEach(function(d){var on=!t||d.textContent.toLowerCase().indexOf(t)>-1;d.hidden=!on;if(on)n++});count.textContent=t?n+' of '+items.length+' terms':items.length+' terms';none.hidden=n>0};
    q.addEventListener('input',run);run();
  }
  document.querySelectorAll('[data-share]').forEach(function(a){a.addEventListener('click',function(){(window.track||function(){})('safety_shared_whatsapp')});a.href='https://wa.me/?text='+encodeURIComponent('Worth 10 minutes for the whole family: how to stay safe from AI scams. '+A.SITE+a.getAttribute('data-share'))});
  var oo=document.getElementById('optout');if(oo){var om=document.getElementById('optoutMsg');var off=function(){try{return localStorage.getItem('airl_optout')==='1'}catch(e){return false}};var paint=function(){oo.textContent=off()?'Turn usage statistics back on':'Turn off usage statistics on this device';om.textContent=off()?'Usage statistics are off on this device.':''};paint();oo.addEventListener('click',function(e){e.preventDefault();try{localStorage.setItem('airl_optout',off()?'0':'1')}catch(x){}if(window.posthog&&window.posthog.opt_out_capturing&&off())window.posthog.opt_out_capturing();paint()})}
  document.querySelectorAll('[data-print]').forEach(function(b){b.addEventListener('click',function(){window.print()})});
})();
