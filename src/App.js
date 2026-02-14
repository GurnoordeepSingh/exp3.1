import ProductCard from "./components/ProductCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <ProductCard
        name="Wireless Headphones"
        price="129.99"
        image="https://plus.unsplash.com/premium_photo-1710962439403-a35fbc684b15?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdpcmVsZXNzJTIwaGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D"
        inStock={true}
      />

      <ProductCard
        name="Mechanical Keyboard"
        price="89.99"
        image="https://plus.unsplash.com/premium_photo-1679177183572-a4056053b8a2?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWVjaGFuaWNhbCUyMGtleWJvYXJkfGVufDB8fDB8fHww"
        inStock={false}
      />

      <ProductCard
        name="Smart Watch"
        price="199.99"
        image="https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D"
        inStock={true}
      />
    </div>
  );
}

export default App;
