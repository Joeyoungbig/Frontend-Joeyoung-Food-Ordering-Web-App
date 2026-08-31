export default function Loader({ message = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-10 h-10 border-4 border-brand-gold border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-brand-gray text-sm">{message}</p>
    </div>
  );
}
