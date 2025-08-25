import { getAccountId } from '@entities/user';
import { useAppSelector } from '@shared/lib/hooks';
import { NavLink } from 'react-router-dom';

export const Navigation = ({ onLinkClick }: { onLinkClick?: () => void }) => {
  const accountId = useAppSelector(getAccountId);

  const baseClasses = 'px-3 py-2 rounded-md text-sm font-medium transition';
  const activeClasses = 'bg-gray-900 text-white';
  const inactiveClasses = 'text-gray-300 hover:bg-gray-700 hover:text-white';

  const getClasses = ({ isActive }: { isActive: boolean }) =>
    `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;

  return (
    <ul className="flex flex-col md:flex-row md:gap-2">
      {accountId && (
        <>
          <li>
            <NavLink to="/favorites" className={getClasses} onClick={onLinkClick}>
              Favorites
            </NavLink>
          </li>
          <li>
            <NavLink to="/create-post" className={getClasses} onClick={onLinkClick}>
              Create new post
            </NavLink>
          </li>
          <li>
            <NavLink to="/profile" className={getClasses} onClick={onLinkClick}>
              Profile
            </NavLink>
          </li>
        </>
      )}
      {!accountId && (
        <li>
          <NavLink to="/sign-in" className={getClasses} onClick={onLinkClick}>
            Sign in
          </NavLink>
        </li>
      )}
    </ul>
  );
};
