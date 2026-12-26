# The Amlaverse V6
This is one static site for laptops, tablets and phones. Extract the new folder separately from older versions. Open the extracted folder containing index.html in VS Code. In a terminal there run:

    python -m http.server 8085

Open http://localhost:8085. Stop an old server on that port with Ctrl+C first. If your browser still shows the old version use Ctrl+F5. A phone's localhost refers to the phone, not your laptop. For a shared URL use a static host.

## Publishing
For GitHub Pages, put the extracted contents in the root of the published branch, with index.html at the top level. For Vercel choose a static project with no build command. No package install or backend is required.

Before publishing, review assets/resume.pdf. This is the original supplied Amla_Patil_Resume_v4.pdf, including the phone number, email, existing Portfolio link and CreditWise entry. The site does not feature CreditWise separately. Replace the PDF at the same path when it changes. Contact opens a draft in the visitor's email app. The visitor still needs to send it. There is no server or message database. Visitors can also copy the email or download the vCard.

## What's where
- index.html has separate groups of animated world links. The book opens on first visit when motion is enabled. Clear the site's local storage to replay it.
- experience.html contains the Nextyn internship and a separate leadership timeline. recruiter.html contains the short summary, filters and projects. Update both when the internship changes.
- resume.html includes direct access, a PDF viewer and an illustrated role selector.
- contact.html contains the linked constellation, folding letter and contact card. assets/Amla.vcf contains the email and GitHub URL.
- worlds/ contains each individual page. The original project animations are in demos/. The project viewer changes the illustration's viewport, not the live production app.
- assets/worlds.css and assets/worlds.js define the new rooms. Other styles and scripts retain the responsive navigation, reader, gallery and accessible motion controls.
- Nature sound is always opt-in. Select Sound off, then Rain or Leaves. It stops on navigation or when the tab is hidden. Recruiter mode is silent.
- The scenes use HTML, CSS, SVG and canvas. The miniature buildings and orbit are stylised illustrations. The site does not include fully modelled 3D environments, a live trading terminal, a working video editor or an email delivery service.
- The public media slots are empty until you provide files. To add your own work, copy approved files into media/ and edit the arrays in media/collection.js using its examples. Use simple filenames with extensions. The dance sequence expects eight stills, in the order shown in the file. It can be skipped and replayed by swiping. Gallery file pickers are temporary local previews and do not publish anything. No personal photos or artwork were fabricated.
- To verify local links and project requirements run python test.py.

## V6 controls
Click Dance on the homepage orbit. The stage opens by itself once per tab in immersive mode. With no personal footage there is a four-beat curtain introduction. For a private preview open the file selector below the stage. Choose the eight shots in sequence and press Play intro. Scroll replay pins the stage and lets you scrub through the shots vertically. Skip intro, horizontal swipes and the labelled shot buttons are also available. No selected file is uploaded or retained after leaving the page. Only pick your own material. Any audio in these preview clips is muted.

For permanent media, use the dance list in media/collection.js for images and MP4 or WebM clips, the mudras list for hand gestures and the performances list for the stage gallery. Add the exact filenames to the media folder. Use planted only for a confirmed total. It starts as null.

Technology projects and the environment project row move sideways as you scroll down or back up. Open project gives you the full description and the original demonstration. Skip projects moves past the row. Lightweight mode and very short windows use native horizontal scrolling and arrows. The recruiter project grid remains directly filterable.

The forest uses drawn scenery and a local Three.js grove with canvas fallback. Use the season buttons or drag across the grove to explore. No external assets are needed.
