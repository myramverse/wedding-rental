import { useCallback, useState } from "react";
import { findProduct } from "../data/products";
import ProductImage from "./ProductImage";
import "./ProductMedia.css";

// بيعرض صورة المنتج. الطقم (عريس وعروسة) له صورة واحدة كاملة (product.image)،
// ولو الصورة دي لسه مش موجودة بيعرض صورتي الفستان والبدلة جنب بعض من غير فاصل.
export default function ProductMedia({ product, alt, eager = false, onStatus }) {
  const [setStatus, setSetStatus] = useState("loading");
  const handleSetStatus = useCallback(
    (status) => {
      setSetStatus(status);
      if (onStatus) onStatus(status);
    },
    [onStatus]
  );

  if (product.type === "set") {
    if (product.image && setStatus !== "fallback") {
      return (
        <ProductImage
          src={product.image}
          alt={alt}
          type="dress"
          category={product.category}
          audience={product.audience}
          tone={product.id}
          eager={eager}
          onStatus={handleSetStatus}
        />
      );
    }

    const parts = (product.includes || []).map(findProduct).filter(Boolean);
    return (
      <div className="setimg" role="img" aria-label={alt}>
        {parts.map((part) => (
          <div key={part.id} className="setimg__part">
            <ProductImage
              src={part.image}
              alt=""
              type={part.type}
              category={part.category}
              audience={part.audience}
              tone={part.id}
              eager={eager}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <ProductImage
      src={product.image}
      alt={alt}
      type={product.type}
      category={product.category}
      audience={product.audience}
      tone={product.id}
      eager={eager}
      onStatus={onStatus}
    />
  );
}
