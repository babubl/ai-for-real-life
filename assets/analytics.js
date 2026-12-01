/* AI for Real Life: anonymous usage analytics (PostHog) and page feedback.
   ============================== CONFIG ==============================
   Paste your PostHog Project API key (starts with phc_) and pick the host:
   US Cloud: https://us.i.posthog.com   EU Cloud: https://eu.i.posthog.com
   Leave the key empty to switch analytics off completely. */
var AIRL_ANALYTICS = {
  key: '',
  host: 'https://us.i.posthog.com'
};
/* ==================================================================== */
(function(){
  var cfg = AIRL_ANALYTICS;
  var queue = [];
  /* track(name, props): safe to call anywhere; no-op when analytics is off */
  window.track = function(name, props){
    try{
      props = props || {};
      props.page = location.pathname.split('/').pop() || 'index.html';
      if (window.posthog && window.posthog.capture) window.posthog.capture(name, props);
      else if (cfg.key) queue.push([name, props]);
    }catch(e){}
  };
  if (!cfg.key || /^(localhost|127\.)/.test(location.hostname) || location.protocol === 'file:') return;
  try{ if (localStorage.getItem('airl_optout') === '1') return; }catch(e){}

  var s = document.createElement('script');
  s.async = true;
  s.src = cfg.host.replace('.i.posthog.com', '-assets.i.posthog.com') + '/static/array.js';
  s.onload = function(){
    try{
      window.posthog.init(cfg.key, {
        api_host: cfg.host,
        person_profiles: 'identified_only',   /* anonymous visitors only, cheaper and more private */
        capture_pageview: true,
        capture_pageleave: true,
        autocapture: true,
        persistence: 'localStorage',
        session_recording: { maskAllInputs: true, maskTextSelector: '.ph-mask' },
        respect_dnt: true
      });
      queue.forEach(function(q){ window.posthog.capture(q[0], q[1]); });
      queue = [];
    }catch(e){}
  };
  document.head.appendChild(s);
})();

/* Page feedback box: added above the footer on every page */
(function(){
  var foot = document.querySelector('.site-foot');
  if (!foot) return;
  var box = document.createElement('section');
  box.className = 'fb';
  box.setAttribute('aria-labelledby', 'fbTitle');
  box.innerHTML =
    '<div class="container fb-in">' +
      '<div><h2 id="fbTitle" class="fb-q">Was this page helpful?</h2><p class="small muted">Your answer is anonymous and helps improve the site.</p></div>' +
      '<div class="fb-act">' +
        '<div class="btn-row"><button type="button" class="btn btn-secondary" data-v="yes">👍 Yes</button><button type="button" class="btn btn-secondary" data-v="no">👎 Not really</button></div>' +
        '<form class="fb-more" hidden><label for="fbText" class="small">What would make it better? (optional)</label><textarea id="fbText" rows="3" maxlength="600"></textarea><button type="submit" class="btn btn-primary">Send</button></form>' +
        '<p class="fb-done" role="status" hidden>Thank you. Your feedback has been noted.</p>' +
      '</div>' +
    '</div>';
  foot.parentNode.insertBefore(box, foot);
  var vote = null, more = box.querySelector('.fb-more'), done = box.querySelector('.fb-done');
  box.querySelectorAll('[data-v]').forEach(function(b){
    b.addEventListener('click', function(){
      vote = b.getAttribute('data-v');
      window.track('page_feedback', { helpful: vote });
      box.querySelector('.btn-row').hidden = true;
      more.hidden = false;
      box.querySelector('#fbText').focus();
    });
  });
  more.addEventListener('submit', function(e){
    e.preventDefault();
    var t = box.querySelector('#fbText').value.trim();
    if (t) window.track('page_feedback_comment', { helpful: vote, comment: t.slice(0, 600) });
    more.hidden = true; done.hidden = false;
  });
})();
