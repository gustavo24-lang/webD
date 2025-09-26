export function StatsSection() {
  const stats = [
    {
      value: "98%",
      label: "Precisión",
      description: "en señales de trading",
    },
    {
      value: "24/7",
      label: "Operación",
      description: "sin interrupciones",
    },
    {
      value: "+300%",
      label: "ROI Promedio",
      description: "en 12 meses",
    },
    {
      value: "5min",
      label: "Setup",
      description: "configuración rápida",
    },
  ]

  return (
    <section className="py-20 bg-amber-100 text-secondary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-lg font-medium mb-1">{stat.label}</div>
              <div className="text-sm text-secondary-foreground/80">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default StatsSection;