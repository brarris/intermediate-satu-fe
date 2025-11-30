const NavLink = ({ href, children }) => {
  return (
    <li>
      <a className="hover:text-primaryDefault" href={href}>
        {children}
      </a>
    </li>
  );
};

export default NavLink;
