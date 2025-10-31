function App() {

  const dataFromLocaleStorage = localStorage.getItem("data")
  const data = JSON.parse(dataFromLocaleStorage || '{}')
  console.log(data)
  const { name, desc, email, age, gender, address, city, country, phone } = data

  return (
    <div className="home">
      {
        !name
          ? (
            <h2>No Data</h2>
          )
          : (
            <>
              <h2>Your Data</h2>
              <ul>
                <li>Welcome, <span>{name}</span></li>
                <li>Your Desc: <span>{desc}</span></li>
                <li>Your Email: <span>{email}</span></li>
                <li>Your Gender: <span>{gender}</span></li>
                <li>Your City: <span>{city}</span></li>
                <li>Your Country: <span>{country}</span></li>
                <li>Your Age: <span>{age}</span></li>
                <li>Your Address: <span>{address}</span></li>
                <li>Your Phone: <span>{phone}</span></li>
              </ul>
            </>
          )
      }
    </div>
  )
}

export default App
