/**
 * Clerk Authentication for Vanilla HTML / JS
 * ------------------------------------------
 * 1. Create an app at https://dashboard.clerk.com/
 * 2. Copy your Publishable Key (pk_test_... or pk_live_...)
 * 3. Paste it into `clerk-config.js` (window.CLERK_PUBLISHABLE_KEY)
 *    OR replace PLACEHOLDER_KEY in CLERK_PUBLISHABLE_KEY below.
 *
 * SECURITY: Never put CLERK_SECRET_KEY in this file or any HTML/browser script.
 */
(() => {
  const PLACEHOLDER_KEY = 'YOUR_CLERK_PUBLISHABLE_KEY';
  const CLERK_PUBLISHABLE_KEY =
    window.CLERK_PUBLISHABLE_KEY || 'pk_test_ZmFtb3VzLWRvZ2Zpc2gtNDYyNy5jbGVyay5hY2NvdW50cy5kZXYk';

  const hasRealKey =
    typeof CLERK_PUBLISHABLE_KEY === 'string' &&
    CLERK_PUBLISHABLE_KEY.trim() !== '' &&
    CLERK_PUBLISHABLE_KEY !== PLACEHOLDER_KEY &&
    /^pk_(test|live)_/.test(CLERK_PUBLISHABLE_KEY.trim());

  const CLERK_APPEARANCE = {
    variables: {
      colorPrimary: '#153D2C',
      colorBackground: '#FAF8F2',
      colorInputBackground: '#FFFFFF',
      colorInputText: '#20251F',
      colorText: '#20251F',
      colorTextSecondary: '#565E55',
      colorNeutral: '#20251F',
      borderRadius: '0px',
      fontFamily: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif",
    },
    elements: {
      card: {
        background: '#FAF8F2',
        border: '1px solid rgba(21, 61, 44, 0.22)',
        boxShadow: '0 24px 64px rgba(14, 43, 30, 0.14)',
      },
      headerTitle: {
        color: '#153D2C',
        fontFamily: "'Cormorant Garamond', Georgia, serif",
      },
      headerSubtitle: { color: '#565E55' },
      formButtonPrimary: {
        backgroundColor: '#153D2C',
        borderRadius: '0px',
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
      },
      footerActionLink: { color: '#B69A62' },
      socialButtonsBlockButton: {
        border: '1px solid rgba(21, 61, 44, 0.24)',
        backgroundColor: '#FFFFFF',
        color: '#20251F',
      },
      dividerLine: { backgroundColor: 'rgba(21, 61, 44, 0.14)' },
      dividerText: { color: '#565E55' },
    },
  };

  function showNotice(targetEl, message) {
    if (!targetEl) return;
    targetEl.innerHTML = message;
    targetEl.hidden = false;
  }

  function getFrontendApiHost(publishableKey) {
    try {
      const encoded = publishableKey.trim().replace(/^pk_(test|live)_/, '');
      const decoded = atob(encoded).replace(/\$$/, '').trim();
      if (decoded && decoded.includes('.')) return decoded;
    } catch (e) { }
    return '';
  }

  function loadScriptTag(src, publishableKey, isUiBundle = false) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.dataset.clerkSdk = 'true';
      if (!isUiBundle && publishableKey) {
        script.setAttribute('data-clerk-publishable-key', publishableKey);
      }
      script.src = src;
      script.addEventListener(
        'load',
        () => {
          if (isUiBundle && window.__internal_ClerkUICtor) resolve();
          else if (!isUiBundle && window.Clerk) resolve(window.Clerk);
          else reject(new Error(`Loaded ${src} but the expected Clerk export was undefined`));
        },
        { once: true }
      );
      script.addEventListener(
        'error',
        () => reject(new Error(`Failed to load script: ${src}`)),
        { once: true }
      );
      document.head.appendChild(script);
    });
  }

  async function loadClerkScript() {
    const pk = CLERK_PUBLISHABLE_KEY.trim();
    const fapi = getFrontendApiHost(pk);
    if (!fapi) throw new Error('Could not derive the Clerk Frontend API domain from the publishable key.');

    if (!window.__internal_ClerkUICtor) {
      await loadScriptTag(`https://${fapi}/npm/@clerk/ui@1/dist/ui.browser.js`, pk, true);
    }
    let clerkGlobal = window.Clerk;
    if (!clerkGlobal) {
      clerkGlobal = await loadScriptTag(
        `https://${fapi}/npm/@clerk/clerk-js@6/dist/clerk.browser.js`,
        pk
      );
    }
    if (typeof clerkGlobal === 'function') {
      return new clerkGlobal(pk);
    }
    if (clerkGlobal && typeof clerkGlobal.load === 'function') {
      return clerkGlobal;
    }
    throw new Error('The Clerk SDK did not expose a usable Clerk instance or constructor.');
  }

  function ensureHeaderAuthControls() {
    const headerActions = document.querySelector(
      '.lux-header .lux-actions, .site-header .header-actions'
    );
    if (!headerActions) return null;

    // Hide the legacy account button when Clerk controls are rendered
    const legacyLoginBtn =
      document.getElementById('login-btn') ||
      document.getElementById('luxSignInBtn');
    if (legacyLoginBtn) {
      legacyLoginBtn.style.display = 'none';
    }

    let wrapper = document.getElementById('clerk-header-auth');
    if (!wrapper) {
      wrapper = document.createElement('div');
      wrapper.id = 'clerk-header-auth';
      wrapper.className = 'clerk-auth-actions';

      const menuBtn =
        document.getElementById('menu-bar') ||
        document.getElementById('luxMenuBtn');
      const primaryCta = headerActions.querySelector('.lux-btn-primary');
      if (primaryCta && primaryCta.parentElement === headerActions) {
        headerActions.insertBefore(wrapper, primaryCta);
      } else if (menuBtn && menuBtn.parentElement === headerActions) {
        headerActions.insertBefore(wrapper, menuBtn);
      } else {
        headerActions.appendChild(wrapper);
      }
    }

    return wrapper;
  }

  function renderSignedOutHeader(container, clerk) {
    if (!container) return;
    container.innerHTML = '';

    const signInBtn = document.createElement('button');
    signInBtn.type = 'button';
    signInBtn.className = 'nav-btn-signin';
    signInBtn.textContent = 'Sign in';

    const getStartedBtn = document.createElement('button');
    getStartedBtn.type = 'button';
    getStartedBtn.className = 'nav-btn-start';
    getStartedBtn.textContent = 'Get started';

    if (clerk) {
      signInBtn.addEventListener('click', () =>
        clerk.openSignIn({
          appearance: CLERK_APPEARANCE,
          signUpUrl: 'signUp.html',
          forceRedirectUrl: window.location.href,
        })
      );
      getStartedBtn.addEventListener('click', () =>
        clerk.openSignUp({
          appearance: CLERK_APPEARANCE,
          signInUrl: 'login.html',
          forceRedirectUrl: window.location.href,
        })
      );
    } else {
      // Graceful navigation fallback before a real Publishable Key is set
      signInBtn.addEventListener('click', () => {
        window.location.href = 'login.html';
      });
      getStartedBtn.addEventListener('click', () => {
        window.location.href = 'signUp.html';
      });
    }

    container.append(signInBtn, getStartedBtn);
  }

  function renderSignedInHeader(container, clerk) {
    if (!container) return;
    container.innerHTML = '';

    const userSlot = document.createElement('div');
    userSlot.className = 'clerk-user-slot';

    const signOutBtn = document.createElement('button');
    signOutBtn.type = 'button';
    signOutBtn.className = 'nav-btn-signin';
    signOutBtn.textContent = 'Sign out';
    signOutBtn.addEventListener('click', () => {
      const signInUrl = new URL('login.html', window.location.href).href;
      clerk.signOut({ redirectUrl: signInUrl });
    });

    container.append(userSlot, signOutBtn);

    clerk.mountUserButton(userSlot, {
      appearance: CLERK_APPEARANCE,
    });
  }

  async function initClerk() {
    const mode = document.body.dataset.clerkPage || 'app';
    const isProtected = document.body.dataset.clerkProtected === 'true';
    const mountEl = document.getElementById('clerk-auth');
    const fallbackEl = document.getElementById('clerk-fallback');
    const noticeEl = document.getElementById('clerk-notice');
    const legacyUserSlot = document.getElementById('clerk-user-button');
    if (legacyUserSlot) legacyUserSlot.hidden = true;

    // Never allow the visual fallback form to grant access on submit
    const fallbackForm = fallbackEl ? fallbackEl.querySelector('form') : null;
    if (fallbackForm) {
      fallbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showNotice(
          noticeEl,
          'Authentication provider is required to sign in. Please wait for Clerk to load.'
        );
      });
    }

    const headerAuth = ensureHeaderAuthControls();
    const signInUrl = new URL('login.html', window.location.href).href;
    const signUpUrl = new URL('signUp.html', window.location.href).href;
    const homeUrl = new URL('home.html', window.location.href).href;

    if (!hasRealKey) {
      if (isProtected) {
        window.location.replace(signInUrl);
        return;
      }
      if (headerAuth) renderSignedOutHeader(headerAuth, null);
      if (mode === 'sign-in' || mode === 'sign-up') {
        showNotice(
          noticeEl,
          'Clerk Auth is ready. Add your <code>CLERK_PUBLISHABLE_KEY</code> in <code>clerk-config.js</code> or <code>clerk-auth.js</code> to enable Clerk modals.'
        );
      }
      return;
    }

    try {
      const clerk = await loadClerkScript();
      await clerk.load({
        ui: { ClerkUI: window.__internal_ClerkUICtor },
        appearance: CLERK_APPEARANCE,
        signInUrl,
        signUpUrl,
        afterSignOutUrl: homeUrl,
      });

      window.clerkAuth = clerk;

      if (mode === 'sign-in' || mode === 'sign-up') {
        if (clerk.isSignedIn) {
          window.location.replace(homeUrl);
          return;
        }

        if (fallbackEl) fallbackEl.hidden = true;
        if (noticeEl) noticeEl.hidden = true;

        if (headerAuth) {
          renderSignedOutHeader(headerAuth, clerk);
        }

        if (!mountEl) return;

        if (mode === 'sign-in') {
          clerk.mountSignIn(mountEl, {
            appearance: CLERK_APPEARANCE,
            signUpUrl,
            forceRedirectUrl: homeUrl,
            signInForceRedirectUrl: homeUrl,
            fallbackRedirectUrl: homeUrl,
          });
        } else {
          clerk.mountSignUp(mountEl, {
            appearance: CLERK_APPEARANCE,
            signInUrl,
            forceRedirectUrl: homeUrl,
            signUpForceRedirectUrl: homeUrl,
            fallbackRedirectUrl: homeUrl,
          });
        }
        return;
      }

      // Enforce authentication on protected pages before revealing content
      if (isProtected) {
        if (!clerk.isSignedIn) {
          window.location.replace(signInUrl);
          return;
        }
        document.documentElement.style.visibility = '';
      }

      // Update navbar reactively on sign-in / sign-out
      const syncHeader = () => {
        if (isProtected && !clerk.isSignedIn) {
          window.location.replace(signInUrl);
          return;
        }
        if (!headerAuth) return;
        if (clerk.isSignedIn || clerk.user) {
          renderSignedInHeader(headerAuth, clerk);
        } else {
          renderSignedOutHeader(headerAuth, clerk);
        }
      };

      syncHeader();
      if (typeof clerk.addListener === 'function') {
        clerk.addListener(syncHeader);
      }
    } catch (err) {
      console.error('Failed to initialize Clerk:', err);
      if (isProtected) {
        window.location.replace(signInUrl);
        return;
      }
      if (headerAuth) renderSignedOutHeader(headerAuth, null);
      if (fallbackEl) fallbackEl.hidden = false;
      const reason = err && err.message ? err.message : String(err);
      if (fallbackEl) fallbackEl.querySelector('form')?.remove();
      if (noticeEl) {
        noticeEl.textContent = `Could not load Clerk SDK: ${reason}`;
        noticeEl.hidden = false;
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initClerk);
  } else {
    initClerk();
  }
})();
