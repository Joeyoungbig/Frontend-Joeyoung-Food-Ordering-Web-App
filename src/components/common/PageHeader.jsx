export default function PageHeader({ title, subtitle }) {
  return (
    <div className="bg-brand-brown text-white py-10 sm:py-14">
      <div className="container-custom text-center">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">{title}</h1>
        {subtitle && (
          <p className="text-brand-cream/80 text-sm sm:text-base max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
