import ChartEntry from '../ChartEntry'

export default function ChartEntryExample() {
  return (
    <div className="space-y-2 p-4">
      <ChartEntry
        rank={1}
        previousRank={3}
        title="African Giant"
        artistName="Burna Boy"
        plays={2450000}
      />
      <ChartEntry
        rank={2}
        previousRank={1}
        title="Essence"
        artistName="Wizkid ft. Tems"
        plays={2100000}
      />
      <ChartEntry
        rank={3}
        title="Calm Down"
        artistName="Rema"
        plays={1890000}
      />
    </div>
  )
}
