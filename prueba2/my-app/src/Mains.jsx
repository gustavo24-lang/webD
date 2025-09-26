export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-32 bg-orange-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <section className="mb-6 bg-stone-800 rounded-2xl text-white inline-block px-2">
            🚀  Lorem Ipsum is simply dummy text of the printing
          </section>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance mb-6">
             Lorem Ipsum
            <br />
            <span className=" text-amber-600">Lorem Ipsum is simply dummys</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground text-yellow-700 mb-8 max-w-2xl mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 15000
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <section size="lg" className="text-white px-8 bg-amber-600 rounded-2xl py-1 hover:bg-yellor-500 hover:scale-110 transition-transform">
              Solicitar Acceso
            </section>
            <section variant="outline" size="lg" className="text-white px-8 bg-amber-600 rounded-2xl py-1 hover:bg-yellor-500 hover:scale-110 transition-transform">
              Ver Demo
            </section>
          </div>
        </div>
      </div>
    </section>
  )
}
export default HeroSection;