import GenreTag from '../GenreTag'

export default function GenreTagExample() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      <GenreTag genre="Afrobeat" isSelected />
      <GenreTag genre="Afro-pop" />
      <GenreTag genre="Highlife" />
      <GenreTag genre="Afro-fusion" />
      <GenreTag genre="Afro-jazz" />
    </div>
  )
}
