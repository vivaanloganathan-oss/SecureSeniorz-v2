export default function FraudStats() {
  return <section className="bg-blue-50 text-center px-5 py-14 text-slate-900">
    <h2 className="text-3xl font-bold">Internet crime reported by people aged 60 and older</h2>
    <div className="mx-auto max-w-5xl grid sm:grid-cols-3 gap-8 my-9 text-lg">
      {[['201,266','complaints in 2025'], ['$7.75 billion','in reported losses'], ['59%','increase in losses since 2024']].map(([value,label]) =>
        <p key={label}><strong className="block text-4xl text-blue-800 mb-2">{value}</strong>{label}</p>)}
    </div>
    <a className="underline text-blue-800" href="https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf#page=44">FBI Internet Crime Report 2025 (PDF), page 44</a>
  </section>
}
