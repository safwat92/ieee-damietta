import Image from "next/image";
import NavLink from "./NavLink";
import Link from "next/link";
import MobileNavButton from "./MobileNavButton";
// import { DropdownMenuDemo } from "./NavDropDownMenu";

const Nav = async () => {
  return (
    <nav className="mx-4 md:mx-32 px-6 bg-slate-700/20 backdrop-blur-lg border-b border-[#ffffff1a] shadow sticky top-3 rounded-full z-100">
      <div className="flex justify-between items-center py-3 w-full z-10">
        <Link href={"/"} className="logo flex items-center">
          <Image
            src="/images/logo.jpg"
            className="rounded-full"
            alt="IEEE"
            width={50}
            height={50}
          />
          <span className="text-ieee-primary text-2xl font-bold ml-3">
            IEEE Damietta
          </span>
        </Link>
        <ul className="hidden lg:flex items-center gap-6 mr-16">
          <NavLink name="home" route="/tracks/micro" />
          <NavLink name="Instructors" route="#instructors" />
          <NavLink name="Technical Support" route="#technical-support" />
          <NavLink name="Sessions" route="#sessions" /> 
        </ul>
        <ul className="hidden lg:flex text-white items-center gap-6">
            <Link
              href="#final-projects"
              className="px-6 py-2 font-bold rounded-full text-white bg-ieee-primary hover:bg-[#004494] transition-colors"
            >
              Final Projects
            </Link>
        </ul>

      <MobileNavButton />
      </div>
    </nav>
  );
};

export default Nav;
