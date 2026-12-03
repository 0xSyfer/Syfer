// syfer.fun/apps/welcome: Stripe sends buyers here after checkout, with ?session_id=cs_…
// Asks Syfer Pay for the Pro key, shows it, and hands it to the Syfer apps installed in this Chrome
// (they accept it from this site only: "externally_connectable" in their manifests).
// The key stays in this page: it isn't saved by the page or sent anywhere else.
(function () {
  var S = window.SYFER || { apps: {} };
  var $ = function (id) { return document.getElementById(id); };
  var wc = $('wc');

  function state(name, title, sub) {
    wc.setAttribute('data-state', name);
    if (title) $('wc-title').textContent = title;
    if (sub != null) $('wc-sub').textContent = sub;
  }

  var sid = new URLSearchParams(location.search).get('session_id') || '';
  if (!S.api) return state('error', 'Checkout isn’t open yet', 'Pro opens with the Chrome Web Store launch.');
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(sid)) {
    return state('error', 'Nothing to unlock here', 'This page opens right after a Syfer checkout. Lost your key? Restore it from any Go Pro button in the app.');
  }

  var tries = 0;
  function claim() {
    fetch(S.api + '/claim?session_id=' + encodeURIComponent(sid), { cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j }; });
      })
      .then(function (res) {
        if (res.status === 409 && tries++ < 20) {
          state('loading', 'Almost there…', 'Stripe is confirming your payment.');
          return setTimeout(claim, 2000);
        }
        if (!res.body || typeof res.body.key !== 'string') {
          return state('error', 'We couldn’t get your key', (res.body && res.body.error ? res.body.error + ' ' : '') + 'Your payment is safe: refresh this page in a minute, or restore the key from the app with your email and receipt number.');
        }
        done(res.body);
      })
      .catch(function () {
        if (tries++ < 6) return setTimeout(claim, 3000);
        state('error', 'We couldn’t reach Syfer Pay', 'Your payment is safe. Check your connection and refresh this page.');
      });
  }

  function done(r) {
    var suite = r.app === 'suite';
    var app = S.apps[r.app];
    var name = suite ? ((S.suite && S.suite.name) || 'Pro') : (app ? app.name + ' Pro' : 'Pro');
    state('done', 'Welcome to ' + name + '!', r.plan === 'lifetime' ? 'Lifetime: it’s yours for good.' : 'Monthly: it renews by itself. Cancel anytime from your Stripe receipt.');
    $('key').textContent = r.key;
    $('keybox').hidden = false;
    $('fine').hidden = false;
    var ids = suite ? Object.keys(S.apps) : [r.app];
    Array.prototype.forEach.call(document.querySelectorAll('.wc .mrow [data-app]'), function (el) {
      el.classList.toggle('on', ids.indexOf(el.getAttribute('data-app')) >= 0);
    });
    activate(ids, r.key);
  }

  // Hand the key to each app that's installed here. If an app isn't (or can't be reached), show how to paste it.
  function activate(ids, key) {
    var list = $('activ');
    var canTalk = !!(window.chrome && chrome.runtime && chrome.runtime.sendMessage);
    var listed = Object.keys(S.apps).some(function (k) { return S.apps[k].store; });
    list.hidden = false;
    ids.forEach(function (id) {
      var app = S.apps[id];
      if (!app) return;
      var li = document.createElement('li');
      li.className = 't-' + id;
      var face = document.querySelector('.wc .mrow [data-app="' + id + '"] svg');
      if (face) li.appendChild(face.cloneNode(true));
      var b = document.createElement('b');
      b.textContent = app.name;
      var st = document.createElement('span');
      st.className = 'st';
      li.appendChild(b);
      li.appendChild(st);
      list.appendChild(li);
      function manual(text) {
        st.textContent = text;
        $('manual').hidden = false;
      }
      // An app not on the Chrome Web Store yet, while others are: nothing to paste, the key turns it on when it lands.
      if (!app.store && listed) return void (st.textContent = 'Coming soon: this key turns it on');
      if (!app.extensionId || !canTalk) return manual('Paste the key in ' + app.name);
      st.textContent = 'Activating…';
      try {
        chrome.runtime.sendMessage(app.extensionId, { type: 'syfer:activate', key: key }, function (res) {
          if (chrome.runtime.lastError || !res) return manual('Not installed here: paste the key once it is');
          if (!res.ok) return manual(res.error || 'Paste the key in ' + app.name);
          li.classList.add('ok');
          st.textContent = 'Pro is on';
        });
      } catch (e) {
        manual('Paste the key in ' + app.name);
      }
    });
  }

  $('copy').addEventListener('click', function () {
    var key = $('key').textContent;
    var btn = this;
    function copied() {
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = 'Copy key'; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(key).then(copied, select);
    } else select();
    function select() {
      var range = document.createRange();
      range.selectNodeContents($('key'));
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  });

  claim();
})();
