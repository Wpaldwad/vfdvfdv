import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async () => {
    const response = await fetch('http://localhost:3333/products/all');
    
    if (!response.ok) {
      throw new Error('Ошибка загрузки данных с сервера');
    }
    
    const data = await response.json();
    
    if (Array.isArray(data)) {
        return data;
    } else if (data && data.data) {
        return data.data;
    } else {
        return []; 
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle', 
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload; 
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        console.error("Ошибка Redux:", action.error.message);
      });
  },
});

export default productsSlice.reducer;