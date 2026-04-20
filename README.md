# FlowForge (Workflow Designer)

**FlowForge** is a scalable **Workflow Designer** inspired by **Zapier / Node-RED**. Build workflows visually using a drag-and-drop canvas, configure each node with dynamic forms, validate structure, and run a mock step-by-step simulation.

## Highlights

- **Drag & drop** nodes from a palette onto a React Flow canvas
- **Connect, select, delete** nodes and edges
- **Dynamic configuration panel** (React Hook Form) with **type-safe** node schemas
- **Zustand state store** for scalable, predictable state management
- **Mock API layer** (`GET /automations`, `POST /simulate`) with realistic async behavior
- **Workflow validation** (Start/End required, no disconnected islands)
- Clean, modular architecture designed for **feature growth** and **backend swap-in**

---

## Tech Stack

- **React 19**, **TypeScript**
- **Vite** (fast dev server + build)
- **React Flow** (workflow canvas)
- **Zustand** (graph + selection state)
- **React Hook Form** (forms and dynamic fields)
- **Tailwind CSS v4** (clean UI)

---

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## How to Use (Demo Flow)

1. **Drag nodes** from the left **Nodes** palette onto the canvas.
2. **Connect nodes** by dragging from a source handle to a target handle.
3. **Select a node** to open the right-side **Node configuration** panel.
4. Configure node fields:
   - **Start**: title, metadata (key-value pairs)
   - **Task**: title (required), description, assignee, due date, custom fields
   - **Approval**: title, approver role, auto-approve threshold
   - **Automated**: title, action (from mock API), dynamic parameters
   - **End**: message, summary flag
5. Check the **Validation** banner in the Simulation section.
6. Click **Run simulation** to see a step-by-step execution log.

---

## Core Concepts (Architecture)

### 1) React Flow = Canvas + Interactions
The canvas is implemented using React Flow. It provides:
- node rendering
- edges and connection handles
- selection and deletion

This project uses a **controlled** setup: React Flow renders data from the store, and emits changes back to the store.

### 2) Zustand = Single Source of Truth
The full workflow graph lives in `src/store/workflowStore.ts`:

- **`nodes`**: React Flow nodes with strongly typed `data`
- **`edges`**: React Flow edges
- **`selectedNodeId`**: drives the right-side editor panel
- handlers: `onNodesChange`, `onEdgesChange`, `onConnect`, `addWorkflowNode`, `updateNodeData`

This keeps UI thin and makes the app easy to extend (e.g., autosave, collaboration, versioning).

### 3) Node Data is Strongly Typed (TypeScript)
Node config is modeled with a **discriminated union** in `src/types/workflow.ts`:
- `WorkflowNodeData` has `kind: 'start' | 'task' | 'approval' | 'automated' | 'end'`
- Each `kind` carries the exact shape required for that node

This prevents whole classes of bugs (wrong fields, unsafe casting, missing properties).

### 4) Forms are Dynamic per Node Type (React Hook Form)
When a node is selected, `NodeConfigFormRouter` renders the correct form component.

- Each form uses `watch()` to stream changes into the store via `updateNodeData`.
- The Automated node form renders parameter inputs based on the action definition returned by the API.

### 5) Mock API Layer = Clean Boundary
All “backend” behavior is behind `src/services/`:

- `GET /automations`: returns automation definitions
- `POST /simulate`: accepts workflow JSON and returns mock execution steps

You can replace the mock implementation with a real server without rewriting UI components.

---

## Workflow Validation Rules

Before simulation, the workflow is validated (`src/utils/workflowGraph.ts`):

- **At least one Start node must exist**
- **At least one End node must exist**
- **All nodes must be connected** (no isolated islands)

The simulation button is disabled until the workflow is valid.

---

## API Contract (Mocked)

### GET `/automations`

Returns:

```json
[
  { "id": "send_email", "label": "Send Email", "params": ["to", "subject"] },
  { "id": "generate_doc", "label": "Generate Document", "params": ["template", "recipient"] }
]
```

### POST `/simulate`

Input:
- A serialized workflow: nodes + edges (plain JSON)

Output:
- A list of ordered mock execution steps (used to render the Simulation panel log)

---

## Folder Structure

```text
src/
  components/   # App building blocks (canvas, panels, palette)
  nodes/        # React Flow node renderers + nodeTypes map
  forms/        # Node forms (React Hook Form) + router
  store/        # Zustand store (nodes, edges, selection)
  hooks/        # Reusable hooks (automations, validation, simulation)
  services/     # API boundary + mock implementations
  types/        # Strong types for nodes, workflow, API DTOs
  utils/        # Serialization, validation, simulation ordering
```

---

## Why This Is “Scalable”

- **Separation of concerns**: UI, state, domain types, services, and utilities are split cleanly
- **Strong typing**: node data is modeled as a discriminated union to keep code safe as it grows
- **Service boundary**: mock API can be swapped with a real backend without redesign
- **Composable hooks**: simulation/validation/automation loading logic is reusable and testable

---

## Next Enhancements (Optional)

- Save/load workflows (JSON import/export)
- Enforce directional rules (e.g., Start has no incoming, End has no outgoing)
- Better validation: ensure path from Start reaches End, no cycles (if desired)
- Node templates, search palette, undo/redo
- Backend integration + persistence (e.g., PostgreSQL + REST/GraphQL)

---

## Author

Built as a clean, production-style assignment submission focusing on architecture, typing, and extensibility.

