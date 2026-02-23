import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Item {
  id: number;
  nombre: string;
  descripcion: string;
}

interface SeleccionState {
  items: Item[];
}

const initialState: SeleccionState = { items: [] };

export const seleccionSlice = createSlice({
  name: "seleccion",
  initialState,
  reducers: {
    agregarItem: (state: SeleccionState, action: PayloadAction<Item>) => {
      const existe = state.items.find((i: Item) => i.id === action.payload.id);
      if (!existe) state.items.push(action.payload);
    },
    quitarItem: (state: SeleccionState, action: PayloadAction<number>) => {
      state.items = state.items.filter((i: Item) => i.id !== action.payload);
    },
  },
});

export const { agregarItem, quitarItem } = seleccionSlice.actions;
export default seleccionSlice.reducer;
