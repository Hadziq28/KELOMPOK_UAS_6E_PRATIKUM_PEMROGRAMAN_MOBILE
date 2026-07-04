import React, {
  createContext,
  useContext,
  useState,
} from "react";

export interface WishlistProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  thumbnail: string;
}

interface WishlistContextType {
  wishlist: WishlistProduct[];

  addWishlist: (product: WishlistProduct) => void;

  removeWishlist: (id: number) => void;

  isWishlist: (id: number) => boolean;
}

const WishlistContext =
  createContext<WishlistContextType>(
    {} as WishlistContextType
  );

export function WishlistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [wishlist, setWishlist] = useState<
    WishlistProduct[]
  >([]);

  const addWishlist = (
    product: WishlistProduct
  ) => {
    const exist = wishlist.find(
      (item) => item.id === product.id
    );

    if (!exist) {
      setWishlist([...wishlist, product]);
    }
  };

  const removeWishlist = (id: number) => {
    setWishlist(
      wishlist.filter((item) => item.id !== id)
    );
  };

  const isWishlist = (id: number) => {
    return wishlist.some(
      (item) => item.id === id
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addWishlist,
        removeWishlist,
        isWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}