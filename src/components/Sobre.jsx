import React from 'react'
import './Sobre.css'

const Sobre = () => {
    return (
        <section id="sobre" className="sobre">
            <h2 className="section-title">Sobre</h2>
            <div className="sobre-content">
                <h1 className="sobre-nome">Santa Beer</h1>
                <p className="sobre-descricao">
                    Santa Beer, localizada na cidade de Paranavaí, é o ponto de encontro perfeito para quem busca momentos de descontração e qualidade. Oferecemos uma ampla variedade de bebidas geladas, incluindo opções alcoólicas e não alcoólicas, sempre na temperatura ideal para garantir o máximo sabor e refrescância.
                </p>
                <p className="sobre-descricao">
                    No Santa Beer, acreditamos que cada visita deve ser uma experiência única e memorável. Venha nos conhecer e descubra por que somos a escolha preferida em Paranavaí para quem busca qualidade, bom atendimento e um ambiente descontraído.
                </p>
            </div>
        </section>
    )
}

export default Sobre

