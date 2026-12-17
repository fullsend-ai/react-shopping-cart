import { renderHook } from '@testing-library/react';
import { ICartProduct } from 'models';
import React, { ReactNode } from 'react';
import { ProductsProvider } from '..';
import useProducts from '../useProducts';

import { mockProducts } from 'utils/test/mocks';
import { getProducts } from 'services/products';

const wrapper = ({ children }: { children: ReactNode }) => (
  <ProductsProvider>{children}</ProductsProvider>
);

describe('[contexts] - products-context', () => {
  describe('useProducts', () => {
    let isFetching: boolean;
    let products: ICartProduct[];
    let filters: string[];
    let brandFilters: string[];
    const originalUseContext = React.useContext;

    const setupMockUseContext = (options: { [key: string]: any } = {}) => {
      isFetching = false;
      products = options.initialProducts || [];
      filters = options.initialFilters || [];
      brandFilters = options.initialBrandFilters || [];

      const mockSetIsFetching = jest.fn().mockImplementation((newState) => {
        isFetching = newState;
        return isFetching;
      });

      const mockSetProducts = jest
        .fn()
        .mockImplementation((fetchedProducts) => {
          products = fetchedProducts;
          return products;
        });
      const mockSetFilters = jest.fn().mockImplementation((activeFilters) => {
        filters = activeFilters;
        return filters;
      });
      const mockSetBrandFilters = jest
        .fn()
        .mockImplementation((activeBrandFilters) => {
          brandFilters = activeBrandFilters;
          return brandFilters;
        });

      const mockUseContext = jest.fn().mockImplementation(() => ({
        isFetching: false,
        setIsFetching: mockSetIsFetching,
        products: options.initialProducts,
        setProducts: mockSetProducts,
        filters: options.initialFilters,
        setFilters: mockSetFilters,
        brandFilters: options.initialBrandFilters,
        setBrandFilters: mockSetBrandFilters,
      }));
      React.useContext = mockUseContext;
    };

    const resetMocks = () => {
      React.useContext = originalUseContext;
    };

    describe('fetchProducts', () => {
      afterEach(() => {
        resetMocks();
      });

      test('should filter products', async () => {
        setupMockUseContext({ initialProducts: mockProducts });

        const { result } = renderHook(() => useProducts(), { wrapper });

        expect(products).toEqual(mockProducts);
        await result.current.filterProducts(['M']);
        expect(products).toEqual([
          {
            availableSizes: ['M', 'ML'],
            currencyFormat: '$',
            currencyId: 'USD',
            description: '',
            id: 13,
            installments: 5,
            isFreeShipping: true,
            price: 29.45,
            sku: 51498472915966370,
            style: 'Tule',
            title: 'Black Tule Oversized',
          },
          {
            availableSizes: ['XS', 'S', 'M', 'ML', 'L', 'XL', 'XXL'],
            currencyFormat: '$',
            currencyId: 'USD',
            description: '100% combed ring-spun cotton, 145gsm',
            id: 16,
            installments: 9,
            isFreeShipping: true,
            price: 13,
            sku: 1771149885871948,
            style: 'Red Hat AI logo',
            title: 'Red Hat AI Black T-Shirt',
          },
          {
            availableColors: ['Black', 'White'],
            colorImages: { Black: 1, White: 2 },
            availableSizes: [],
            currencyFormat: '$',
            currencyId: 'USD',
            description:
              '21 oz insulated stainless steel water bottle, Standard Mouth, Red Hat logo print',
            id: 19,
            installments: 0,
            isFreeShipping: true,
            price: 34.95,
            sku: 2121000000000001,
            style: '',
            title: 'Hydro Flask 21 oz Standard Mouth water bottle',
          },
          {
            availableSizes: [],
            currencyFormat: '$',
            currencyId: 'USD',
            description:
              'Padded 17.3" laptop and 10.1" tablet sleeves, organization panel, expandable side pockets, Red Hat logo',
            id: 21,
            installments: 0,
            isFreeShipping: true,
            price: 40,
            sku: 4400000000000001,
            style: 'RHNLOD-044',
            title: 'Case Logic 17.3" Laptop Backpack',
          },
          {
            availableSizes: [],
            currencyFormat: '$',
            currencyId: 'USD',
            description:
              'Red Hat Fedora magnetic lapel pin — iron stamped soft enamel plated pin with magnetic closure. 25mm x 19mm',
            id: 22,
            installments: 0,
            isFreeShipping: true,
            price: 2.07,
            sku: 6212300000000001,
            style: 'RHEU-621230',
            title: 'Fedora Magnetic Lapel Pin',
          },
          {
            availableSizes: [],
            currencyFormat: '$',
            currencyId: 'USD',
            description:
              'Red Hat Eco Socks — knitted socks, 80% cotton 17% polyamide 3% elastane. Branded with Red Hat Fedora icon and logo',
            id: 23,
            installments: 0,
            isFreeShipping: true,
            price: 10.91,
            sku: 6212070000000001,
            style: 'RHEU-621207',
            title: 'Red Hat Eco Socks',
          },
          {
            availableSizes: [],
            currencyFormat: '$',
            currencyId: 'USD',
            description:
              'Red Hat Recycled Trucker Cap — solid black low-profile cap with embroidered Red Hat fedora logo on the front, Red Hat wordmark on the back, metal slide-buckle closure',
            id: 24,
            installments: 0,
            isFreeShipping: true,
            price: 24,
            sku: 6210420000000001,
            style: 'RHEU-621042',
            title: 'Recycled Trucker Cap',
          },
          {
            availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
            currencyFormat: '$',
            currencyId: 'USD',
            description:
              'Red Hat Stormtech pique polo — H2X-DRY micro-pique performance polo, 3-button placket, Fedora icon on left chest, Red Hat logo at back collar',
            id: 25,
            installments: 0,
            isFreeShipping: true,
            price: 35.45,
            sku: 1483000000000001,
            style: 'RHNL-035',
            title: 'Stormtech Pique Polo Mens',
          },
        ]);
      });

      test('should keep the brand filter when filtering by size', async () => {
        setupMockUseContext({
          initialProducts: mockProducts,
          initialBrandFilters: ['Red Hat'],
        });

        const { result } = renderHook(() => useProducts(), { wrapper });

        await result.current.filterProducts(['M']);
        expect(products.map((p) => p.title)).toEqual([
          'Red Hat AI Black T-Shirt',
          'Hydro Flask 21 oz Standard Mouth water bottle',
          'Case Logic 17.3" Laptop Backpack',
          'Fedora Magnetic Lapel Pin',
          'Red Hat Eco Socks',
          'Recycled Trucker Cap',
          'Stormtech Pique Polo Mens',
        ]);
        expect(filters).toEqual(['M']);
        expect(brandFilters).toEqual(['Red Hat']);
      });
    });

    describe('size-less products', () => {
      afterEach(() => {
        resetMocks();
      });

      test.each([
        [['S'], []],
        [['S', 'XL'], []],
        [['S'], ['Red Hat']],
      ])(
        'should list every product with no sizes when filtering by %p and brand %p',
        async (sizes, brands) => {
          setupMockUseContext({
            initialProducts: mockProducts,
            initialBrandFilters: brands,
          });
          const catalog = await getProducts();
          const sizeless = catalog.filter((p) => p.availableSizes.length === 0);

          const { result } = renderHook(() => useProducts(), { wrapper });

          await result.current.filterProducts(sizes);
          const titles = products.map((p) => p.title);

          expect(sizeless.length).toBeGreaterThan(0);
          expect(titles).toContain(
            'Hydro Flask 21 oz Standard Mouth water bottle'
          );
          sizeless.forEach(({ title }) => expect(titles).toContain(title));
          products
            .filter((p) => p.availableSizes.length > 0)
            .forEach((p) => {
              expect(
                p.availableSizes.some((size) => sizes.includes(size))
              ).toBe(true);
            });
          expect(
            catalog.filter(
              (p) =>
                p.availableSizes.length > 0 &&
                !p.availableSizes.some((size) => sizes.includes(size))
            ).length
          ).toBeGreaterThan(0);
        }
      );
    });

    describe('filterProductsByBrand', () => {
      afterEach(() => {
        resetMocks();
      });

      test('should show only products of the selected brand', async () => {
        setupMockUseContext({ initialProducts: mockProducts });

        const { result } = renderHook(() => useProducts(), { wrapper });

        await result.current.filterProductsByBrand(['Red Hat']);
        expect(products.map((p) => p.title)).toEqual([
          'Red Hat AI Black T-Shirt',
          'Craghoppers Grey Half Zip Fleece',
          'Pullover Heather Grey Hoodie Unisex',
          'Hydro Flask 21 oz Standard Mouth water bottle',
          'Black & Red Contrast Hoodie',
          'Case Logic 17.3" Laptop Backpack',
          'Fedora Magnetic Lapel Pin',
          'Red Hat Eco Socks',
          'Recycled Trucker Cap',
          'Stormtech Pique Polo Mens',
        ]);
        expect(brandFilters).toEqual(['Red Hat']);
      });

      test('should combine the brand filter with the size filter', async () => {
        setupMockUseContext({
          initialProducts: mockProducts,
          initialFilters: ['S'],
        });

        const { result } = renderHook(() => useProducts(), { wrapper });

        await result.current.filterProductsByBrand(['Red Hat']);
        expect(products.map((p) => p.title)).toEqual([
          'Red Hat AI Black T-Shirt',
          'Craghoppers Grey Half Zip Fleece',
          'Pullover Heather Grey Hoodie Unisex',
          'Hydro Flask 21 oz Standard Mouth water bottle',
          'Black & Red Contrast Hoodie',
          'Case Logic 17.3" Laptop Backpack',
          'Fedora Magnetic Lapel Pin',
          'Red Hat Eco Socks',
          'Recycled Trucker Cap',
          'Stormtech Pique Polo Mens',
        ]);
        expect(filters).toEqual(['S']);
      });

      test('should return only size-less products when the brand does not offer the size', async () => {
        setupMockUseContext({
          initialProducts: mockProducts,
          initialFilters: ['X'],
        });

        const { result } = renderHook(() => useProducts(), { wrapper });

        await result.current.filterProductsByBrand(['Red Hat']);
        expect(products.map((p) => p.title)).toEqual([
          'Hydro Flask 21 oz Standard Mouth water bottle',
          'Case Logic 17.3" Laptop Backpack',
          'Fedora Magnetic Lapel Pin',
          'Red Hat Eco Socks',
          'Recycled Trucker Cap',
        ]);
      });

      test('should restore size-only filtering when the brand is cleared', async () => {
        setupMockUseContext({
          initialProducts: mockProducts,
          initialFilters: ['M'],
          initialBrandFilters: ['Red Hat'],
        });

        const { result } = renderHook(() => useProducts(), { wrapper });

        await result.current.filterProductsByBrand([]);
        expect(products.map((p) => p.title)).toEqual([
          'Black Tule Oversized',
          'Red Hat AI Black T-Shirt',
          'Hydro Flask 21 oz Standard Mouth water bottle',
          'Case Logic 17.3" Laptop Backpack',
          'Fedora Magnetic Lapel Pin',
          'Red Hat Eco Socks',
          'Recycled Trucker Cap',
          'Stormtech Pique Polo Mens',
        ]);
        expect(brandFilters).toEqual([]);
      });

      test('should show all products when no filter is selected', async () => {
        setupMockUseContext({ initialProducts: mockProducts });

        const { result } = renderHook(() => useProducts(), { wrapper });

        await result.current.filterProductsByBrand([]);
        expect(products).toEqual(await getProducts());
      });
    });
  });
});
