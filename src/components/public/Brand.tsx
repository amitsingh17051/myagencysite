import logo from "./metro-tech-seva-640.webp";

export function Brand({full=false}:{full?:boolean}){
  return <span className={full?"brand-full":"brand-lockup"} role="img" aria-label="Metro Tech Seva">
    <span><img src={logo.src} alt="" width={logo.width} height={logo.height}/></span>
    {!full && <span><img src={logo.src} alt="" width={logo.width} height={logo.height}/></span>}
  </span>;
}
