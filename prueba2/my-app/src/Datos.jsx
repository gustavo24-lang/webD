export function FeaturesSection2() {
  const features = [
    {
      icon: "⚡",
      title: "Ejecución Automática",
      description:
        "Optimiza el trading de ingresos fijos con ejecución automatizada. Nuestro bot ejecuta operaciones 24/7 sin intervención manual.",
    },
    {
      icon: "🛡️",
      title: "Gestión de Riesgos",
      description:
        "Crea políticas de riesgo personalizadas, monitorea órdenes abiertas y toma decisiones inteligentes para proteger tu capital.",
    },
    {
      icon: "📊",
      title: "Estrategias Personalizadas",
      description:
        "Construye indicadores, automatiza reinversión y rebalanceo, y crea estrategias de trading únicas para tu perfil de riesgo.",
    },
  ]

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <section key={index} className="border-0 shadow-sm bg-card">
              <section className="p-8">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </section>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-0 shadow-sm bg-card">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold mb-3 text-card-foreground">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}   
export default FeaturesSection2;