import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPizzaOptions } from '../../api/pizzaOptions';
import { setBase, setSauce, setCheese, toggleVegetable,addPizzaToCart } from '../../store/cartSlice';
import OptionCard from '../../components/user/OptionsCard';
import { resolvePizzaConfig } from '../../utlis/resolvePizzaConfig';

const BuildPizza = () => {
  const dispatch = useDispatch();
   const { currentBuild, items } = useSelector((state) => state.cart);

  const [options, setOptions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState(1);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const data = await fetchPizzaOptions();
        setOptions(data);
      } catch (err) {
        console.error('Failed to load options', err);
      } finally {
        setLoading(false);
      }
    };
    loadOptions();
  }, []);


  if (loading) return <p className="p-6">Loading builder...</p>;
  if (!options) return <p className="p-6 text-red-600">Could not load pizza options.</p>;

   const resolved =
    step === 5 ? resolvePizzaConfig(currentBuild, options) : null;

  const handleAddToCart = () => {
    dispatch(
      addPizzaToCart({
        baseId: resolved.baseId,
        sauceId: resolved.sauceId,
        cheeseId: resolved.cheeseId,
        vegetableIds: resolved.vegetableIds,
        base: resolved.base,
        sauce: resolved.sauce,
        cheese: resolved.cheese,
        vegetables: resolved.vegetables,
        quantity,
        itemTotal: resolved.singlePizzaPrice * quantity,
      })
    );
    setQuantity(1); // reset for the next pizza
    setStep(1); // send them back to build another, or they can go to cart from Dashboard
  };

 
  return (
    <div className='p-6'>

      <p className="mb-4 text-sm font-medium text-neutral-500">Step {step} of 4</p>
      {/* ───────────── STEP 1: BASE ───────────── */}
      {step === 1 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold">Choose Your Base</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {options.base.map((item) => (
              <OptionCard
                key={item._id}
                name={item.name}
                price={item.price}
                isSelected={currentBuild.baseId === item._id}
                onClick={() => dispatch(setBase(item._id))}
              />
            ))}
          </div>
          <button
            type="button"
            disabled={!currentBuild.baseId}
            onClick={() => setStep(2)}
            className="mt-6 rounded bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next: Choose Sauce →
          </button>
        </div>
      )}
      {/* ───────────── STEP 2: SAUCE ───────────── */}
      {step === 2 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold">Choose Your Sauce</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {options.sauce.map((item) => (
              <OptionCard
                key={item._id}
                name={item.name}
                price={item.price}
                // same pattern as base, just checking sauceId instead
                isSelected={currentBuild.sauceId === item._id}
                onClick={() => dispatch(setSauce(item._id))}
              />
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            {/* Back button — just moves the local step state backward.
                Nothing in Redux needs to change; the base selection
                stays exactly as it was, since it lives in currentBuild,
                not tied to which step is showing. */}
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded border border-neutral-300 px-6 py-3 font-medium hover:bg-neutral-50"
            >
              ← Back
            </button>
            <button
              type="button"
              disabled={!currentBuild.sauceId}
              onClick={() => setStep(3)}
              className="rounded bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next: Choose Cheese →
            </button>
          </div>
        </div>
      )}

      {/* ───────────── STEP 3: CHEESE ───────────── */}
      {step === 3 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold">Choose Your Cheese</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {options.cheese.map((item) => (
              <OptionCard
                key={item._id}
                name={item.name}
                price={item.price}
                isSelected={currentBuild.cheeseId === item._id}
                onClick={() => dispatch(setCheese(item._id))}
              />
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="rounded border border-neutral-300 px-6 py-3 font-medium hover:bg-neutral-50"
            >
              ← Back
            </button>
            <button
              type="button"
              disabled={!currentBuild.cheeseId}
              onClick={() => setStep(4)}
              className="rounded bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next: Choose Vegetables →
            </button>
          </div>
        </div>
      )}

      {/* ───────────── STEP 4: VEGETABLES (multi-select) ───────────── */}
      {step === 4 && (
        <div>
          <h2 className="mb-4 text-2xl font-bold">Choose Your Vegetables</h2>
          <p className="mb-3 text-sm text-neutral-500">Select as many as you like.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {options.vegetable.map((item) => (
              <OptionCard
                key={item._id}
                name={item.name}
                price={item.price}
                // KEY DIFFERENCE from single-select steps: we check if
                // this item's ID is INCLUDED anywhere in the array,
                // not whether it EQUALS one single stored value.
                isSelected={currentBuild.vegetableIds.includes(item._id)}
                onClick={() => dispatch(toggleVegetable(item._id))}
              />
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="rounded border border-neutral-300 px-6 py-3 font-medium hover:bg-neutral-50"
            >
              ← Back
            </button>
            {/* No disabled check here — vegetables are optional,
                a plain cheese pizza with zero veggies is valid. */}
            <button
              type="button"
              onClick={() => setStep(5)}
              className="rounded bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600"
            >
              Review Order →
            </button>
          </div>
        </div>
      )}
      {/* ───────────── STEP 5: ORDER SUMMARY ───────────── */}
      {step === 5 && resolved && (
        <div>
          <h2 className="mb-4 text-2xl font-bold">Review Your Pizza</h2>

          <div className="mb-6 rounded border border-neutral-200 p-4">
            <div className="flex justify-between border-b border-neutral-100 py-2">
              <span>Base: {resolved.base.name}</span>
              <span>{resolved.base.price > 0 ? `+₹${resolved.base.price}` : 'Included'}</span>
            </div>
            <div className="flex justify-between border-b border-neutral-100 py-2">
              <span>Sauce: {resolved.sauce.name}</span>
              <span>{resolved.sauce.price > 0 ? `+₹${resolved.sauce.price}` : 'Included'}</span>
            </div>
            <div className="flex justify-between border-b border-neutral-100 py-2">
              <span>Cheese: {resolved.cheese.name}</span>
              <span>{resolved.cheese.price > 0 ? `+₹${resolved.cheese.price}` : 'Included'}</span>
            </div>

            {/* Only show a vegetables row if any were actually selected */}
            {resolved.vegetables.length > 0 && (
              <div className="border-b border-neutral-100 py-2">
                <p className="mb-1">Vegetables:</p>
                {resolved.vegetables.map((veg) => (
                  <div key={veg.name} className="flex justify-between pl-4 text-sm text-neutral-600">
                    <span>{veg.name}</span>
                    <span>+₹{veg.price}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex items-center justify-between py-3">
              <span className="font-medium">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))} // never go below 1
                  className="rounded border border-neutral-300 px-3 py-1"
                >
                  −
                </button>
                <span className="w-6 text-center">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="rounded border border-neutral-300 px-3 py-1"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex justify-between pt-2 text-lg font-bold">
              <span>Total</span>
              <span>₹{resolved.singlePizzaPrice * quantity}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setStep(4)}
              className="rounded border border-neutral-300 px-6 py-3 font-medium hover:bg-neutral-50"
            >
              ← Back
            </button>
            <button
              type="button"
              onClick={handleAddToCart}
              className="rounded bg-orange-500 px-6 py-3 font-medium text-white hover:bg-orange-600"
            >
              Add to Cart
            </button>
          </div>

          {items.length > 0 && (
            <p className="mt-4 text-sm text-neutral-500">
              {items.length} pizza(s) already in your cart.
            </p>
          )}
        </div>
      )}
    </div>
  

  );
};


export default BuildPizza;