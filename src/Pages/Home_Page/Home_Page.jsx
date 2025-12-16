import hero_slider_1 from '/Home_Page_Images/home_slider_1.webp'
import hero_simple_1 from '/Home_Page_Images/home_simple_1.webp'
import hero_simple_2 from '/Home_Page_Images/home_simple_2.webp'
import Categories_Card from '../../Components/Categories/Categories_Card'
import { MdOutlineVerifiedUser } from "react-icons/md";
import { IoMdPricetags } from "react-icons/io";
import { GoCreditCard } from "react-icons/go";
import { LuRocket } from "react-icons/lu";
import { Link } from 'react-router-dom';
import './Home_Page.css'
import Product_Card from '../../Components/Products/Product_Card';

const Home_Page = () => {
  return (
    <div className='main_section'>
      {/* --- Hero Section --- */}
      <section className='hero_section'>
        <div className="container">
          <div className="row">
            <div className="col-md-8">
              <img src={hero_slider_1} className='img-fluid' alt="" />
            </div>
            <div className="col-md-4">
              <div className="row">
                <div className="col-md-12"><img src={hero_simple_1} className='img-fluid' alt="" /></div>
                <div className="col-md-12"><img src={hero_simple_2} className='img-fluid' alt="" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Fetchers Section --- */}
      <section className="hero_fetchers_section">
        <div className="container">
          <div className="row py-4 g-0 bg-light">
            <div className="col-md-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <span className="hero_fetchers_icon"><MdOutlineVerifiedUser /></span>
                <span className="hero_fetchers_headline">100% Genuine Products</span>
              </div>
            </div>

            <div className="col-md-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <span className="hero_fetchers_icon"><LuRocket /></span>
                <span className="hero_fetchers_headline">Super fast Delivery</span>
              </div>
            </div>

            <div className="col-md-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <span className="hero_fetchers_icon"><GoCreditCard /></span>
                <span className="hero_fetchers_headline">36 Months Installments</span>
              </div>
            </div>

            <div className="col-md-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <span className="hero_fetchers_icon"><IoMdPricetags /></span>
                <span className="hero_fetchers_headline">Best Price in BD</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ---Categories Section --- */}
      <section className='categories_section'>
        <div className="container">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h2 className='categories_sec_headline'>Shop by Categories</h2>
            <Link to='' className='categories_sec_link'>Show All</Link>
          </div>
          <div className="categories_row">
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
            <Categories_Card />
          </div>
        </div>
      </section>

      {/* --- Product Section --- */}
      <section className='product_section'>
        <div className="container">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h2 className='product_sec_headline'>Best Deal Products</h2>
            <Link to='' className='product_sec_link'>Show All</Link>
          </div>
          <div className="row g-2">
            <Product_Card />
            <Product_Card />
            <Product_Card />
            <Product_Card />
            <Product_Card />
            <Product_Card />
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home_Page