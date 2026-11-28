import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import About from './pages/About'

function App() {
  return (
    <div className="site">
      <Header />
      <main className="site__main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:slug" element={<PostDetail />} />
          <Route path="/about" element={<About />} />
          {/*
            추후 쇼핑몰로 확장할 때는 아래처럼 라우트만 추가하면 됩니다.
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
          */}
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
