import logo from '@/assets/jira.svg'

export function LandingHeader() {
  const items: string[] = ["Home", "Products", "About Us", "Contact Us"];

  return (
    <header className=" w-full">
      <nav className='flex justify-between mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-1'>
        <img src={logo} alt="logo"  className='p-2 mx-4'/>
        <ul className="flex items-center gap-8">
          {items.map((item) => (
            <li key={item}>
              <a href="#">{item}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
