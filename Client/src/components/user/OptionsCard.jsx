
const OptionCard = ({ name, price, isSelected, onClick }) => {
    return (
        <button
            type="button" // IMPORTANT: prevents this from accidentally submitting
            // a form if this card ever ends up inside one later
            onClick={onClick}
            className={`rounded border p-4 text-left transition-colors ${isSelected
                    ? 'border-orange-500 bg-orange-50' // visually distinct when selected
                    : 'border-neutral-200 hover:border-neutral-400'
                }`}
        >
            <p className="font-medium">{name}</p>
            <p className="text-sm text-neutral-500">{price > 0 ? `+₹${price}` : 'Included'}</p>
        </button>
    );
};

export default OptionCard;