const Logo = ({ size = 'normal' }) => {
  const sizes = {
    small: 'text-xl',
    normal: 'text-2xl',
    large: 'text-3xl',
  };

  return (
    <div className="flex items-center gap-2">
      {/* Icono Zen (círculo con onda) */}
      <div className="relative">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
          <svg
            className="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
      </div>
      
      {/* Texto ZenTasks */}
      <span className={`font-bold ${sizes[size]} bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent`}>
        ZenTasks
      </span>
    </div>
  );
};

export default Logo;