document.addEventListener('DOMContentLoaded', () => {

  /* MAP */
  const map = L.map('map').setView([16, 108], 6);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);

  let tinhLayer, xaLayer;

  /* UI */
  const panel = document.getElementById('info-panel');
  document.getElementById('btn-close').onclick = () => panel.classList.add('hidden');

  const $ = id => document.getElementById(id);
  const fmt = v => (v !== undefined && v !== null) ? Number(v).toLocaleString() : '—';

  const pick = (obj, keys) => {
    for (const k of keys) if (obj[k] !== undefined) return obj[k];
    return null;
  };

  /* COLOR BY DENSITY */
  function getDensityColor(d) {
    return d > 6000 ? '#b91c1c' :
           d > 3000 ? '#ea580c' :
           d > 1000 ? '#eab308' :
           d > 500  ? '#22c55e' :
                      '#60a5fa';
  }

  /* LOAD TỈNH */
  fetch('data/tinh.json')
    .then(r => r.json())
    .then(data => {

      tinhLayer = L.geoJSON(data, {
        style: { color: '#1d4ed8', weight: 2, fillOpacity: 0.05 },
        onEachFeature: (f, layer) => {

          const name = f.properties.ten_tinh
  ?.replace(/^Tỉnh\s|^Thành phố\s/, '')
  .toUpperCase();
          if (name) {
            layer.bindTooltip(name, {
              permanent: true,
              direction: 'center',
              className: 'xa-label'
            });
          }

          layer.on('click', () => {
            showTinhInfo(f.properties);
            const code = String(f.properties.ma_tinh).padStart(2, '0');
            loadXa(code);
          });
        }
      }).addTo(map);

      map.fitBounds(tinhLayer.getBounds());
    });

  /* LOAD XÃ */
  function loadXa(maTinh) {

    if (xaLayer) map.removeLayer(xaLayer);

    fetch(`data/xa/${maTinh}.json`)
      .then(r => {
        if (!r.ok) throw 'NO_XA';
        return r.json();
      })
      .then(data => {

        xaLayer = L.geoJSON(data, {
          style: f => ({
            color: '#334155',
            weight: 0.8,
            fillOpacity: 0.75,
            fillColor: getDensityColor(f.properties.matdo_km2)
          }),
          onEachFeature: (f, layer) => {

            layer.bindTooltip(f.properties.ten_xa, {
              permanent: true,
              direction: 'center',
              className: 'xa-label'
            });

            layer.on('click', () => showXaInfo(f.properties, layer));
          }
        }).addTo(map);

        map.fitBounds(xaLayer.getBounds(), { padding: [20,20] });
      })
      .catch(() => alert('Chưa có dữ liệu xã cho tỉnh này'));
  }

  /* INFO TỈNH */
  function showTinhInfo(p) {

    $('xa-name').textContent = p.ten_tinh;
    $('xa-danso').textContent = fmt(p.dan_so);
    $('xa-dientich').textContent = fmt(p.dtich_km2);
    $('xa-matdo').textContent = fmt(p.matdo_km2);
    $('xa-loai').textContent = p.loai;
    $('xa-truso').textContent = p.tru_so;
    $('xa-sapnhap').textContent = p.sap_nhap || '—';
    $('xa-tinh').textContent = p.ten_tinh;

    panel.classList.remove('hidden');
  }

  /* INFO XÃ */
  function showXaInfo(p, layer) {

    $('xa-name').textContent = p.ten_xa;
    $('xa-danso').textContent = fmt(p.dan_so);
    $('xa-dientich').textContent = fmt(p.dtich_km2);
    $('xa-matdo').textContent = fmt(p.matdo_km2);
    $('xa-loai').textContent = p.loai;
    $('xa-truso').textContent = p.tru_so;
    $('xa-sapnhap').textContent = p.sap_nhap || '—';
    $('xa-tinh').textContent = p.ten_tinh;

    panel.classList.remove('hidden');

    xaLayer.resetStyle();
    layer.setStyle({ weight: 2.5, fillOpacity: 0.95 });
    map.panTo(layer.getBounds().getCenter());
  }

});
