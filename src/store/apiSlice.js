import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const adminApiSlice = createApi({
  reducerPath: 'adminApi',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_ADMIN_BASE,
  }),
  tagTypes: ['Product', 'Category'], // Định nghĩa tags quản lý cache tự động refetch
  endpoints: (builder) => ({
    // Endpoint cho sản phẩm
    getProducts: builder.query({
      query: ({ page, size = 10 }) => `/products?page=${page}&size=${size}`,
      providesTags: ['Product'],
    }),
    createProduct: builder.mutation({
      query: (body) => ({ url: '/products', method: 'POST', body }),
      invalidatesTags: ['Product'],
    }),
    updateProduct: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/products/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({ url: `/products/${id}`, method: 'DELETE', responseHandler: (response) => response.text() }), // Xử lý response không có body
      invalidatesTags: ['Product'],
    }),

    // Endpoint cho danh mục
    getCategories: builder.query({
      query: (params) => {
        if (params?.page) {
          return `/categories?page=${params.page}&size=${params.size || 10}`;
        }
        return '/categories';
      },
      providesTags: ['Category'],
    }),
    createCategory: builder.mutation({
      query: (body) => ({ url: '/categories', method: 'POST', body }),
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation({
      query: ({ id, ...body }) => ({ url: `/categories/${id}`, method: 'PUT', body }),
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation({
      query: (id) => ({ url: `/categories/${id}`, method: 'DELETE', responseHandler: (response) => response.text() }),
      invalidatesTags: ['Category'],
    }),

    // Endpoint cho kho hàng
    getWarehouses: builder.query({
      query: () => '/warehouses',
    }),
  }),
});

export const {
  useGetProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
  useGetWarehousesQuery,
} = adminApiSlice;