import "./App.css"
import List from "./components/List"
import PrimaryButton from "./components/PrimaryButton"

const App = () => {
	const items = ["React", "Javascript", "Vue", "Angular", "Svelte"]

	const dishes = ["Pizza", "Burgers", "Salad", "Soup", "Ice Cream"]

	const handleButtonClick = () => {
		const a = 10
		const b = 20

		alert(a + b)
	}

	return (
		<div className="container mx-auto py-10">
			<List items={items} buttonText="Mi libreria favorita" />
			<List items={dishes} buttonText="Mi comida favorita" />
			<PrimaryButton onMyClick={handleButtonClick}>
				<span>Click me</span>
			</PrimaryButton>
		</div>
	)
}

export default App
