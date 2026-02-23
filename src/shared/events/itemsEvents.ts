interface Item {
  id: number;
  nombre: string;
  descripcion: string;
}

export const ITEM_SELECCIONADO = "item:eleccionado";
export const ITEM_DESELECCIONADO = "item:deseleccionado";

export const dispatchItemSeleccionados = (item: Item) => {
  window.dispatchEvent(new CustomEvent(ITEM_SELECCIONADO, { detail: item }));
};

export const dispatchItemDeseleccionados = (id: number) => {
  window.dispatchEvent(new CustomEvent(ITEM_DESELECCIONADO, { detail: id }));
};
