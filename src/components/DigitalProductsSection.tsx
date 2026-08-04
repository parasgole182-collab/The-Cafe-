import React, { useState } from 'react';
import { Bot, Video, Layout, ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { DIGITAL_PRODUCTS_DATA } from '../data/contentData';
import { DigitalProduct } from '../types';

export const DigitalProductsSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<DigitalProduct | null>(null);

  const getProductIcon = (iconName: string) => {
    switch (iconName) {
      case 'Bot': return <Bot className="w-6 h-6 text-cyan-400" />;
      case 'Video': return <Video className="w-6 h-6 text-purple-400" />;
      case 'Layout': return <Layout className="w-6 h-6 text-emerald-400" />;
      default: return <Layout className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <section id="products" className="py-24 relative bg-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono uppercase tracking-widest font-semibold">
            <span>In-House Products</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-display">
            Digital Products By <span className="text-gradient-emerald">aarambh.tech</span>
          </h2>

          <p className="text-base sm:text-lg text-neutral-300 font-light leading-relaxed">
            Alongside client projects, aarambh.tech also builds digital products designed to help people learn, create, and grow.
          </p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {DIGITAL_PRODUCTS_DATA.map((product: DigitalProduct) => (
            <div
              key={product.id}
              className="glass-panel-interactive rounded-2xl p-7 flex flex-col justify-between border border-white/10 relative group"
            >
              <div>
                {/* Product Cover Box */}
                <div className={`aspect-video rounded-xl bg-gradient-to-br ${product.coverGradient} p-6 mb-6 flex flex-col justify-between border border-white/10`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-black/60 text-white">
                      {product.badge}
                    </span>
                    <span className="text-xs font-mono text-emerald-300 font-bold">
                      {product.pricePlaceholder}
                    </span>
                  </div>

                  <div className="my-auto self-center p-3 rounded-xl bg-black/40 border border-white/10">
                    {getProductIcon(product.iconName)}
                  </div>

                  <div className="text-[10px] font-mono text-neutral-300">
                    aarambh.tech Release
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 font-display group-hover:text-emerald-300 transition-colors">
                  {product.title}
                </h3>

                <p className="text-xs text-neutral-300 font-light leading-relaxed mb-6">
                  {product.description}
                </p>

                <div className="space-y-2 mb-8 pt-4 border-t border-white/10">
                  {product.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedProduct(product)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-neutral-900 hover:bg-emerald-500 text-white hover:text-neutral-950 text-xs font-bold transition-all duration-300 border border-white/10 hover:border-emerald-400"
              >
                <span>View Product Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

            </div>
          ))}
        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel max-w-lg w-full rounded-2xl border border-indigo-500/40 p-6 sm:p-8 relative space-y-6 shadow-2xl">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-white bg-neutral-900 border border-white/10 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-xs font-mono text-indigo-400 uppercase tracking-widest block">
                Digital Product // {selectedProduct.badge}
              </span>
              <h3 className="text-2xl font-bold text-white font-display">{selectedProduct.title}</h3>
            </div>

            <p className="text-sm text-neutral-300 font-light leading-relaxed">
              {selectedProduct.description}
            </p>

            <div className="p-4 rounded-xl bg-neutral-900 border border-white/10 space-y-2">
              <span className="text-xs font-mono text-emerald-400 font-bold block">Included Assets:</span>
              <ul className="space-y-1 text-xs text-neutral-300">
                {selectedProduct.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <span className="text-sm font-mono text-white font-bold">{selectedProduct.pricePlaceholder}</span>
              <button
                onClick={() => setSelectedProduct(null)}
                className="px-5 py-2 rounded-full bg-emerald-400 text-neutral-950 font-bold text-xs"
              >
                Inquire Access
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
