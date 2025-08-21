import React from 'react'
import "./Card.css"
import image from "../../assets/image.png"

function Card() {
  return (
    <div className='card'>
      <img src={image} alt="" />
      <h2 className='title'>Саломон сет</h2>
      <div className='hr'></div>
      <p className='p'>1050 грамм, 30 кусочков</p>
      <div className='hb'>
        <h3 className='money'>1500 СОМ</h3>
        <button className='btn'><p className='p1'>Хочу!</p></button>
      </div>
    </div>
  )
}

export default Card
