export default function Hero({
    heading,
    subheading,
    buttonText,
  }) {
    return (
      <section className="py-24 text-center">
        <h1 className="text-5xl font-bold">
          {heading}
        </h1>
  
        <p className="mt-4 text-lg">
          {subheading}
        </p>
  
        <button className="mt-6 rounded bg-black px-6 py-3 text-white">
          {buttonText}
        </button>
      </section>
    );
  }