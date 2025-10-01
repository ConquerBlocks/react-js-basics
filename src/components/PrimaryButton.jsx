const PrimaryButton = ({
	onMyClick, // function
	children, // string | componente o elemento html
}) => {
	return (
		<button
			onClick={onMyClick}
			className="bg-blue-900 text-white p-2 rounded-md cursor-pointer mb-10"
		>
			{children}
		</button>
	)
}

export default PrimaryButton
