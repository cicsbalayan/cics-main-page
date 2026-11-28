# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```

## Interactive desk setup

The home page is a tour of a 3D gaming desk (three.js via
`@react-three/fiber`). Every page section has its own camera shot, and
visitors move between them by scrolling, using the camera bar, pressing
keys 1–9, or clicking objects in the scene. **Free look** (button or `F`)
hides the page so the desk can be orbited; `Esc` leaves it.

| What to change | Where |
| --- | --- |
| Camera position and target for each section | `data/shots.ts` |
| Nexus Innovators copy, link and logo | `data/collab.ts` |
| Desk objects, lighting, RGB colours | `components/rig/three/` |
| What the monitors and phone display | `components/rig/three/textures.ts` |
| Camera bar, viewfinder overlay, free look | `components/rig/rig-stage.tsx` |

Sections are wrapped in `ShotSection` (`components/shot-section.tsx`);
its `id` must match a shot id. With `prefers-reduced-motion`, the camera
cuts instead of flying and the lighting holds still. If WebGL is
unavailable, the page shows a static gradient and stays fully usable.
