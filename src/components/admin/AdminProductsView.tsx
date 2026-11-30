'use client';

import { Copy, PencilSimple, Plus } from '@phosphor-icons/react';
import { useMemo, useState } from 'react';
import { AppImage } from '@/components/adapters/AppImage';
import { useAppRouter, useAppSearchParams } from '@/components/adapters/navigation';
import { Button } from '@/components/ui/Button';
import { CustomSelect } from '@/components/ui/CustomSelect';
import { EmptyState, ErrorBanner, PriceTag } from '@/components/ui/Feedback';
import { SelectField, TextAreaField, TextField } from '@/components/ui/FormFields';
import { SegmentedControl } from '@/components/ui/InteractiveControls';
import { SlideDrawer } from '@/components/ui/Overlays';
import { AdminTableSkeleton } from '@/components/ui/Skeletons';
import { MEDIA_MANIFEST } from '@/data/media-manifest';
import { convertIdrToUsd } from '@/lib/currency';
import { getProductPrimaryMedia, getProductTotalStock } from '@/lib/repository';
import {
  duplicateProductAction,
  setProductStatusAction,
  upsertProductAction,
  useDemoStore,
} from '@/lib/store';
import type { GarmentSize, MaterialTag, Product, ProductCategorySlug } from '@/lib/types';
import { productEditorSchema } from '@/lib/validation';
import { usePreferences } from '@/providers/AppProviders';

const GARMENT_SIZES: GarmentSize[] = ['XS', 'S', 'M', 'L', 'XL'];

function createBlankProduct(idrPerUsd: number): Product {
  const ts = String(Date.now()).slice(-5);
  const idr = 2850000;
  return {
    id: `prod-${Date.now()}`,
    slug: `busana-atelier-${ts}`,
    skuPrefix: `NM-NEW-${ts}`,
    name: { id: '', en: '' },
    subtitle: { id: '', en: '' },
    category: 'tailoring-tops',
    collectionTag: 'ARSIP AW26',
    materialTags: ['lurik-atbm'],
    price: { idr, usd: convertIdrToUsd(idr, idrPerUsd) },
    status: 'draft',
    featured: false,
    description: { id: '', en: '' },
    composition: { id: '100% katun organik ATBM', en: '100% ATBM organic cotton' },
    careInstructions: { id: 'Cuci tangan air dingin', en: 'Hand wash cold' },
    originNote: { id: 'Atelier Jakarta', en: 'Jakarta Atelier' },
    modelFitNote: { id: 'Model tinggi 177 cm mengenakan ukuran M', en: 'Model 177 cm wears size M' },
    measurementsCm: {
      S: { chest: 104, length: 72 },
      M: { chest: 108, length: 74 },
      L: { chest: 114, length: 76 },
    },
    colorways: [
      {
        code: 'soga-earth',
        label: { id: 'Tanah Soga', en: 'Soga Earth' },
        hex: '#8C4A27',
        mediaIds: ['med-new-01', 'med-new-02'],
      },
    ],
    variants: GARMENT_SIZES.map((sz) => ({
      sku: `NM-NEW-${ts}-SOG-${sz}`,
      colorCode: 'soga-earth',
      size: sz,
      stock: 4,
    })),
    media: [
      {
        id: 'med-new-01',
        src: '/images/products/lurik-overshirt-01.webp',
        alt: { id: 'Foto studio busana baru', en: 'Studio view of new garment' },
        role: 'primary',
        width: 960,
        height: 1280,
      },
      {
        id: 'med-new-02',
        src: '/images/products/lurik-overshirt-02.webp',
        alt: { id: 'Foto model busana baru', en: 'On-model view of new garment' },
        role: 'hover',
        width: 960,
        height: 1280,
      },
    ],
    pairedProductIds: [],
    createdAt: new Date().toISOString(),
  };
}

export function AdminProductsView() {
  const searchParams = useAppSearchParams();
  const router = useAppRouter();
  const { locale, pick, t } = usePreferences();
  const { state, hydrated } = useDemoStore();

  const editIdParam = searchParams.get('edit');

  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<'all' | ProductCategorySlug>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | Product['status']>('all');
  const [editing, setEditing] = useState<Product | null>(() => {
    if (!editIdParam) return null;
    const match = state.products.find((p) => p.id === editIdParam);
    return match ? structuredClone(match) : null;
  });
  const [editorLang, setEditorLang] = useState<'id' | 'en'>('id');
  const [editorError, setEditorError] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.products.filter((p) => {
      if (catFilter !== 'all' && p.category !== catFilter) return false;
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.name.id.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.skuPrefix.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q)
      );
    });
  }, [state.products, query, catFilter, statusFilter]);

  const productImageChoices = useMemo(
    () => MEDIA_MANIFEST.filter((m) => m.group === 'products' || m.group === 'categories'),
    []
  );

  const closeEditor = () => {
    setEditing(null);
    setEditorError(null);
    if (editIdParam) {
      router.replace('/admin/products', { scroll: false });
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setEditorError(null);

    const parsed = productEditorSchema.safeParse({
      id: editing.id,
      slug: editing.slug,
      skuPrefix: editing.skuPrefix,
      name: editing.name,
      subtitle: editing.subtitle,
      category: editing.category,
      collectionTag: editing.collectionTag,
      materialTags: editing.materialTags,
      price: editing.price,
      status: editing.status,
      featured: editing.featured,
      description: editing.description,
      composition: editing.composition,
      careInstructions: editing.careInstructions,
      originNote: editing.originNote,
      modelFitNote: editing.modelFitNote,
      colorways: editing.colorways,
      variants: editing.variants,
      pairedProductIds: editing.pairedProductIds,
    });

    if (!parsed.success) {
      setEditorError(parsed.error.issues[0]?.message ?? 'Periksa kembali isian formulir produk.');
      return;
    }

    upsertProductAction(editing);
    closeEditor();
  };

  if (!hydrated) {
    return <AdminTableSkeleton mode="products" />;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <div>
          <h1 className="t-display text-ink">{t('adminNavProducts')}</h1>
          <p className="text-xs text-ink-muted mt-1">
            {locale === 'en'
              ? 'Manage bilingual catalog entries, pricing, media, and stock per size variant.'
              : 'Kelola entri katalog dwibahasa, harga IDR/USD, foto, serta stok per varian ukuran.'}
          </p>
        </div>
        <Button
          variant="primary"
          onClick={() => {
            setEditorError(null);
            setEditing(createBlankProduct(state.settings.idrPerUsd));
          }}
        >
          <Plus size={16} weight="light" aria-hidden="true" />
          <span>{locale === 'en' ? 'Add Garment' : 'Tambah Busana'}</span>
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <TextField
          label={locale === 'en' ? 'Search SKU or Name' : 'Cari SKU atau Nama'}
          placeholder="NM-OUT-01 / Beskap"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <SelectField
          label={t('filterCategory')}
          value={catFilter}
          onChange={(e) => setCatFilter(e.target.value as 'all' | ProductCategorySlug)}
        >
          <option value="all">{t('allCategories')}</option>
          {state.categories.map((cat) => (
            <option key={cat.slug} value={cat.slug}>
              {pick(cat.name)}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="Status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | Product['status'])}
        >
          <option value="all">{locale === 'en' ? 'All Statuses' : 'Semua Status'}</option>
          <option value="published">{locale === 'en' ? 'Published' : 'Terbit'}</option>
          <option value="draft">{locale === 'en' ? 'Draft' : 'Draf'}</option>
          <option value="archived">{locale === 'en' ? 'Archived' : 'Arsip'}</option>
        </SelectField>
      </div>

      {filteredProducts.length === 0 ? (
        <EmptyState
          body={
            locale === 'en'
              ? 'No products match the current search or status filter.'
              : 'Tidak ada busana cocok dengan pencarian atau filter status saat ini.'
          }
          actionLabel={t('clearFilters')}
          onAction={() => {
            setQuery('');
            setCatFilter('all');
            setStatusFilter('all');
          }}
        />
      ) : (
        <div className="border border-line bg-elevated overflow-x-auto nm-scroll">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface text-ink-muted border-b border-line">
              <tr>
                <th className="px-4 py-3 font-medium">{locale === 'en' ? 'Garment' : 'Busana'}</th>
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium">{locale === 'en' ? 'Price' : 'Harga'}</th>
                <th className="px-4 py-3 font-medium">{locale === 'en' ? 'Total Stock' : 'Total Stok'}</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">{locale === 'en' ? 'Actions' : 'Aksi'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {filteredProducts.map((product) => {
                const thumb = getProductPrimaryMedia(product);
                const totalStock = getProductTotalStock(product);
                return (
                  <tr key={product.id}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3 min-w-[200px]">
                        <AppImage
                          src={thumb.src}
                          alt={pick(thumb.alt)}
                          width={thumb.width}
                          height={thumb.height}
                          className="w-10 h-auto object-cover bg-surface shrink-0"
                        />
                        <div>
                          <p className="font-serif text-sm text-ink">{pick(product.name)}</p>
                          <p className="text-ink-muted">{product.category}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 tabular-nums text-ink-muted">{product.skuPrefix}</td>
                    <td className="px-4 py-3">
                      <PriceTag amount={product.price} className="text-xs text-ink" />
                    </td>
                    <td className="px-4 py-3 tabular-nums">{totalStock}</td>
                    <td className="px-4 py-3">
                      <CustomSelect
                        size="sm"
                        ariaLabel={`Status ${pick(product.name)}`}
                        value={product.status}
                        onChange={(val) =>
                          setProductStatusAction(product.id, val as Product['status'])
                        }
                        options={[
                          { value: 'published', label: locale === 'en' ? 'Published' : 'Terbit' },
                          { value: 'draft', label: locale === 'en' ? 'Draft' : 'Draf' },
                          { value: 'archived', label: locale === 'en' ? 'Archived' : 'Arsip' },
                        ]}
                        className="min-w-[122px]"
                      />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-1">
                          <button
                          type="button"
                          aria-label={`${locale === 'en' ? 'Edit' : 'Ubah'} ${pick(product.name)}`}
                          onClick={() => {
                            setEditorError(null);
                            setEditing(structuredClone(product));
                          }}
                          className="nm-interactive-chip min-w-10 min-h-10 inline-flex items-center justify-center border border-line hover:border-ink rounded-[2px]"
                        >
                          <PencilSimple size={15} weight="light" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label={`${locale === 'en' ? 'Duplicate' : 'Duplikasi'} ${pick(product.name)}`}
                          onClick={() => duplicateProductAction(product.id)}
                          className="nm-interactive-chip min-w-10 min-h-10 inline-flex items-center justify-center border border-line hover:border-ink rounded-[2px]"
                        >
                          <Copy size={15} weight="light" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Product Editor Drawer */}
      <SlideDrawer
        open={Boolean(editing)}
        onClose={closeEditor}
        side="right"
        widthClassName="w-full sm:max-w-[620px]"
        title={
          editing
            ? editing.name.id || (locale === 'en' ? 'New Garment' : 'Busana Baru')
            : ''
        }
        closeLabel={t('navCloseMenu')}
      >
        {editing && (
          <form onSubmit={handleSaveProduct} className="flex flex-col gap-5">
            {editorError && <ErrorBanner message={editorError} />}

            <div className="flex items-center justify-between gap-3">
              <SegmentedControl
                ariaLabel="Bahasa editor"
                value={editorLang}
                options={[
                  { value: 'id', label: 'Bahasa ID' },
                  { value: 'en', label: 'English EN' },
                ]}
                onChange={setEditorLang}
                compact
              />
              <label className="inline-flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={editing.featured}
                  onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                  className="accent-[var(--accent)]"
                />
                <span>{locale === 'en' ? 'Featured in Home Showcase' : 'Unggulan di Sorotan Beranda'}</span>
              </label>
            </div>

            <TextField
              label={editorLang === 'id' ? 'Nama Busana (ID)' : 'Garment Name (EN)'}
              value={editing.name[editorLang]}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  name: { ...editing.name, [editorLang]: e.target.value },
                })
              }
              required
            />
            <TextField
              label={editorLang === 'id' ? 'Subjudul Bahan (ID)' : 'Material Subtitle (EN)'}
              value={editing.subtitle[editorLang]}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  subtitle: { ...editing.subtitle, [editorLang]: e.target.value },
                })
              }
              required
            />
            <TextAreaField
              label={editorLang === 'id' ? 'Deskripsi 3 Bagian (ID)' : '3-Part Description (EN)'}
              value={editing.description[editorLang]}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  description: { ...editing.description, [editorLang]: e.target.value },
                })
              }
              required
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <TextField
                label="Slug URL"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                required
              />
              <TextField
                label="SKU Prefix"
                value={editing.skuPrefix}
                onChange={(e) => setEditing({ ...editing, skuPrefix: e.target.value })}
                required
              />
              <SelectField
                label={t('filterCategory')}
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as ProductCategorySlug,
                  })
                }
              >
                {state.categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {pick(cat.name)}
                  </option>
                ))}
              </SelectField>
              <SelectField
                label={t('filterMaterial')}
                value={editing.materialTags[0] ?? 'lurik-atbm'}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    materialTags: [e.target.value as MaterialTag],
                  })
                }
              >
                <option value="lurik-atbm">lurik-atbm</option>
                <option value="sutra-alam">sutra-alam</option>
                <option value="linen-wol">linen-wol</option>
                <option value="katun-poplin">katun-poplin</option>
                <option value="wol-katun">wol-katun</option>
                <option value="katun-twill">katun-twill</option>
                <option value="kulit-nabati">kulit-nabati</option>
              </SelectField>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
              <TextField
                label="Harga (IDR)"
                type="number"
                value={editing.price.idr}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    price: { ...editing.price, idr: Number(e.target.value) || 0 },
                  })
                }
                required
              />
              <div className="flex flex-col gap-1.5">
                <TextField
                  label="Price (USD)"
                  type="number"
                  value={editing.price.usd}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      price: { ...editing.price, usd: Number(e.target.value) || 0 },
                    })
                  }
                  required
                />
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      price: {
                        ...editing.price,
                        usd: convertIdrToUsd(editing.price.idr, state.settings.idrPerUsd),
                      },
                    })
                  }
                  className="text-xs text-accent underline underline-offset-4 text-left"
                >
                  {locale === 'en' ? 'Compute USD from rate' : 'Hitung USD dari kurs'}
                </button>
              </div>
            </div>

            {/* Media Picker from Verified .webp Manifest */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <SelectField
                label={locale === 'en' ? 'Primary Image (.webp)' : 'Foto Utama (.webp)'}
                value={editing.media[0]?.src ?? ''}
                onChange={(e) => {
                  const nextMedia = [...editing.media];
                  if (nextMedia[0]) {
                    nextMedia[0] = { ...nextMedia[0], src: e.target.value };
                  }
                  setEditing({ ...editing, media: nextMedia });
                }}
              >
                {productImageChoices.map((img) => (
                  <option key={img.src} value={img.src}>
                    {pick(img.label)}
                  </option>
                ))}
              </SelectField>

              <SelectField
                label={locale === 'en' ? 'Hover / Secondary (.webp)' : 'Foto Sekunder (.webp)'}
                value={editing.media[1]?.src ?? ''}
                onChange={(e) => {
                  const nextMedia = [...editing.media];
                  if (nextMedia[1]) {
                    nextMedia[1] = { ...nextMedia[1], src: e.target.value };
                  }
                  setEditing({ ...editing, media: nextMedia });
                }}
              >
                {productImageChoices.map((img) => (
                  <option key={img.src} value={img.src}>
                    {pick(img.label)}
                  </option>
                ))}
              </SelectField>
            </div>

            {/* Variant Stock Matrix */}
            <div className="border-t border-line pt-4 flex flex-col gap-3">
              <p className="text-xs font-medium text-ink">
                {locale === 'en' ? 'Stock per Size Variant' : 'Stok per Varian Ukuran'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {editing.variants.map((variant, idx) => (
                  <TextField
                    key={variant.sku}
                    label={`${variant.size} (${variant.sku})`}
                    type="number"
                    min={0}
                    value={variant.stock}
                    onChange={(e) => {
                      const val = Math.max(0, Number.parseInt(e.target.value, 10) || 0);
                      const nextVars = editing.variants.map((v, i) =>
                        i === idx ? { ...v, stock: val } : v
                      );
                      setEditing({ ...editing, variants: nextVars });
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
              <Button variant="secondary" onClick={closeEditor}>
                {locale === 'en' ? 'Cancel' : 'Batal'}
              </Button>
              <Button type="submit" variant="primary">
                {locale === 'en' ? 'Save Garment' : 'Simpan Busana'}
              </Button>
            </div>
          </form>
        )}
      </SlideDrawer>
    </div>
  );
}
