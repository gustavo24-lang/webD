
function Header() {
  return (
    <header className="border-b border-border bg-orange-100 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-foreground">Academy</h1>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#productos"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Productos
            </a>
            <a
              href="#recursos"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Recursos
            </a>
            <a
              href="#academia"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Academia
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
export default Header;