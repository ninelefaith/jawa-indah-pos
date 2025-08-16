import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Sales = () => {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchProducts = async () => {
        const response = await axios.get('http://localhost:5000/api/products');
        setProducts(response.data.data);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const addToCart = (product) => {
        const existingItem = cart.find(item => item.id === product.id);
        if (existingItem) {
            setCart(cart.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
        } else {
            setCart([...cart, { ...product, quantity: 1 }]);
        }
    };

    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const updateQuantity = (id, newQuantity) => {
        setCart(cart.map(item =>
            item.id === id ? { ...item, quantity: newQuantity } : item
        ));
    };

    const totalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

    const handleCheckout = async () => {
        try {
            await axios.post('http://localhost:5000/api/sales', {
                items: cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                total_amount: totalAmount
            });
            alert('Penjualan berhasil!');
            setCart([]);
            fetchProducts();
        } catch (error) {
            alert('Gagal melakukan penjualan.');
            console.error(error);
        }
    };

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div>
            <h2>Kasir / Penjualan</h2>
            <div className="sales-container">
                <div className="product-list">
                    <h3>Daftar Barang</h3>
                    <input
                        type="text"
                        placeholder="Cari barang..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                    />
                    {filteredProducts.map(product => (
                        <div key={product.id} className="card" onClick={() => addToCart(product)}>
                            <h4>{product.name}</h4>
                            <p>Stok: {product.stock} | Harga: Rp {product.price.toLocaleString('id-ID')}</p>
                        </div>
                    ))}
                </div>
                <div className="cart">
                    <h3>Keranjang Belanja</h3>
                    {cart.length === 0 ? (
                        <p>Keranjang kosong.</p>
                    ) : (
                        <div>
                            {cart.map(item => (
                                <div key={item.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div>
                                        <h4>{item.name}</h4>
                                        <p>Jumlah: <input type="number" value={item.quantity} min="1" onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))} style={{ width: '50px' }} /> x Rp {item.price.toLocaleString('id-ID')}</p>
                                    </div>
                                    <button onClick={() => removeFromCart(item.id)}>Hapus</button>
                                </div>
                            ))}
                            <hr />
                            <h3>Total: Rp {totalAmount.toLocaleString('id-ID')}</h3>
                            <button onClick={handleCheckout}>Bayar</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Sales;