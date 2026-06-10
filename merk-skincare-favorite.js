export default function Home() {
  const skincareFavorit = [
    "SK-II",
    "La Roche-Posay",
    "The Ordinary"
  ]

  return (
    <div>
      <h1>Merk Skincare Favorit Saya</h1>
      <ul>
        {skincareFavorit.map((merk, index) => (
          <li key={index}>{merk}</li>
        ))}
      </ul>
    </div>
  )
}