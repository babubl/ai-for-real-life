/* AI for software teams page: saves 30-day plan ticks on this device */
(function(){
  var A=window.AIRL,store=A.store,KEY='airl_teams_plan';
  var done=store.json(KEY,{});
  var t=window.track||function(){};
  document.querySelectorAll('.plan').forEach(function(p){
    var boxes=[].slice.call(p.querySelectorAll('input[type=checkbox]')),prog=p.querySelector('.plan-prog'),role=p.getAttribute('data-plan');
    var paint=function(){var n=boxes.filter(function(b){return b.checked}).length;prog.textContent=n===boxes.length?'All '+n+' done. Well done, now teach one teammate.':n+' of '+boxes.length+' done · saved on this device only'};
    boxes.forEach(function(b){
      b.checked=!!done[b.dataset.k];
      b.addEventListener('change',function(){if(b.checked)done[b.dataset.k]=1;else delete done[b.dataset.k];store.set(KEY,JSON.stringify(done));paint();if(b.checked)t('teams_plan_ticked',{role:role,item:b.dataset.k})});
    });
    paint();
  });
  document.querySelectorAll('[data-role]').forEach(function(a){a.addEventListener('click',function(){t('teams_role_picked',{role:a.getAttribute('data-role')})})});
})();
