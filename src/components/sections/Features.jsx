export default function Features({
    items,
  }) {
    return (
      <section className="py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <div
              key={item}
              className="rounded border p-4"
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    );
  }