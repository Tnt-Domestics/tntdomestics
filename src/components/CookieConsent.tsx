import { useCallback, useEffect, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Link, useLocation } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from '@/lib/consent';

const PURPOSES: Purpose[] = ['analytics'];
const POLICY_PATH = '/privacy/';
const OPEN_EVENT = 'open-cookie-settings';

/** Opens Cookie settings from any link on the site. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}

type View = 'banner' | 'settings' | null;

const CookieConsent = () => {
  const { pathname } = useLocation();
  const onPolicyPage = pathname.replace(/\/?$/, '/') === POLICY_PATH;
  const [view, setView] = useState<View>(null);
  const [unanswered, setUnanswered] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);

  const refresh = useCallback(() => {
    void needsAnswer(PURPOSES).then((needed) => {
      setUnanswered(needed);
      setView((current) => (needed ? (current ?? 'banner') : current === 'banner' ? null : current));
    });
  }, []);

  useEffect(() => {
    refresh();
    const openSettings = () => {
      setPrivacySignal((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      setAnalyticsOn(readChoice('analytics') === 'granted');
      setView('settings');
    };
    window.addEventListener(OPEN_EVENT, openSettings);
    const stop = onConsentChange(refresh);
    return () => {
      window.removeEventListener(OPEN_EVENT, openSettings);
      stop();
    };
  }, [refresh]);

  const open = view !== null;
  const modal = open && !onPolicyPage;

  // While the dialog blocks the page, the rest of the site can't be reached.
  useEffect(() => {
    const content = document.querySelector<HTMLElement>('[data-site-content]');
    if (!content || !modal) return;
    content.inert = true;
    return () => { content.inert = false; };
  }, [modal]);

  // On the policy page the panel sits at the bottom; pad the page so the policy's end stays readable.
  useEffect(() => {
    if (!open || modal || !panel) return;
    const pad = () => { document.body.style.paddingBottom = `${panel.offsetHeight + 24}px`; };
    pad();
    const observer = new ResizeObserver(pad);
    observer.observe(panel);
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = '';
    };
  }, [open, modal, panel]);

  if (!open) return null;

  const answer = (choice: 'granted' | 'denied') => {
    saveChoices({ analytics: choice });
    setUnanswered(false);
    setView(null);
  };
  const showSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));
  const leaveSettings = () => setView(unanswered ? 'banner' : null);

  const body = view === 'banner' ? (
    <>
      <Dialog.Title className="text-xl font-bold text-foreground mb-3">Your privacy choices</Dialog.Title>
      <Dialog.Description className="text-sm text-muted-foreground leading-relaxed mb-6">
        We count visits without identifying you. If you accept, we also measure clicks and use analytics cookies to
        understand how the site is used. This helps us improve the site. Read our{' '}
        <Link to={POLICY_PATH} className="text-primary underline underline-offset-2">Privacy Policy</Link>.
      </Dialog.Description>
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" className="h-11" onClick={() => answer('denied')}>Reject all</Button>
        <Button type="button" variant="outline" className="h-11" onClick={() => answer('granted')}>Accept all</Button>
      </div>
      <Button type="button" variant="ghost" className="mt-3 h-11 w-full text-muted-foreground" onClick={showSettings}>
        Cookie settings
      </Button>
    </>
  ) : (
    <>
      <Dialog.Title className="text-xl font-bold text-foreground mb-3">Cookie settings</Dialog.Title>
      <Dialog.Description className="text-sm text-muted-foreground leading-relaxed mb-5">
        We count visits without identifying you. Choose what else we may measure. Read our{' '}
        <Link to={POLICY_PATH} className="text-primary underline underline-offset-2">Privacy Policy</Link>.
      </Dialog.Description>
      {privacySignal && (
        <p className="mb-5 rounded-lg bg-muted p-3 text-sm text-foreground">
          Your browser sends a privacy signal (Global Privacy Control), so analytics stays off.
        </p>
      )}
      <ul className="m-0 mb-6 list-none divide-y divide-border rounded-xl border border-border p-0">
        <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-4">
          <div className="min-w-0">
            <p className="font-semibold text-foreground">Necessary</p>
            <p className="text-sm text-muted-foreground">Keeps the site working and remembers this choice.</p>
          </div>
          <span className="shrink-0 text-sm font-medium text-foreground">Always on</span>
        </li>
        <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-4">
          <div className="min-w-0">
            <p id="cookie-analytics-label" className="font-semibold text-foreground">Analytics, provided by Lovable and Google</p>
            <p id="cookie-analytics-help" className="text-sm text-muted-foreground">
              Measures clicks and sets analytics cookies so we can see how the site is used.
            </p>
          </div>
          <Switch
            className="shrink-0"
            aria-labelledby="cookie-analytics-label"
            aria-describedby="cookie-analytics-help"
            checked={!privacySignal && analyticsOn}
            disabled={privacySignal}
            onCheckedChange={setAnalyticsOn}
          />
        </li>
      </ul>
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" className="h-11" onClick={leaveSettings}>
          {unanswered ? 'Back' : 'Cancel'}
        </Button>
        <Button type="button" className="h-11" onClick={() => answer(!privacySignal && analyticsOn ? 'granted' : 'denied')}>
          Save choices
        </Button>
      </div>
    </>
  );

  return (
    <Dialog.Root open modal={modal}>
      <Dialog.Portal>
        {modal && <Dialog.Overlay className="fixed inset-0 z-[60] bg-foreground/60" />}
        <Dialog.Content
          ref={setPanel}
          {...(modal ? { 'aria-modal': true } : {})}
          onOpenAutoFocus={(event) => { if (!modal) event.preventDefault(); }}
          onEscapeKeyDown={(event) => event.preventDefault()}
          onPointerDownOutside={(event) => event.preventDefault()}
          onInteractOutside={(event) => event.preventDefault()}
          className={
            modal
              ? 'fixed left-1/2 top-1/2 z-[61] max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-floating sm:p-8'
              : 'fixed inset-x-0 bottom-0 z-[60] max-h-[80dvh] overflow-y-auto border-t border-border bg-card p-6 shadow-floating'
          }
        >
          <div className="mx-auto max-w-xl">{body}</div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CookieConsent;
