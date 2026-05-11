export interface Point3D {
  x: number;
  y: number;
  z: number;
}

export interface Point2D {
  x: number;
  y: number;
}

export type ToolType = 'select' | 'connect' | 'delete';

export type LineStyle = 'solid' | 'dashed';

export type ComponentCategory = 'network' | 'kubernetes' | 'aws' | 'gcp' | 'azure' | 'generic';

export interface IsoComponentDef {
  type: string;
  label: string;
  category: ComponentCategory;
  width: number;
  depth: number;
  height: number;
  icon?: string;
}

export interface IsoComponent {
  id: string;
  type: string;
  label: string;
  gridX: number;
  gridY: number;
  gridZ: number;
  width: number;
  depth: number;
  height: number;
  color: string;
  zIndex: number;
}

export interface IsoConnection {
  id: string;
  sourceId: string;
  targetId: string;
  label: string;
  lineStyle: LineStyle;
  color: string;
}

export interface HistoryEntry {
  components: IsoComponent[];
  connections: IsoConnection[];
}

export interface AppState {
  components: IsoComponent[];
  connections: IsoConnection[];
  selectedId: string | null;
  selectedConnectionId: string | null;
  tool: ToolType;
  zoom: number;
  panOffset: Point2D;
  theme: 'dark' | 'light';
  history: HistoryEntry[];
  historyIndex: number;
  connectSourceId: string | null;
}

export type AppAction =
  | { type: 'ADD_COMPONENT'; payload: IsoComponent }
  | { type: 'UPDATE_COMPONENT'; payload: { id: string; updates: Partial<IsoComponent> } }
  | { type: 'MOVE_COMPONENT'; payload: { id: string; gridX: number; gridY: number } }
  | { type: 'DELETE_COMPONENT'; payload: string }
  | { type: 'SELECT'; payload: { componentId: string | null; connectionId: string | null } }
  | { type: 'SET_TOOL'; payload: ToolType }
  | { type: 'SET_ZOOM'; payload: number }
  | { type: 'SET_PAN'; payload: Point2D }
  | { type: 'ADD_CONNECTION'; payload: IsoConnection }
  | { type: 'UPDATE_CONNECTION'; payload: { id: string; updates: Partial<IsoConnection> } }
  | { type: 'DELETE_CONNECTION'; payload: string }
  | { type: 'SET_CONNECT_SOURCE'; payload: string | null }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'SET_THEME'; payload: 'dark' | 'light' }
  | { type: 'LOAD_STATE'; payload: { components: IsoComponent[]; connections: IsoConnection[] } }
  | { type: 'CLEAR_CANVAS' };
