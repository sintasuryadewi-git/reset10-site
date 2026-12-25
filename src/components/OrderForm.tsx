import { useMemo, useState } from 'react';
import { order } from '../content';

const rupiah = (n: number) => 'Rp' + n.toLocaleString('id-ID');

/** The order goes out on WhatsApp, so the form's only job is to build a message
 *  the buyer can read before they send it. Nothing is submitted from the page. */
export default function OrderForm() {
  const [nama, setNama] = useState('');
  const [hp, setHp] = useState('');
  const [alamat, setAlamat] = useState('');
  const [qty, setQty] = useState(1);

  const total = order.price * Math.max(1, qty);
  const href = useMemo(() => {
    const msg = [
      `Halo ${'Pasar Anak Buah'}! Saya mau pesan ${order.produk}.`,
      '',
      `Nama: ${nama.trim() || '-'}`,
      `WA: ${hp.trim() || '-'}`,
      `Jumlah: ${Math.max(1, qty)} paket`,
      `Subtotal: ${rupiah(total)} (belum ongkir)`,
      `Alamat: ${alamat.trim() || '-'}`,
    ].join('\n');
    return `https://wa.me/${order.wa}?text=${encodeURIComponent(msg)}`;
  }, [nama, hp, alamat, qty, total]);

  return (
    <form className="of" onSubmit={(e) => e.preventDefault()}>
      <div className="of__row">
        <label htmlFor="of-nama">Nama lengkap</label>
        <input id="of-nama" autoComplete="name" placeholder="Nama kamu" value={nama} onChange={(e) => setNama(e.target.value)} />
      </div>
      <div className="of__row">
        <label htmlFor="of-hp">No. WhatsApp</label>
        <input id="of-hp" inputMode="tel" autoComplete="tel" placeholder="08xxxxxxxxxx" value={hp} onChange={(e) => setHp(e.target.value)} />
      </div>
      <div className="of__row">
        <label htmlFor="of-alamat">Alamat lengkap</label>
        <textarea id="of-alamat" placeholder="Jalan, no rumah, RT/RW, kelurahan, kecamatan, kota, kode pos" value={alamat} onChange={(e) => setAlamat(e.target.value)} />
      </div>
      <div className="of__row">
        <label htmlFor="of-qty">Jumlah paket</label>
        <div className="of__qty">
          <input id="of-qty" type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))} />
          <span>× {order.produk}</span>
        </div>
      </div>

      <div className="of__sum">
        <div>{order.produk} × {Math.max(1, qty)}</div>
        <div className="of__total"><span>Subtotal</span><span>{rupiah(total)}</span></div>
        <small>Belum termasuk ongkir cold chain — dikonfirmasi admin.</small>
      </div>

      <a className="of__send" href={href} target="_blank" rel="noopener noreferrer">Pesan via WhatsApp</a>

      <div className="of__pay">
        <div className="of__qris">QRIS<br />taruh gambar<br />di sini</div>
        <p>Setelah klik WhatsApp, admin kirim QRIS. Scan, bayar, kirim bukti — pesanan langsung diproses dan dikirim beku.</p>
      </div>
    </form>
  );
}
