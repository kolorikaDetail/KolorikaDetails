import React, { useState } from 'react'

export default function App() {
  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('clients')
    return saved ? JSON.parse(saved) : []
  })

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    car: '',
    services: [],
    photoBefore: null,
    photoAfter: null,
  })

  const servicesList = [
    'Мойка кузова',
    'Полировка кузова',
    'Химчистка салона',
    'Полировка фар',
    'Защитное покрытие',
    'Чистка двигателя'
  ]

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleServiceToggle = (service) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service)
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      }
    })
  }

  const handlePhotoUpload = (e, type) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => {
        setFormData({ ...formData, [type]: reader.result })
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = () => {
    const newClients = [...clients, formData]
    setClients(newClients)
    localStorage.setItem('clients', JSON.stringify(newClients))
    setFormData({
      name: '',
      phone: '',
      car: '',
      services: [],
      photoBefore: null,
      photoAfter: null,
    })
    setStep(1)
  }

  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h1>CRM Детейлинг</h1>

      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setStep(1)}>1. Клиент</button>
        <button onClick={() => setStep(2)}>2. Авто</button>
        <button onClick={() => setStep(3)}>3. Услуги</button>
        <button onClick={() => setStep(4)}>4. Фото До/После</button>
        <button onClick={() => setStep(5)}>5. Подтверждение</button>
      </div>

      {step === 1 && (
        <div>
          <h2>Данные клиента</h2>
          <input name="name" placeholder="Имя" value={formData.name} onChange={handleChange} />
          <br />
          <input name="phone" placeholder="Телефон" value={formData.phone} onChange={handleChange} />
        </div>
      )}

      {step === 2 && (
        <div>
          <h2>Автомобиль</h2>
          <input name="car" placeholder="Марка и модель" value={formData.car} onChange={handleChange} />
        </div>
      )}

      {step === 3 && (
        <div>
          <h2>Выбор услуг</h2>
          {servicesList.map((s) => (
            <label key={s} style={{ display: 'block' }}>
              <input
                type="checkbox"
                checked={formData.services.includes(s)}
                onChange={() => handleServiceToggle(s)}
              />
              {s}
            </label>
          ))}
        </div>
      )}

      {step === 4 && (
        <div>
          <h2>Фото До/После</h2>
          <div>
            <label>Фото До: <input type="file" accept="image/*" onChange={(e) => handlePhotoUpload(e, 'photoBefore')} /></label>
            {formData.photoBefore && <img src={formData.photoBefore} alt="До" width={150} />}
          </div>
          <div>
            <label>Фото После: <input type="file" accept="image/*" onChange={(e) => handlePhotoUpload(e, 'photoAfter')} /></label>
            {formData.photoAfter && <img src={formData.photoAfter} alt="После" width={150} />}
          </div>
        </div>
      )}

      {step === 5 && (
        <div>
          <h2>Подтверждение</h2>
          <p><b>Клиент:</b> {formData.name}</p>
          <p><b>Телефон:</b> {formData.phone}</p>
          <p><b>Авто:</b> {formData.car}</p>
          <p><b>Услуги:</b> {formData.services.join(', ')}</p>
          {formData.photoBefore && <img src={formData.photoBefore} alt="До" width={150} />}
          {formData.photoAfter && <img src={formData.photoAfter} alt="После" width={150} />}
          <br />
          <button onClick={handleSave}>Сохранить заказ</button>
        </div>
      )}

      <hr />
      <h2>База клиентов</h2>
      {clients.map((c, idx) => (
        <div key={idx} style={{ border: '1px solid #ccc', margin: 10, padding: 10 }}>
          <p><b>{c.name}</b> ({c.phone})</p>
          <p>{c.car}</p>
          <p>Услуги: {c.services.join(', ')}</p>
          {c.photoBefore && <img src={c.photoBefore} alt="До" width={100} />}
          {c.photoAfter && <img src={c.photoAfter} alt="После" width={100} />}
        </div>
      ))}
    </div>
  )
}