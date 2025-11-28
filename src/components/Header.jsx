import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
      <div className="header-container">
        <img 
          src="https://scontent.fmgf8-1.fna.fbcdn.net/v/t39.30808-1/305402310_373488481657847_6315360234680450387_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=107&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=jvZUXkLdYiMQ7kNvwEWltp5&_nc_oc=AdmrbXESD0_afd6ycuTWZi7ecS-2wjDRjRBZ-58O_RzlB7iid092O_oE35IcEAJq1i4&_nc_zt=24&_nc_ht=scontent.fmgf8-1.fna&_nc_gid=FBMJpPI78rnWFUMdnRGFiA&oh=00_AfjTkT6w00t_aeN8ivON16b7mMonVYn81_XgQhsqw_d0ew&oe=692EEC5C" 
          alt="Santa Beer Logo" 
          className="logo"
        />
        <nav className="nav">
          <a href="#sobre" className="nav-link">Sobre</a>
          <a href="#galeria" className="nav-link">Galeria</a>
          <a href="#contato" className="nav-link">Contato</a>
          <a href="#endereco" className="nav-link">Endereço</a>
        </nav>
      </div>
    </header>
  )
}

export default Header

