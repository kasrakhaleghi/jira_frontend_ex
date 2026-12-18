import logo from '@/assets/jira.svg'
import { Button } from '@/shared/ui/Button';

export function LandingHeader() {
  const items: string[] = ["Home", "Products", "About Us", "Contact Us"];

  return (
    <header className=" w-full fixed top-0 z-50 bg-white shadow-md">
      <nav className='flex justify-between mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-1'>
        <img src={logo} alt="logo"  className='p-2 mx-4'/>
        <ul className="flex items-center gap-8">
          {items.map((item) => (
            <li key={item}>
              <a href="#">{item}</a>
            </li>
          ))}
        </ul>
        <Button variant="primary" size="sm">Get Started</Button>
      </nav>
    </header>
  );
}
