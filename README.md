# smartcourse-its

> **EF234405 Design & Analysis of Algorithms — Quiz 2**
> Dept. of Electrical Engineering, ITS Surabaya

Web application for optimal study planning using three DAA algorithms.
**No database. No login. No account needed.**

---

## How It Works

Your completion progress is saved automatically in your browser (localStorage).

---

## Algorithms

| Algorithm | Complexity | Purpose |
|---|---|---|
| Topological Sort (Kahn's) | O(V + E) | Valid course ordering + cycle detection |
| BFS | O(V + E) | Find available courses + next-semester preview |
| Dijkstra | O(V² + E) | Fastest graduation path with credit cap |

Curriculum: **77 courses, 86 prerequisite relationships** 

---

## Quick Start

```bash
# 1. Clone
git clone https://github.com/Skoppa256/smartcourse-its.git
cd smartcourse-its

# 2. Backend  (no database needed)
cd backend
npm install
cp .env.example .env
npm run dev        # http://localhost:5000 (default)

# 3. Frontend  (new terminal)
cd frontend
npm install
cp .env.local.example .env.local
npm run dev        # http://localhost:3000 (default)

# 4. Tests
cd backend && npm test
```

---

## Pages

| Route | Description |
|---|---|
| `/` | Landing page |
| `/dashboard` | Main planner — toggle courses, see BFS + Dijkstra results live |
| `/graph` | Interactive DAG visualization (React Flow) |
| `/path` | Fastest graduation path calculator |
| `/topo` | Topological sort viewer — levels of independent courses |

---

## API Endpoints

```
GET  /api/courses              → all 77 courses
GET  /api/courses/graph        → DAG nodes + edges
GET  /api/courses/:id          → course detail + prerequisites

POST /api/algorithm/available        → BFS available courses
POST /api/algorithm/topological      → Kahn's topological sort
POST /api/algorithm/fastest-path     → Dijkstra graduation path
POST /api/algorithm/validate-plan    → validate a custom study plan
```

All algorithm endpoints accept `{ "completed_course_ids": [1, 2, 3, ...] }`.

---

## Tests

```
PASS  TopologicalSort.test.ts  (20 tests)
PASS  BFS.test.ts              (16 tests)
PASS  Dijkstra.test.ts         (14 tests)
─────────────────────────────────────────
Total: 50 tests, 0 failed
```

---

## Project Structure

```
smartcourse-its/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── types.ts          ← TypeScript interfaces
│   │   │   └── curriculum.ts     ← 77 courses + 86 edges (hardcoded)
│   │   ├── algorithms/
│   │   │   ├── TopologicalSort.ts
│   │   │   ├── BFS.ts
│   │   │   └── Dijkstra.ts
│   │   ├── controllers/
│   │   │   └── AlgorithmController.ts
│   │   ├── routes/index.ts
│   │   └── index.ts
│   └── src/__tests__/
│       ├── TopologicalSort.test.ts
│       ├── BFS.test.ts
│       └── Dijkstra.test.ts
└── frontend/
    └── src/
        ├── app/
        │   ├── page.tsx           ← Landing
        │   ├── dashboard/         ← Main planner
        │   ├── graph/             ← DAG visualization
        │   ├── path/              ← Dijkstra path finder
        │   └── topo/              ← Topological sort viewer
        ├── components/
        │   ├── Graph/CurriculumGraph.tsx
        │   ├── Planner/{CourseCard, SemesterColumn}.tsx
        │   ├── Algorithm/AlgorithmStats.tsx
        │   └── UI/Navbar.tsx
        └── lib/
            ├── api.ts
            ├── types.ts
            └── useCompletedCourses.ts  ← localStorage persistence
```

---

## Team

| Member | NRP | Role |
|---|---|---|
| Bradley Widjaja | 5025231036 | 50%: Frontend + Documentation |
| Amadeo Yesa | 5025231160 | 50%: Backend + Algorithms |

---