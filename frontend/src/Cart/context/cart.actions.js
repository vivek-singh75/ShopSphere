export const addCartItem = (cart, product, quantity = 1) => {
    const productInfo = {
        _id: product._id,
        brand: product.brand,
        price: product.price,
        discountPercentage: product.discountPercentage,
        thumbnail: product.thumbnail,
        title: product.title
    };

    const existingProduct = cart.find(
        (item) => item._id === productInfo._id
    );

    if (existingProduct) {
        return cart.map((item) =>
            item._id === productInfo._id
                ? { ...item, quantity: item.quantity + quantity }
                : item
        );
    }

    return [...cart, { ...productInfo, quantity }];
};

export const increaseCartQuantity = (cart, _id) => {
    return cart.map((item) =>
        item._id === _id
            ? {
                ...item,
                quantity: item.stock
                    ? Math.min(item.quantity + 1, item.stock)
                    : item.quantity + 1
            }
            : item
    );
};

export const decreaseCartQuantity = (cart, _id) => {
    return cart
        .map((item) =>
            item._id === _id
                ? { ...item, quantity: item.quantity - 1 }
                : item
        )
        .filter((item) => item.quantity > 0);
};

export const removeCartItem = (cart, _id) => {
    return cart.filter((item) => item._id !== _id);
};