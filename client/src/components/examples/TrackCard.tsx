import TrackCard from '../TrackCard'

export default function TrackCardExample() {
  return (
    <div className="grid grid-cols-2 gap-4 p-4">
      <TrackCard
        id="1"
        title="Afrobeat Vibes"
        artistName="DJ Kojo"
        genre="Afrobeat"
        plays={15420}
        likes={1203}
      />
      <TrackCard
        id="2"
        title="Lagos Nights"
        artistName="Ama Sounds"
        genre="Afro-pop"
        plays={8340}
        likes={567}
        isLocked
      />
    </div>
  )
}
