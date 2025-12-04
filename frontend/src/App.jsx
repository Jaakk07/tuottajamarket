import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'


const App = () => {
  const [storeState, setStoreState] = useState('frontpage')
  const [session, setSession] = useState('')
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [cart, setCart] = useState([])
  const [orders, setOrders] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')

  useEffect(() => {
    axios
      .get('/products')
      .then(response => {
        setProducts(response.data)
      })
  }, [])

  useEffect(() => {
    axios
      .get('/categories')
      .then(response => {
        setCategories(response.data)
      })
  }, [])

  const generateSessionString = (length) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let results = ''
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length)
      results += characters.charAt(randomIndex)
    }
    setSession(results)
  }

  const toFrontpage = () => {
    setStoreState('frontpage')
  }


  const login = () => {
    setStoreState('webstore')
    generateSessionString(30)
    setCart([])
  }

  const toStore = () => {
    setStoreState('webstore')
  }

  const toCart = () => {
    setStoreState('cart')
  }

  const getCategoryName = (id) => {
    const category = categories.find(category => category.id === id)
    return category ? category.name : ''
  }

  const handleCategoryChange = (event) => {
    const id = Number(event.target.value)

    if (event.target.checked) {
      setSelectedCategories(prev => [...prev, id])
    } else {
      setSelectedCategories(prev => prev.filter(categoryID => categoryID !== id))
    }
  }

  const filteredProducts = products
    .filter(product =>
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category_id)
    )
    .filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)

      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const changeQuantity = (id, value) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, Number(value)) }
          : item
      )
    )
  }

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id))
  }

  const cartTotal = () => {
    return cart.reduce((sum, item) => sum + item.prize * item.quantity, 0)
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  const addOrder = (event) => {
    const form = event.currentTarget

    if (!form.checkValidity()) {
      return
    }
    event.preventDefault()

    const orderObject = {
      session: session,
      name: name,
      email: email,
      phone: phone,
      datetime: new Date()
    }

    axios
      .post('/orders', orderObject)
      .then(response => {
        setOrders(orders.concat(response.data))
        setName('')
        setEmail('')
        setPhone('')
        setStoreState('ordered')
        setCart([])
      })
  }
  return (
    <div className='page'>
      {storeState === 'frontpage' && (
        <div>
          <div className='header'>
            <header>
              <img src='\branding\logo\OFFICIAL LOGO.svg' width={150} height={150} />
              <button className='headerBtn' onClick={login}>Kauppaan →</button>
            </header>
          </div>
          <div className='welcome'>
            <h3>Tuoretta lähiruokaa suoraan kotiovellesi!</h3>
            <p className='lighterText'>Tuottajamarket - Kaupunkilaisille vaivatonta lähiruoan hankintaa.</p>
            <button className='welcomeBtn' onClick={login}>Selaa tuotteita</button>
          </div>
          <div className='instructions'>
            <h2>Kuinka se Toimii</h2>
            <ol>
              <li> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#98ca4a"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" /></svg> Rekisteröityminen
                <p>Aloita rekisteröimällä Tuottajamarket-verkkopalveluun omalla käyttäjätunnuksellasi ja salasanallasi.</p>
              </li>
              <li> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#98ca4a"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg> Selaa tuotteita
                <p>Kirjauduttuasi sisään voit selata monipuolista valikoimaa laadukkaita ja lähellä tuotetttuja tuotteita. Käy läpi eri tuotekategorioita ja tutustu tarjontaan.</p>
              </li>
              <li> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#98ca4a"><path d="M440-280h80v-160h160v-80H520v-160h-80v160H280v80h160v160Zm40 200q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z" /></svg> Lisää ostoskoriin
                <p>Valittuasi haluamasi tuotteet voit lisätä ne ostoskoriin. Voit valita useita tuotteita eri kategorioista.</p>
              </li>
              <li><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#98ca4a"><path d="M620-520q25 0 42.5-17.5T680-580q0-25-17.5-42.5T620-640q-25 0-42.5 17.5T560-580q0 25 17.5 42.5T620-520Zm-280 0q25 0 42.5-17.5T400-580q0-25-17.5-42.5T340-640q-25 0-42.5 17.5T280-580q0 25 17.5 42.5T340-520Zm140 260q68 0 123.5-38.5T684-400H276q25 63 80.5 101.5T480-260Zm0 180q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-400Zm0 320q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Z" /></svg> Tarkista ostokset
                <p>Siirry ostoskoriin ja tarkista valintasi ennen tilauksen vahvistamista. Voit muuttaa määriä tai poistaa tuotteita tarvittaessa.</p>
              </li>
              <li> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#98ca4a"><path d="M720-120H280v-520l280-280 50 50q7 7 11.5 19t4.5 23v14l-44 174h258q32 0 56 24t24 56v80q0 7-2 15t-4 15L794-168q-9 20-30 34t-44 14Zm-360-80h360l120-280v-80H480l54-220-174 174v406Zm0-406v406-406Zm-80-34v80H160v360h120v80H80v-520h200Z" /></svg> Tilauksen vahvistus
                <p>Kun olet tyytyväinen ostoskoriisi, vahvista tilauksesi ja syötä tarvittavat toimitustiedot.</p>
              </li>
              <li> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#98ca4a"><path d="M160-80v-440H80v-240h208q-5-9-6.5-19t-1.5-21q0-50 35-85t85-35q23 0 43 8.5t37 23.5q17-16 37-24t43-8q50 0 85 35t35 85q0 11-2 20.5t-6 19.5h208v240h-80v440H160Zm400-760q-17 0-28.5 11.5T520-800q0 17 11.5 28.5T560-760q17 0 28.5-11.5T600-800q0-17-11.5-28.5T560-840Zm-200 40q0 17 11.5 28.5T400-760q17 0 28.5-11.5T440-800q0-17-11.5-28.5T400-840q-17 0-28.5 11.5T360-800ZM160-680v80h280v-80H160Zm280 520v-360H240v360h200Zm80 0h200v-360H520v360Zm280-440v-80H520v80h280Z" /></svg> Toimitus kotiovelle
                <p>Odota tuotteiden saapumista kotiovellesi. Tuottajamarket-verkkopalvelu toimittaa laadukkaat lähiruokatuotteet vaivattomasti sinulle.</p>
              </li>
              <li> <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#98ca4a"><path d="m480-120-58-52q-101-91-167-157T150-447.5Q111-500 95.5-544T80-634q0-94 63-157t157-63q52 0 99 22t81 62q34-40 81-62t99-22q94 0 157 63t63 157q0 46-15.5 90T810-447.5Q771-395 705-329T538-172l-58 52Zm0-108q96-86 158-147.5t98-107q36-45.5 50-81t14-70.5q0-60-40-100t-100-40q-47 0-87 26.5T518-680h-76q-15-41-55-67.5T300-774q-60 0-100 40t-40 100q0 35 14 70.5t50 81q36 45.5 98 107T480-228Zm0-273Z" /></svg> Nauti lähiruoasta
                <p>Saapuneet tuotteet ovat nyt valmiita nautittavaksi. Nauti herkullisista ja laadukkaista lähiruoista omassa arjessasi!</p>
              </li>
            </ol>
          </div>
        </div>
      )}
      {storeState === 'webstore' && (
        <div>
          <header>
            <img src='\branding\logo\OFFICIAL LOGO.svg' width={150} height={150} />
            <div className='cartIcon' onClick={toCart}>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z" /></svg>
              {cartCount > 0 && <span className='cartBadge'>{cartCount}</span>}
            </div>
            <button className='headerBtn' onClick={toFrontpage}>etusivu</button>
          </header>
          <div className='webstore'>
            <h2>Verkkokauppa</h2>
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" /></svg>
            <input placeholder='Etsi tuotteita' onChange={(event) => setSearchTerm(event.target.value)}></input>
            <br />
            <br />
            <div className='categories'>
              {categories.map(category => <label key={category.id}>
                <input type='checkbox' value={category.id} onChange={handleCategoryChange} />
                {category.name}</label>
              )}
            </div>
            <p>yhteensä {filteredProducts.length} tuotetta</p>
            <div className='products'>
              {filteredProducts.map(product =>
                <div className='productCard' key={product.id}>
                  <div className='productInfo'>
                    <h4>{product.name}</h4>
                    <p className='categoryText'>{getCategoryName(product.category_id)}</p>
                    <p className='lighterText'>{product.description}</p>
                    <div className='buy'>
                      <p className='price'>{product.prize.toFixed(2)} €</p>
                      <button className='buyBtn' onClick={() => addToCart(product)}>Lisää ostoskoriin</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
      {storeState === 'cart' && (
        <div>
          <header>
            <img src='\branding\logo\OFFICIAL LOGO.svg' width={150} height={150} />
            <div className='cartIcon' onClick={toCart}>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z" /></svg>
              {cartCount > 0 && <span className='cartBadge'>{cartCount}</span>}
            </div>
            <button className='headerBtn' onClick={toFrontpage}>etusivu</button>
          </header>
          <div className='cartScreen'>
            <div className='emptyCart'>
              <h2>Ostoskori</h2>
              {cart.length === 0 && (
                <div>
                  <p>Ostoskori on tyhjä</p>
                  <button onClick={toStore}>← Selaa tuotteita</button>
                </div>)}
            </div>
            {cart.length > 0 && (
              <div className='cart'>
                <div className='allProducts'>
                  {cart.map(item =>
                    <div className='cartProduct' key={item.id}>
                      <div className='productDetail'>
                        <h4><svg xmlns="http://www.w3.org/2000/svg" onClick={() => removeFromCart(item.id)} height="24px" viewBox="0 -960 960 960" width="24px" fill="#000000"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" /></svg>{item.name}</h4>
                        <p className='categoryText'>{getCategoryName(item.category_id)}</p>
                      </div>
                      <input
                        className='quantity'
                        type='number'
                        min={1}
                        value={item.quantity}
                        onChange={(event) => changeQuantity(item.id, event.target.value)}
                      />
                      <p className='price'>{(item.prize * item.quantity).toFixed(2)} €</p>
                    </div>
                  )}
                  <div className='cartSummary'>
                    <button onClick={toStore}>← Takaisin kauppaan</button>
                    <h3>Yhteensä: {cartTotal().toFixed(2)} €</h3>
                  </div>
                </div>
                <div className='orderForm'>
                  <form onSubmit={addOrder}>
                    <input className='formInput' value={name} onChange={(event) => setName(event.target.value)} placeholder='Nimi' required></input>
                    <br />
                    <input className='formInput' value={email} onChange={(event) => setEmail(event.target.value)} placeholder='Sähköpostiosoite' required></input>
                    <br />
                    <input className='formInput' value={phone} onChange={(event) => setPhone(event.target.value)} placeholder='Puhelinnumero' required></input>
                    <br />
                    <button className='formBtn' type='submit'>Tee tilaus →</button>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {storeState === 'ordered' && (
        <div>
          <header>
            <img src='\branding\logo\OFFICIAL LOGO.svg' width={150} height={150} />
            <div className='cartIcon' onClick={toCart}>
              <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M280-80q-33 0-56.5-23.5T200-160q0-33 23.5-56.5T280-240q33 0 56.5 23.5T360-160q0 33-23.5 56.5T280-80Zm400 0q-33 0-56.5-23.5T600-160q0-33 23.5-56.5T680-240q33 0 56.5 23.5T760-160q0 33-23.5 56.5T680-80ZM246-720l96 200h280l110-200H246Zm-38-80h590q23 0 35 20.5t1 41.5L692-482q-11 20-29.5 31T622-440H324l-44 80h480v80H280q-45 0-68-39.5t-2-78.5l54-98-144-304H40v-80h130l38 80Zm134 280h280-280Z" /></svg>
              {cartCount > 0 && <span className='cartBadge'>{cartCount}</span>}
            </div>
            <button className='headerBtn' onClick={toFrontpage}>etusivu</button>
          </header>
          <div className='thankMessage'>
            <p>Kiitos tilauksesta</p>
            <button className='newOrderBtn' onClick={login}>Tee uusi tilaus</button>
          </div>
        </div>
      )}
      <footer>
        <p>Jaakko Rantanen</p>
        <p>Ammattiopisto Gradia</p>
      </footer>
    </div>
  )
}

export default App
