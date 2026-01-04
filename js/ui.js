function updateTinhUI(p) {
    document.getElementById('tinh-name').innerText = p.ten_tinh || '—';
    document.getElementById('tinh-danso').innerText =
      p.dan_so ? Number(p.dan_so).toLocaleString() : '—';
    document.getElementById('tinh-dientich').innerText =
      p.dtich_km2 || '—';
  }
  
  function showXa(feature) {
    const p = feature.properties;
  
    document.getElementById('xa-name').innerText = p.ten_xa || '—';
    document.getElementById('xa-danso').innerText =
      p.dan_so ? Number(p.dan_so).toLocaleString() : '—';
    document.getElementById('xa-dientich').innerText = p.dtich_km2 || '—';
    document.getElementById('xa-truso').innerText = p.tru_so || '—';
    document.getElementById('xa-sapnhap').innerText = p.sap_nhap || '—';
  }
  