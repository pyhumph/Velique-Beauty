import { useNavigate, useLocation } from 'react-router-dom';

export function useSectionNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return function goToSection(hash) {
    if (location.pathname === '/') {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/#' + hash);
    }
  };
}

export function useGoHome() {
  const navigate = useNavigate();
  const location = useLocation();

  return function goHome() {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };
}
