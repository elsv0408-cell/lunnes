import { STATS } from '@/constants/site';

export default function StatsSection() {
  return (
    <section className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.id} className="text-center">
              <div className="mb-2 text-4xl font-bold text-primary md:text-5xl">
                {stat.value}
              </div>
              <div className="mb-1 text-lg font-semibold">{stat.label}</div>
              {stat.change && (
                <div className="text-sm text-muted-foreground">{stat.change}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
