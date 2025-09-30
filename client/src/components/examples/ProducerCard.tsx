import ProducerCard from '../ProducerCard'

export default function ProducerCardExample() {
  return (
    <div className="grid gap-4 p-4">
      <ProducerCard
        id="1"
        name="BeatsbyTunde"
        specialty={["Afrobeat", "Hip-Hop", "Trap"]}
        priceRange="$100-500"
        rating={4.8}
        reviewCount={127}
        matchScore={92}
      />
      <ProducerCard
        id="2"
        name="SoundsByAyo"
        specialty={["Afro-pop", "R&B", "Soul"]}
        priceRange="$200-800"
        rating={4.9}
        reviewCount={203}
        matchScore={85}
      />
    </div>
  )
}
