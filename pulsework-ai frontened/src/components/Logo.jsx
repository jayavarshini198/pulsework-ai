
function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold to-sage text-sm font-extrabold tracking-tight text-olive shadow-md">
        PW
      </div>

      <h2 className="text-xl font-bold tracking-tight text-sage">
        pulsework<span className="text-gold">.ai</span>
      </h2>
    </div>
  );
}

export default Logo;
