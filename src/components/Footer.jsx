export default function Footer() {
  return (
    <footer className="py-12 text-center text-slate-500 border-t border-slate-900">
      <p className="text-xs font-medium tracking-widest uppercase">
        © <span id="year">{new Date().getFullYear()}</span> Rishabh Prajapati —
        Software Developer, Ahmedabad
      </p>
    </footer>
  );
}
