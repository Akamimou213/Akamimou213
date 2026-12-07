# Drumee ads in Remotion (pilot: C08)

## Open the editor (Studio)
- `cd remotion`
- `npm install` (first time only)
- `npx remotion studio`
- Open the link it prints (http://localhost:3000)

## Change the text
- Pick **C08WhichFinal** on the left
- Open the **Props** panel on the right
- Edit any line: headline, files, answers, button, price, workspace name
- The preview updates at once. Press **Save** to keep it as the new default.

## Make the video
- `npm run render`
- The file lands in `out/C08-remotion-916.mp4`

## Where things live
- `src/kit/`: the brand kit, shared by every ad: colours, headline, app card, file row, pill, app tile, logo, bottom button, price line
- `src/C08WhichFinal.tsx`: the C08 ad
- `public/`: fonts, logo and audio
