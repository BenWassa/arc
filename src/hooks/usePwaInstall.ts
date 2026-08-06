import { useCallback, useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface PwaInstall {
  readonly canInstall: boolean;
  readonly install: () => Promise<void>;
}

export function usePwaInstall(): PwaInstall {
  const [prompt, setPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setPrompt(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setPrompt(null);
    };

    addEventListener('beforeinstallprompt', onBeforeInstall);
    addEventListener('appinstalled', onInstalled);
    return () => {
      removeEventListener('beforeinstallprompt', onBeforeInstall);
      removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = useCallback(async () => {
    if (!prompt) return;
    setPrompt(null);
    await prompt.prompt();
    await prompt.userChoice;
  }, [prompt]);

  return { canInstall: prompt !== null, install };
}
