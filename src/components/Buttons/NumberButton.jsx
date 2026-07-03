export function Button({ children, onClick, backgroundImage }) {
  const baseStyles = 'w-full h-25 text-lg font-semibold rounded-lg transition active:scale-95 flex items-end justify-center pb-2';

  const buttonStyle = backgroundImage ? {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'contain',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  } : {};

  return (
    <button
      className={baseStyles}
      onClick={onClick}
      style={buttonStyle}
    >
      <span
        style={{
          color: '#553021',
          fontSize: '1.7em',
          fontWeight: '900',
          paddingBottom: '0.7rem',
          textShadow: `
          0 -1px 1px rgba(255,255,255,0.08),
          0 2px 2px rgba(175, 61, 61, 0.25),
          1px 1px 1px rgba(0,0,0,0.15)
        `,
        }}
      >
        {children}
      </span>
    </button>
  );
}
