import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Inventory = () => {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({ name: '', category: 'SD', stock: 0, price: 0 });
    const [editingId, setEditingId] = useState(null);

    const fetchProducts = async () => {
        const response = await axios.get('http://localhost:5000/api/products');
        setProducts(response.data.data);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (editingId) {
            await axios.put(`http://localhost:5000/api/products/${editingId}`, form);
        } else {
            await axios.post('http://localhost:5000/api/products', form);
        }
        setForm({ name: '', category: 'SD', stock: 0, price: 0 });
        setEditingId(null);
        fetchProducts();
    };

    const handleEdit = (product) => {
        setForm({ name: product.name, category: product.category, stock: product.stock, price: product.price });
        setEditingId(product.id);
    };

    const handleDelete = async (id) => {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        fetchProducts();
    };

    return (
        <div>
            <h2>Inventori Barang</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Nama Barang</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Kategori</label>
                    <select name="category" value={form.category} onChange={handleChange}>
                        <option value="SD">SD</option>
                        <option value="SMP">SMP</option>
                        <option value="SMA">SMA</option>
                        <option value="Pramuka">Pramuka</option>
                        <option value="Aksesoris">Aksesoris</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Stok</label>
                    <input type="number" name="stock" value={form.stock} onChange={handleChange} required />
                </div>
                <div className="form-group">
                    <label>Harga</label>
                    <input type="number" name="price" value={form.price} onChange={handleChange} required />
                </div>
                <button type="submit">{editingId ? 'Update' : 'Tambah'} Barang</button>
            </form>
            <hr />
            <h3>Daftar Barang</h3>
            <p>Total Barang: {products.length}</p>
            <table>
                <thead>
                    <tr>
                        <th>Nama</th>
                        <th>Kategori</th>
                        <th>Stok</th>
                        <th>Harga</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product.id}>
                            <td>{product.name}</td>
                            <td>{product.category}</td>
                            <td>{product.stock}</td>
                            <td>Rp {product.price.toLocaleString('id-ID')}</td>
                            <td>
                                <button onClick={() => handleEdit(product)}>Edit</button>
                                <button onClick={() => handleDelete(product.id)} style={{ marginLeft: '5px' }}>Hapus</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Inventory;
