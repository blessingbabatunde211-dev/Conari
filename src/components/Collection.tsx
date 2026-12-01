import { useEffect, useState } from 'react';

type Product = {
  name: string;
  detail: string;
  price: string;
  description: string;
  images: string[];
};

const products: Product[] = [
  {
    name: 'Faith T-Shirt',
    detail: 'Heavyweight cotton, white',
    price: '€85',
    description:
      'A considered everyday piece carrying the quiet conviction of its message. Printed and finished to be lived in.',
    images: ['/image.png', '/image copy.png'],
  },
  {
    name: 'Artistic Flower T-Shirt',
    detail: 'Soft cotton, natural cream',
    price: '€85',
    description:
      'An ink-flower study on a warm cream ground — an expressive form made gentle for daily wear.',
    images: ['/image copy 2.png', '/image copy 3.png'],
  },
];

type ProductCardProps = {
  product: Product;
  index: number;
  onOpen: (product: Product) => void;
};

function ProductCard({ product, index, onOpen }: ProductCardProps) {
  return (
    <button
      type="button"
      className="group block w-full text-left"
      onClick={() => onOpen(product)}
      aria-label={`View ${product.name}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-white">
        <img
          src={product.images[0]}
          alt={`${product.name} laid flat`}
          className="h-full w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.025]"
        />
        <span className="absolute left-5 top-5 text-[10px] uppercase tracking-[0.25em] text-[#0a0a0a]/45">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="absolute bottom-5 right-5 translate-y-2 text-[10px] uppercase tracking-[0.25em] text-[#0a0a0a]/0 transition-all duration-300 group-hover:translate-y-0 group-hover:text-[#0a0a0a]/65">
          View piece
        </span>
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <div>
          <h3 className="font-display text-xl font-normal leading-tight">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-[#0a0a0a]/45">{product.detail}</p>
        </div>
        <p className="shrink-0 text-xs tracking-wider text-[#0a0a0a]/60">
          {product.price}
        </p>
      </div>
    </button>
  );
}

type ProductDetailProps = {
  product: Product;
  onClose: () => void;
};

function ProductDetail({ product, onClose }: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[80] overflow-y-auto bg-[#fafaf8]/95 px-4 py-4 backdrop-blur-sm animate-fade sm:px-8 sm:py-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
    >
      <div className="mx-auto flex min-h-full max-w-6xl items-start justify-center">
        <div className="relative grid w-full overflow-hidden bg-white shadow-[0_24px_80px_rgba(10,10,10,0.12)] md:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
          <button
            type="button"
            onClick={onClose}
            className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#0a0a0a]/15 bg-white/85 text-[11px] uppercase tracking-[0.2em] text-[#0a0a0a]/65 transition-colors duration-300 hover:bg-[#0a0a0a] hover:text-white"
            aria-label="Close product details"
          >
            ×
          </button>

          <div className="bg-[#f7f7f4] p-5 sm:p-8 md:p-10">
            <div className="relative aspect-[4/5] overflow-hidden bg-white">
              {product.images.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`${product.name} ${index === 0 ? 'product view' : 'on model'}`}
                  className={`absolute inset-0 h-full w-full object-contain transition-all duration-500 ${
                    activeImage === index
                      ? 'scale-100 opacity-100'
                      : 'pointer-events-none scale-[1.015] opacity-0'
                  }`}
                />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`relative aspect-square overflow-hidden bg-white transition-opacity duration-300 ${
                    activeImage === index
                      ? 'ring-1 ring-[#0a0a0a]'
                      : 'opacity-55 hover:opacity-100'
                  }`}
                  aria-label={`Show ${index === 0 ? 'product' : 'model'} image`}
                  aria-pressed={activeImage === index}
                >
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-12 md:p-14">
            <div>
              <p className="text-[10px] uppercase tracking-widest-xl text-[#0a0a0a]/45">
                Conari / Collection I
              </p>
              <h2 className="mt-8 max-w-sm font-display text-4xl font-light leading-[1.05] sm:text-5xl">
                {product.name}
              </h2>
              <p className="mt-5 text-sm text-[#0a0a0a]/55">{product.detail}</p>
              <p className="mt-8 max-w-sm text-sm leading-relaxed text-[#0a0a0a]/65">
                {product.description}
              </p>
              <p className="mt-8 font-display text-2xl font-light">
                {product.price}
              </p>
            </div>
            <div className="mt-16 border-t border-[#0a0a0a]/10 pt-6 text-[10px] uppercase tracking-[0.22em] text-[#0a0a0a]/45">
              <p>Image {activeImage + 1} of 2</p>
              <p className="mt-2">Made to be worn, not displayed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Collection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <section id="shop" className="border-t border-[#0a0a0a]/10">
      <div className="mx-auto max-w-7xl px-6 py-28 sm:px-10 md:py-36">
        <div className="mb-16 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-widest-xl text-[#0a0a0a]/45">
              Shop
            </p>
            <h2 className="mt-6 font-display text-4xl font-light leading-tight md:text-5xl">
              Collection I — <span className="italic">Stillness</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-[#0a0a0a]/55">
            Two pieces, made to carry an idea. Choose a garment to see it from
            the studio and in motion.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
          {products.map((product, index) => (
            <ProductCard
              key={product.name}
              product={product}
              index={index}
              onOpen={setSelectedProduct}
            />
          ))}
        </div>
      </div>
      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}
