
export const resolvePizzaConfig = (currentBuild, options) => {
  
  const base = options.base.find((item) => item._id === currentBuild.baseId);
  const sauce = options.sauce.find((item) => item._id === currentBuild.sauceId);
  const cheese = options.cheese.find((item) => item._id === currentBuild.cheeseId);


  const vegetables = options.vegetable.filter((item) =>
    currentBuild.vegetableIds.includes(item._id)
  );

  const vegetablesTotal = vegetables.reduce((sum, veg) => sum + veg.price, 0);
  const singlePizzaPrice = base.price + sauce.price + cheese.price + vegetablesTotal;

  return {
    baseId: base._id,
    sauceId: sauce._id,
    cheeseId: cheese._id,
    vegetableIds: vegetables.map((v) => v._id),
    // the actual display data — name AND price snapshotted together
    base: { name: base.name, price: base.price },
    sauce: { name: sauce.name, price: sauce.price },
    cheese: { name: cheese.name, price: cheese.price },
    vegetables: vegetables.map((v) => ({ name: v.name, price: v.price })),
    singlePizzaPrice,
  };
};