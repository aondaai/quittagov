const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

if (header && toggle && navigation) {
  const compact = window.matchMedia('(max-width: 1024px)');

  function setExpanded(expanded) {
    toggle.setAttribute('aria-expanded', String(expanded));
    navigation.hidden = compact.matches && !expanded;
  }

  function matchLayout() {
    header.toggleAttribute('data-enhanced', compact.matches);
    toggle.hidden = !compact.matches;
    setExpanded(false);
  }

  toggle.addEventListener('click', () => {
    setExpanded(toggle.getAttribute('aria-expanded') === 'false');
  });
  header.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      toggle.focus();
    }
  });
  navigation.addEventListener('click', (event) => {
    if (compact.matches && event.target instanceof Element && event.target.closest('a')) {
      setExpanded(false);
    }
  });
  compact.addEventListener('change', matchLayout);
  matchLayout();
}
