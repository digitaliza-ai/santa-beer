import React from 'react'
import './Endereco.css'

const Endereco = () => {
    return (
        <section id="endereco" className="endereco">
            <h2 className="section-title">Endereço</h2>
            <div className="endereco-content">
                <p className="endereco-texto">
                    Venha nos visitar! Estamos localizados em Paranavaí, PR.
                </p>
                <div className="mapa-container">
                    <iframe
                        src="https://maps.google.com/maps?q=Santa+Beer&t=m&z=15&output=embed"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Localização do Ponto do Pescador"
                    ></iframe>
                </div>
            </div>
        </section>
    )
}

export default Endereco