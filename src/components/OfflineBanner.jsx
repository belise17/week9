import { WifiOff } from "lucide-react";

export default function OfflineBanner({ isOnline }) {
  if (isOnline) return null;

  return (
    <div className="offline-banner" role="status">
      <WifiOff size={17} aria-hidden="true" />
      You're offline. Some information may be out of date.
    </div>
  );
}
