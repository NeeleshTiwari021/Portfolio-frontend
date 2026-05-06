export default function Skills({ skills }) {
  return (
    <section className="p-16 bg-black text-white">
      <h2 className="text-4xl font-bold text-center mb-10">Skills</h2>

      <div className="grid md:grid-cols-3 gap-10 text-center">

        {Object.entries(skills).map(([key, values], i) => (
          <div key={i}>
            <h3 className="text-xl font-semibold capitalize mb-4">{key}</h3>

            <div className="flex flex-wrap justify-center gap-2">
              {values.map((s, i) => (
                <span key={i} className="px-3 py-1 border rounded-full">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}