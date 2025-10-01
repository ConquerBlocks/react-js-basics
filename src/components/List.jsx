import ListItem from "./ListItem"
import PrimaryButton from "./PrimaryButton"

const List = ({ items, buttonText }) => {
	const handleButtonClick = () => {
		const index = Math.floor(Math.random() * items.length)
		alert(`Mi item favorito es ${items[index]}`)
	}

	return (
		<div className="flex flex-col items-center">
			<ul className="list-disc font-bold mb-10">
				{items.map((item, index) => (
					<ListItem key={index} item={item} />
				))}
			</ul>
			<PrimaryButton onMyClick={handleButtonClick}>
				<span>{buttonText}</span>
			</PrimaryButton>
		</div>
	)
}

export default List
