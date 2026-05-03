import './UI.css';

export default function Card({
  children,
  icon,
  title,
  subtitle,
  variant = 'default',
  color,
  onClick,
  className = '',
  id,
  animate = true,
  delay = 0,
}) {
  const style = color ? { '--card-accent': color } : {};
  if (animate && delay) style.animationDelay = `${delay}ms`;

  return (
    <div
      className={`card card-${variant} ${animate ? 'animate-fade-in-up' : ''} ${onClick ? 'card-clickable' : ''} ${className}`}
      style={style}
      onClick={onClick}
      id={id}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
    >
      {icon && <div className="card-icon">{icon}</div>}
      {title && <h3 className="card-title">{title}</h3>}
      {subtitle && <p className="card-subtitle">{subtitle}</p>}
      {children}
    </div>
  );
}
