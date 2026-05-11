import React, { createContext, useContext, useReducer, useEffect, type Dispatch } from 'react';
import type { AppState, AppAction, IsoComponent, IsoConnection } from '../types';
import { createHistoryEntry, pushHistory } from '../utils/history';
import { saveToLocalStorage, loadFromLocalStorage, getThemePreference, saveThemePreference, debounce } from '../utils/helpers';

const initialState: AppState = {
  components: [],
  connections: [],
  selectedId: null,
  selectedConnectionId: null,
  tool: 'select',
  zoom: 1,
  panOffset: { x: 0, y: 0 },
  theme: getThemePreference(),
  history: [],
  historyIndex: -1,
  connectSourceId: null,
};

function recordHistory(state: AppState): Partial<AppState> {
  const entry = createHistoryEntry(state.components, state.connections);
  const { history, historyIndex } = pushHistory(state.history, state.historyIndex, entry);
  return { history, historyIndex };
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_COMPONENT': {
      const newState = {
        ...state,
        components: [...state.components, action.payload],
        selectedId: action.payload.id,
        selectedConnectionId: null,
      };
      return { ...newState, ...recordHistory(newState) };
    }

    case 'UPDATE_COMPONENT': {
      const components = state.components.map((c) =>
        c.id === action.payload.id ? { ...c, ...action.payload.updates } : c,
      );
      const newState = { ...state, components };
      return { ...newState, ...recordHistory(newState) };
    }

    case 'MOVE_COMPONENT': {
      const components = state.components.map((c) =>
        c.id === action.payload.id
          ? { ...c, gridX: action.payload.gridX, gridY: action.payload.gridY }
          : c,
      );
      return { ...state, components };
    }

    case 'DELETE_COMPONENT': {
      const newState = {
        ...state,
        components: state.components.filter((c) => c.id !== action.payload),
        connections: state.connections.filter(
          (conn) => conn.sourceId !== action.payload && conn.targetId !== action.payload,
        ),
        selectedId: state.selectedId === action.payload ? null : state.selectedId,
      };
      return { ...newState, ...recordHistory(newState) };
    }

    case 'SELECT': {
      return {
        ...state,
        selectedId: action.payload.componentId,
        selectedConnectionId: action.payload.connectionId,
        connectSourceId:
          state.tool === 'connect' && action.payload.componentId
            ? state.connectSourceId
            : null,
      };
    }

    case 'SET_TOOL': {
      return {
        ...state,
        tool: action.payload,
        connectSourceId: null,
        selectedId: action.payload !== 'select' ? null : state.selectedId,
      };
    }

    case 'SET_ZOOM': {
      return { ...state, zoom: Math.max(0.2, Math.min(3, action.payload)) };
    }

    case 'SET_PAN': {
      return { ...state, panOffset: action.payload };
    }

    case 'ADD_CONNECTION': {
      const newState = {
        ...state,
        connections: [...state.connections, action.payload],
        connectSourceId: null,
      };
      return { ...newState, ...recordHistory(newState) };
    }

    case 'UPDATE_CONNECTION': {
      const connections = state.connections.map((c) =>
        c.id === action.payload.id ? { ...c, ...action.payload.updates } : c,
      );
      const newState = { ...state, connections };
      return { ...newState, ...recordHistory(newState) };
    }

    case 'DELETE_CONNECTION': {
      const newState = {
        ...state,
        connections: state.connections.filter((c) => c.id !== action.payload),
        selectedConnectionId:
          state.selectedConnectionId === action.payload ? null : state.selectedConnectionId,
      };
      return { ...newState, ...recordHistory(newState) };
    }

    case 'SET_CONNECT_SOURCE': {
      return { ...state, connectSourceId: action.payload };
    }

    case 'UNDO': {
      if (state.historyIndex <= 0) return state;
      const prevIndex = state.historyIndex - 1;
      const entry = state.history[prevIndex];
      return {
        ...state,
        components: JSON.parse(JSON.stringify(entry.components)) as IsoComponent[],
        connections: JSON.parse(JSON.stringify(entry.connections)) as IsoConnection[],
        historyIndex: prevIndex,
        selectedId: null,
        selectedConnectionId: null,
        connectSourceId: null,
      };
    }

    case 'REDO': {
      if (state.historyIndex >= state.history.length - 1) return state;
      const nextIndex = state.historyIndex + 1;
      const entry = state.history[nextIndex];
      return {
        ...state,
        components: JSON.parse(JSON.stringify(entry.components)) as IsoComponent[],
        connections: JSON.parse(JSON.stringify(entry.connections)) as IsoConnection[],
        historyIndex: nextIndex,
        selectedId: null,
        selectedConnectionId: null,
        connectSourceId: null,
      };
    }

    case 'SET_THEME': {
      saveThemePreference(action.payload);
      return { ...state, theme: action.payload };
    }

    case 'LOAD_STATE': {
      const newState = {
        ...state,
        components: action.payload.components as IsoComponent[],
        connections: action.payload.connections as IsoConnection[],
        selectedId: null,
        selectedConnectionId: null,
        connectSourceId: null,
      };
      return { ...newState, ...recordHistory(newState) };
    }

    case 'CLEAR_CANVAS': {
      const newState = {
        ...state,
        components: [],
        connections: [],
        selectedId: null,
        selectedConnectionId: null,
        connectSourceId: null,
      };
      return { ...newState, ...recordHistory(newState) };
    }

    default:
      return state;
  }
}

interface StoreContextValue {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const debouncedSave = debounce((components: IsoComponent[], connections: IsoConnection[]) => {
  saveToLocalStorage({ components, connections });
}, 500);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState, (init) => {
    const saved = loadFromLocalStorage();
    if (saved && saved.components && saved.connections) {
      const loaded = {
        ...init,
        components: saved.components as IsoComponent[],
        connections: saved.connections as IsoConnection[],
      };
      return { ...loaded, ...recordHistory(loaded) };
    }
    return { ...init, ...recordHistory(init) };
  });

  useEffect(() => {
    debouncedSave(state.components, state.connections);
  }, [state.components, state.connections]);

  useEffect(() => {
    if (state.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.theme]);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}

export function useAppState(): AppState {
  const { state } = useStore();
  return state;
}

export function useDispatch(): Dispatch<AppAction> {
  const { dispatch } = useStore();
  return dispatch;
}
