import { createContext, useContext, useReducer } from 'react'

const CartContext = createContext(null)

const initialState = {
  items: [],         // [{ item, quantity, sugar, temperature, notes }]
  orderType: 'dine-in',
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { item, quantity = 1, sugar = 'Normal', temperature = 'Dingin', notes = '' } = action.payload
      const existingIdx = state.items.findIndex(
        (i) => i.item.id === item.id && i.sugar === sugar && i.temperature === temperature
      )
      if (existingIdx >= 0) {
        const updated = [...state.items]
        updated[existingIdx] = { ...updated[existingIdx], quantity: updated[existingIdx].quantity + quantity }
        return { ...state, items: updated }
      }
      return { ...state, items: [...state.items, { item, quantity, sugar, temperature, notes }] }
    }
    case 'REMOVE_ITEM': {
      return { ...state, items: state.items.filter((_, i) => i !== action.payload) }
    }
    case 'UPDATE_QUANTITY': {
      const { index, quantity } = action.payload
      if (quantity <= 0) {
        return { ...state, items: state.items.filter((_, i) => i !== index) }
      }
      const updated = [...state.items]
      updated[index] = { ...updated[index], quantity }
      return { ...state, items: updated }
    }
    case 'SET_ORDER_TYPE': {
      return { ...state, orderType: action.payload }
    }
    case 'CLEAR_CART': {
      return { ...state, items: [] }
    }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const totalItems = state.items.reduce((sum, i) => sum + i.quantity, 0)
  const subtotal = state.items.reduce((sum, i) => sum + i.item.price * i.quantity, 0)
  const tax = Math.round(subtotal * 0.1)
  const total = subtotal + tax

  const addItem = (item, options = {}) =>
    dispatch({ type: 'ADD_ITEM', payload: { item, ...options } })

  const removeItem = (index) => dispatch({ type: 'REMOVE_ITEM', payload: index })

  const updateQuantity = (index, quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { index, quantity } })

  const setOrderType = (type) => dispatch({ type: 'SET_ORDER_TYPE', payload: type })

  const clearCart = () => dispatch({ type: 'CLEAR_CART' })

  return (
    <CartContext.Provider
      value={{ ...state, totalItems, subtotal, tax, total, addItem, removeItem, updateQuantity, setOrderType, clearCart }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
