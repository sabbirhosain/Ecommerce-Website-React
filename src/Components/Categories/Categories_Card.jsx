import Categories_Image_1 from '/Categories_Page_Images/phones.webp'
import { Link } from 'react-router-dom'
import './Categories_Card.css'

const Categories_Card = () => {
  return (
    <div className='categories_card_colmun'>
      <div className="categories_card_box">
        <div className="categories_card_img_box">
          <img src={Categories_Image_1} className='img-fluid' alt="Images" />
        </div>
        <div className="categories_card_text_box">
          <Link to='' className='categories_card_link'>iPhone</Link>
        </div>
      </div>
    </div>
  )
}

export default Categories_Card