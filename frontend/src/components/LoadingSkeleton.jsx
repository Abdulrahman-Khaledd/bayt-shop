export default function LoadingSkeleton({ cards = 3 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
      {Array.from({ length: cards }).map((_, index) => (
        <div key={index} className="rounded-luxe bg-white/70 p-4 shadow-premium animate-pulse">
          <div className="h-52 rounded-luxe bg-primary/20" />
          <div className="mt-4 h-5 rounded bg-primary/15" />
          <div className="mt-3 h-4 rounded bg-primary/10" />
          <div className="mt-2 h-4 rounded bg-primary/10 w-4/5" />
          <div className="mt-5 h-10 rounded-pill bg-secondary/20" />
        </div>
      ))}
    </div>
  );
}
