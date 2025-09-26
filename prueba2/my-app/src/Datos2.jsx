export function CTASection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section className="bg-primary text-primary-foreground border-0">
          <section className="p-12 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">
              Lorem Ipsum is simply dummy text of the printing
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-pretty">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <section size="lg" variant="secondary" className="text-base px-8">
                Empezar Gratis
              </section>
              <section
                size="lg"
                variant="outline"
                className="text-base px-8 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              >
                Agendar Demo
              </section>
            </div>
          </section>
        </section>
      </div>
    </section>
  )
}
export default CTASection;