
import React, { useEffect, useMemo, useState, memo } from 'react' 
import './App.css'


const PoliticianCard = memo(({ p }) => {

  return (
    <div className='card'>
      <div><img src={p.image} alt={p.name} /></div>
      <div className='p20'>
        <h2>{p.name}</h2>
        <p><strong>Posizione : </strong>{p.position}</p>
        <p><strong>Biografia :</strong> {p.biography}</p>
      </div>
    </div>
  );
});

const MemoPolitician = React.memo(PoliticianCard)


function App() {
  const [politicians, setPoliticians] = useState([])
  const [searchPoliticians, setSearchPoliticians] = useState("")

  const API_URL = "http://localhost:3333";








  useEffect(() => {

    fetch(`${API_URL}/politicians`)
      .then(res => res.json())
      .then(data => setPoliticians(data))
  }, [])

  
  const filteredPoliticians = useMemo(() => {
    return politicians.filter((p) => {
      const search = searchPoliticians.toLocaleLowerCase();
      return (
        p.name.toLocaleLowerCase().includes(search) || 
        p.biography.toLocaleLowerCase().includes(search)
      );
    })
  }, [politicians, searchPoliticians])

  return (
    <>
      <section>
        <h1>Politici</h1>
        <div className="nav-search">
          <input
            type="text"
            placeholder='cerca nome o biografia'
            value={searchPoliticians}
            onChange={e => setSearchPoliticians(e.target.value)}
          />
        </div>
      </section>
      <section className='politici-sezione'>
        {filteredPoliticians.map((p) => (
          
          <MemoPolitician key={p.id} p={p} />
        ))}
      </section>
    </>
  )
}

export default App
