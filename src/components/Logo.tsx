import LogoIcon from '@/images/logos/LOGO.png';

export function Logo(props: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className="flex items-center space-x-2"
      style={{
        display: 'flex',
      }}
      {...props}
    >
      {/* Icon */}
      <img src={LogoIcon} width={40} height={40} alt="Wyecare Solutions Logo" />

      {/* Text */}
      {/* <div className="ml-3 flex flex-col leading-tight">
        <span className="text-xl font-bold text-slate-900">
          Wye<span className="text-slate-">care</span>
        </span>
        <span
          className="tracking-wide text-slate-500"
          style={{
            fontSize: '10px',
          }}
        >
          Solutions
        </span>
      </div> */}
    </div>
  );
}
