import ArtistCard from '../ArtistCard'

export default function ArtistCardExample() {
  return (
    <div className="grid gap-4 p-4">
      <ArtistCard
        id="1"
        name="Femi Kuti"
        bio="Afrobeat legend bringing the sounds of Lagos to the world"
        genre={["Afrobeat", "Jazz", "Highlife"]}
        followers={45230}
      />
      <ArtistCard
        id="2"
        name="Yemi Alade"
        bio="Queen of Afro-pop with infectious rhythms"
        genre={["Afro-pop", "R&B"]}
        followers={128450}
        isFollowing
      />
    </div>
  )
}
