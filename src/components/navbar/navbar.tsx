// Impor yang sudah dibersihkan
import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";

// Interface MenuItem yang lebih sederhana
interface MenuItem {
  title: string;
  url: string;
}

interface Navbar1Props {
  logo?: {
    src: string;
    alt: string;
    title: string;
  };
  menu?: MenuItem[];
  auth?: {
    login: {
      title: string;
      url: string;
    };
    signup: {
      title: string;
      url: string;
    };
  };
}

const Navbar1 = ({
  logo = {
    src: "/cafetaria-logo/logos.png",
    alt: "logo",
    title: "Cafetaria",
  },
  menu = [
    { title: "Home", url: "/" },
    { title: "Menu", url: "/menu" },
    { title: "Blog", url: "/blog" },
  ],
  auth = {
    login: { title: "Login", url: "/login" },
    signup: { title: "Sign up", url: "/register" },
  },
}: Navbar1Props) => {
  return (
    <section className="py-4">
      <div className="container">
        {/* Desktop Menu */}
        <nav className="hidden justify-between lg:flex">
          <div className="flex items-center gap-6 ">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo.src} className="max-h-10 dark:invert" alt={logo.alt} />
              <span className="text-[#3B060A] text-xl font-semibold tracking-tighter">{logo.title}</span>
            </Link>
            <NavigationMenu>
              <NavigationMenuList className="gap-2">{menu.map((item) => renderMenuItem(item))}</NavigationMenuList>
            </NavigationMenu>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm">
              <Link to={auth.login.url}>{auth.login.title}</Link>
            </Button>
            <Button asChild size="sm" variant="green">
              <Link to={auth.signup.url}>{auth.signup.title}</Link>
            </Button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div className="block lg:hidden">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo.src} className="max-h-8 dark:invert" alt={logo.alt} />
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="size-4" />
                </Button>
              </SheetTrigger>
              <SheetContent className="overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>
                    <Link to="/" className="flex items-center gap-2">
                      <img src={logo.src} className="max-h-8 dark:invert" alt={logo.alt} />
                      <span className="text-[#3B060A] text-xl font-semibold tracking-tighter">{logo.title}</span>
                    </Link>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex h-full flex-col justify-between pb-8 pt-6">
                  <div className="flex flex-col gap-4">{menu.map((item) => renderMobileMenuItem(item))}</div>
                  <div className="flex flex-col gap-3">
                    <Button asChild variant="outline">
                      <Link to={auth.login.url}>{auth.login.title}</Link>
                    </Button>
                    <Button asChild variant="green">
                      <Link to={auth.signup.url}>{auth.signup.title}</Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </section>
  );
};


const renderMenuItem = (item: MenuItem) => {
  return (
    <NavigationMenuItem key={item.title}>
      <Link
        to={item.url}
        className="group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50"
      >
        {item.title}
      </Link>
    </NavigationMenuItem>
  );
};

const renderMobileMenuItem = (item: MenuItem) => {
  return (
    <Link key={item.title} to={item.url} className="text-lg font-semibold">
      {item.title}
    </Link>
  );
};

export { Navbar1 };
