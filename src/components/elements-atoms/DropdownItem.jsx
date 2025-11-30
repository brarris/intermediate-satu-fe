const DropdownItem = ({ href, iconSrc, label }) => {
  return (
    <li className="py-1">
      <a
        href={href}
        className="flex items-center gap-3 px-4 py-2 text-sm text-white hover:text-primaryDefault"
      >
        <img className="h-5 w-5" src={iconSrc} alt={`icon for ${label}`} />
        {label}
      </a>
    </li>
  );
};

export default DropdownItem;
