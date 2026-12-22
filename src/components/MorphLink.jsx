import { flushSync } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { reducedMotion } from '../lib/beads';

/** Link to a bag page. The photo you press grows into the photo on the next page. */
export default function MorphLink({ to, children, ...rest }) {
  const navigate = useNavigate();
  const go = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button || !document.startViewTransition || reducedMotion()) return;
    e.preventDefault();
    const img = e.currentTarget.querySelector('img');
    if (img) img.style.viewTransitionName = 'bag-photo';
    document.startViewTransition(() => {
      if (img) img.style.viewTransitionName = '';
      flushSync(() => navigate(to));
    });
  };
  return <Link to={to} onClick={go} {...rest}>{children}</Link>;
}
