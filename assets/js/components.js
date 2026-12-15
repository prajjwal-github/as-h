/* ==========================================================================
   PCCOE – DEPARTMENT OF APPLIED SCIENCES AND HUMANITIES
   Shared Partial Loader (header, footer, video card, section sidebars)
   ========================================================================== */
(function () {
  var file = location.pathname.split('/').pop().replace(/\.html$/, '').toLowerCase();
  var current = (file === '' ? 'index' : file) + '.html';

  async function loadSlot(selector, url) {
    var slots = document.querySelectorAll(selector);
    if (!slots.length) return;
    var res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('Failed to load ' + url + ' (' + res.status + ')');
    var html = await res.text();
    slots.forEach(function (el) { el.innerHTML = html; });
  }

  function resolveSidebarFile() {
    var sideSlot = document.getElementById('side-menu');
    if (!sideSlot) return null;
    var explicit = sideSlot.getAttribute('data-sidebar');
    if (explicit) return 'partials/sidebar-' + explicit.toLowerCase() + '.html';

    var map = {
      'aboutus.html': 'about', 'hod.html': 'about',
      'infrastructure.html': 'about', 'gallery.html': 'about', 'contactus.html': 'about',

      'people.html': 'people', 'admin.html': 'people', 'staff-satisfaction-survey.html': 'people',

      'bos.html': 'academics', 'acteam.html': 'academics', 'class-teachers.html': 'academics',
      'academics.html': 'academics', 'syllabus.html': 'academics', 'dac.html': 'academics',
      'humanities.html': 'academics', 'applied-sciences.html': 'academics', 'e_contents.html': 'academics',
      'timetable.html': 'academics', 'results.html': 'academics', 'download.html': 'academics',
      'upcomingevents.html': 'academics', 'openelectiveregistration.html': 'academics',

      'exam.html': 'exam', 'examcordinator.html': 'exam', 'examprocessflow.html': 'exam',
      'examinstructions.html': 'exam', 'examschedule.html': 'exam',

      'r-icordinator.html': 'research', 'publication.html': 'research',
      'intellectual-property-rights.html': 'research', 'research-funding.html': 'research',
      'faculty-development-training-activities.html': 'research', 'researchfacilities.html': 'research',
      'research-in.html': 'research', 'sig.html': 'research', 'publication-patent.html': 'research',
      'researchgroups.html': 'research', 'r-ievents.html': 'research', 'r-inews.html': 'research',
      'icgams2k22.html': 'research',

      'studdev-wel.html': 'students', 'studachieve.html': 'students',
      'art-circle-and-swartarang.html': 'students', 'studactivity.html': 'students',
      'isr.html': 'students', 'lifeskill.html': 'students', 'student-satisfaction-survey.html': 'students',

      'spectrum.html': 'featured', 'friendscubical.html': 'featured', 'miniproject.html': 'featured',
      'industrialvisit.html': 'featured', 'languagelab.html': 'featured', 'feature_lifeskill.html': 'featured',
      'inaug.html': 'featured', 'registration.html': 'featured', 'meeting.html': 'featured',
      'sponsers.html': 'featured', 'deco.html': 'featured', 'team.html': 'featured',
      'chem.html': 'featured', 'epara.html': 'featured', 'electrica.html': 'featured',
      'geo.html': 'featured', 'high.html': 'featured', 'vale.html': 'featured',
      'wow.html': 'featured', 'tth.html': 'featured'
    };
    return 'partials/sidebar-' + (map[current] || 'about') + '.html';
  }

  function markActiveStates() {
    var aliases = {
      'inaug.html': 'spectrum.html',
      'registration.html': 'spectrum.html',
      'meeting.html': 'spectrum.html',
      'sponsers.html': 'spectrum.html',
      'deco.html': 'spectrum.html',
      'team.html': 'spectrum.html',
      'chem.html': 'spectrum.html',
      'epara.html': 'spectrum.html',
      'electrica.html': 'spectrum.html',
      'geo.html': 'spectrum.html',
      'high.html': 'spectrum.html',
      'vale.html': 'spectrum.html',
      'wow.html': 'spectrum.html',
      'tth.html': 'spectrum.html',
      'openelectiveregistration.html': 'syllabus.html'
    };
    var navMatch = aliases[current] || current;

    document.querySelectorAll('.site-navigation .nav-item').forEach(function (item) {
      var links = item.querySelectorAll('a.nav-link-btn, a.dropdown-item-link');
      links.forEach(function (a) {
        var href = (a.getAttribute('href') || '').split('#')[0].split('/').pop().toLowerCase();
        if (href && href === navMatch) {
          a.classList.add('active');
          a.setAttribute('aria-current', 'page');
          item.classList.add('active');
        }
      });
    });

    document.querySelectorAll('#side-menu a').forEach(function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0].split('/').pop().toLowerCase();
      if (href && href === navMatch) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
    });
  }

  var sideFile = resolveSidebarFile();
  var tasks = [
    loadSlot('#site-header', 'partials/site-header.html'),
    loadSlot('#site-footer', 'partials/site-footer.html'),
    loadSlot('#video-card', 'partials/video-card.html')
  ];
  if (sideFile) {
    tasks.push(loadSlot('#side-menu', sideFile));
  }

  Promise.all(tasks)
    .then(function () {
      markActiveStates();
      window.__ashShellReady = true;
      document.dispatchEvent(new CustomEvent('ash:shell-ready'));
    })
    .catch(function (err) {
      console.error('Failed to load shared AS&H partials:', err);
    });
})();
