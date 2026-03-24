import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer-container">
            <div className="footer-content">
                <div className="footer-contact">
                    <h3>Atención telefónica</h3>
                    <p className="footer-phone">55 5257-6969</p>
                    <div className="footer-socials">
                        <span className="social-icon">f</span>
                        <span className="social-icon">X</span>
                        <span className="social-icon">ig</span>
                        <span className="social-icon">yt</span>
                    </div>
                </div>

                <div className="footer-links-column">
                    <ul>
                        <li><Link to="/nosotros">Sobre nosotros</Link></li>
                        <li><Link to="/terminos">Términos y condiciones</Link></li>
                        <li><Link to="/factura">Factura electrónica</Link></li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>Derechos reservados &copy; Cadena Mexicana de exhibición S.A de CV. Sitio desarrollado por DRILLO.</p>
            </div>
        </footer>
    );
}

export default Footer;
