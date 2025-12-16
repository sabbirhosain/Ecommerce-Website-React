import Product_Image_1 from '/Product_Page_Images/product_image_1.webp'
import { IoMdHeart } from "react-icons/io";
import { Link } from 'react-router-dom'
import './Product_Card.css'

const Product_Card = () => {
  return (
    <div className='col-md-2'>
      <div className="product_card_box">
        <span className='product_card_offer'>10% Off</span>
        <div className="product_card_image_box">
          <img src={Product_Image_1} className='img-fluid' alt="Product Image" />
        </div>
        <div className='product_card_text_box'>
          <Link to='' className='product_card_title'>Motorola Edge 50 Fusion 5G</Link>
          <div className="d-flex align-items-center gap-1">
            <span className='product_card_price'>$1000</span>
            <del className='product_card_price text-danger'>100</del>
          </div>
          <div className="d-flex align-items-center justify-content-between gap-2">
            <Link to='' className='product_card_btn bg-success'>Cart</Link>
            <Link to='' className='product_card_btn bg-secondary'>View</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Product_Card