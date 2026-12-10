export default function LoadingState({ message = 'Preparing gentle essentials...' }) {
  return (
    <div className="py-16 flex flex-col items-center justify-center text-center" role="status">
      <div className="h-9 w-9 rounded-full border-2 border-oat-foam border-t-natural-green animate-spin mb-4" />
      <p className="font-sans text-sm font-semibold text-warm-cocoa/80">{message}</p>
    </div>
  );
}
