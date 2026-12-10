import { useRegisterSW } from 'virtual:pwa-register/react';
import { UpdateToast } from './UpdateToast';

/** 註冊 service worker；有新版本或可以離線時，用 UpdateToast 溫和地告訴使用者 */
export function PwaPrompt() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW();

  return (
    <UpdateToast
      needRefresh={needRefresh}
      offlineReady={offlineReady}
      onUpdate={() => void updateServiceWorker(true)}
      onClose={() => {
        setNeedRefresh(false);
        setOfflineReady(false);
      }}
    />
  );
}
