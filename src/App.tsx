import { useState } from 'react'
import { Heart, ShoppingCart, Search, Menu, X } from 'lucide-react'

const imagePath = `${import.meta.env.BASE_URL}images/`
const watchName = 'Louis XVI ATHOS'
const watchPrice = '165 000 руб.'

function WatchCard() {
  return (
    <article className="watch-card">
      <div className="watch-image">
        <img src={`${imagePath}62050 1.png`} alt="Часы Louis XVI ATHOS" />
      </div>
      <h3>{watchName}</h3>
      <p>{watchPrice}</p>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [liked, setLiked] = useState(false)
  const [cartCount, setCartCount] = useState(0)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="page-shell">
      <header className="header">
        <div className="header-inner">
          <a className="porten-logo" href="#home">PORTEN</a>
          <button
            className="mobile-menu-button"
            type="button"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <nav className={menuOpen ? 'navigation navigation-open' : 'navigation'}>
            <a className="active" href="#collection" onClick={closeMenu}>ПОНРАВИЛОСЬ</a>
            <a href="#about" onClick={closeMenu}>ЛИЧНЫЙ КАБИНЕТ</a>
            <a href="#footer" onClick={closeMenu}>НАСТРОЙКИ</a>
          </nav>
          <div className="header-actions">
            <button type="button" aria-label="Корзина" onClick={() => setCartCount((count) => count + 1)}>
              <ShoppingCart />{cartCount > 0 && <span className="cart-count">{cartCount}</span>}
            </button>
            <button type="button" aria-label="Поиск" onClick={() => document.getElementById('arrivals')?.scrollIntoView({ behavior: 'smooth' })}>
              <Search />
            </button>
            <button type="button" aria-label="Добавить в избранное" onClick={() => setLiked(!liked)}>
              <Heart className={liked ? 'liked' : ''} />
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <div className="hero-brand-box">
              <h1>PORTEN</h1>
              <span>САНКТ-ПЕТЕРБУРГ</span>
            </div>
            <p>
              LOREM IPSUM DOLOR SIT AMET, CONSECTETUR ADIPISCING ELIT. PURUS INTERDUM PURUS, EST TORTOR
              <br />
              PULVINAR UT IN. FRINGILLA A DIAM ENIM SED JUSTO, SED AC LIGULA SAGITTIS. TORTOR ID EU INTERDUM
              <br />
              NEC UT IACULIS. PENATIBUS ULLAMCORPER ULTRICIES MORBI IPSUM SEM METUS PHARETRA. MI,
              <br />
              TORTOR NIBH MAGNA FEUGIAT ID NUNC, DUIS NISI VIVERRA.
            </p>
          </div>
        </section>

        <section id="collection" className="season-section">
          <div className="season-products">
            <h2 className="section-title">СЕЗОН 2020/21</h2>
            <div className="season-watch-grid">
              <WatchCard />
              <WatchCard />
              <WatchCard />
            </div>
          </div>
          <div className="new-collection-panel">
            <div className="collection-caption">
              <h2>НОВАЯ КОЛЛЕКЦИЯ</h2>
              <span className="title-line" />
              <a href="#arrivals" className="outline-button">КАТАЛОГ</a>
            </div>
          </div>
        </section>

        <section id="about" className="collection-story">
          <div className="story-photo" role="img" aria-label="Мужской классический костюм" />
          <div className="story-text">
            <h2 className="section-title">КОЛЛЕКЦИЯ 2018</h2>
            <span className="title-line" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Non rutrum ornare ut mattis habitant dui arcu.
              Sagittis amet neque quis nibh arcu. Vivamus vestibulum nisi et venenatis sed scelerisque magna consectetur.
              Amet convallis quis gravida facilisis vulputate. Faucibus facilisi habitasse ipsum interdum aliquam.
              Velit quis ullamcorper pulvinar nulla malesuada integer.
            </p>
            <a href="#arrivals" className="outline-button">ПОСМОТРЕТЬ КОЛЛЕКЦИЮ</a>
          </div>
        </section>

        <section id="arrivals" className="arrivals-section">
          <h2 className="section-title">НОВЫЕ ПОСТУПЛЕНИЯ</h2>
          <div className="arrivals-grid">
            {Array.from({ length: 8 }, (_, index) => <WatchCard key={index} />)}
          </div>
        </section>

        <section className="brands-section">
          <h2 className="section-title">НАШИ БРЕНДЫ</h2>
          <div className="brands-grid">
            {Array.from({ length: 4 }, (_, index) => (
              <img key={index} src={`${imagePath}Rectangle 2.png`} alt="COCO FINE JEWELRY — Unusual designs by COCO" />
            ))}
          </div>
        </section>
      </main>

      <footer id="footer" className="footer">
        <div className="footer-content">
          <div className="footer-column">
            <h2>О МАГАЗИНЕ</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper viverra nunc cursus tortor lectus nunc
              nulla nibh. Egestas amet consectetur vel vitae aliquam dictum suspendisse.
            </p>
          </div>
          <div className="footer-column categories-column">
            <h2>КАТЕГОРИИ</h2>
            <div className="category-tags">
              <a href="#arrivals">часы</a>
              <a href="#arrivals">браслеты</a>
              <a href="#arrivals">ремни</a>
              <a href="#arrivals">ювелирные изделия</a>
              <a href="#arrivals">запонки</a>
            </div>
          </div>
          <div className="footer-column newsletter-column">
            <h2>РАССЫЛКА</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mi semper viverra nunc cursus tortor lectus nunc nulla nibh.</p>
            <form onSubmit={(event) => event.preventDefault()}>
              <input type="email" placeholder="Ваша почта" aria-label="Ваша почта" />
              <button type="submit">ПОДПИСАТЬСЯ</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2020 Все права защищены</span>
          <a href="#home">Сделано Figma.info</a>
        </div>
      </footer>
    </div>
  )
}

export default App
