import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Reports = () => {
    const [reports, setReports] = useState(null);

    const fetchReports = async () => {
        const response = await axios.get('http://localhost:5000/api/reports');
        setReports(response.data);
    };

    useEffect(() => {
        fetchReports();
    }, []);

    if (!reports) {
        return <div>Memuat laporan...</div>;
    }

    const { daily_report, best_sellers } = reports;

    return (
        <div>
            <h2>Laporan Penjualan</h2>
            <hr />
            <h3>Laporan Harian</h3>
            {Object.keys(daily_report).length === 0 ? (
                <p>Belum ada penjualan hari ini.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Tanggal</th>
                            <th>Total Penjualan</th>
                            <th>Jumlah Transaksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(daily_report).map(([date, data]) => (
                            <tr key={date}>
                                <td>{new Date(date).toLocaleDateString('id-ID')}</td>
                                <td>Rp {data.total.toLocaleString('id-ID')}</td>
                                <td>{data.sales_count}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            <hr />
            <h3>Barang Terlaris</h3>
            {best_sellers.length === 0 ? (
                <p>Belum ada data barang terlaris.</p>
            ) : (
                <ol>
                    {best_sellers.map(([name, count], index) => (
                        <li key={index}>{name} ({count} unit terjual)</li>
                    ))}
                </ol>
            )}
        </div>
    );
};

export default Reports;