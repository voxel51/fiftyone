FiftyOne Release Notes
======================

.. default-role:: code

.. _fiftyone-enterprise-2-27-1:

Voxel51 2.27.1
--------------
*Released December 1, 2026*

- **Security fixes** in the Enterprise images:

  - CAS: upgraded nodemailer to 10.1.4, axios to 1.20.0, qs to 6.16.1,
    and source-map-js

- **Adjustable label sizes**: set the line width, box width, and point
  size of 2D labels from a tile's settings. Your choice is remembered
- **Video playback setting per dataset**: choose how the sample page plays
  a dataset's videos with `dataset.app_config.video_decode_strategy`
  (`"auto"`, `"extract"`, `"fetch"`, or `"html"`). When a video's storage
  doesn't allow cross-origin reads, the App now tells you that it fell
  back to standard playback

App
^^^

- Modal prev/next navigation no longer jumps to non-adjacent samples after
  tagging when the grid has no explicit sort
  `#8751 <https://github.com/voxel51/fiftyone/issues/8751>`_

- Hovering or selecting a label lights the labels on other group slices
  that share its `fo.Instance` again, in both directions between 2D and 3D
- Tagging the labels of selected samples in the grid tags only the labels
  that the current filters and visible fields show
- The Inspect panel shows every field in sidebar order. Sort fields
  alphabetically, or drag them into your own order
- String fields with only a few values list them in the grid sidebar
  again, so you can pick one with a single click, and their counts follow
  the active filters
- Drawing a new mask with the pen shows its points and lines as you draw
- Opening a workflow task link no longer loads every plugin and can no
  longer run the App out of memory on deployments with many plugins

Annotation
^^^^^^^^^^

- My work lists work available to pick up in its own section, below
  Assigned to me or Completed
- Batches created from a template keep the template's manual or automatic
  assignment

Core
^^^^

- The SDK connects to MongoDB deployments whose version string has a
  vendor suffix, such as `7.0.12-ent`

Administration
^^^^^^^^^^^^^^

- Fixed connection leaks that made the App and API servers run out of
  sockets over time, most visibly with media on Azure or GCS
- Managed deployments no longer offer the IAM role option for AWS cloud
  credentials

.. _fiftyone-enterprise-2-27-0:

Voxel51 2.27.0
--------------
*Released November 18, 2026*

- **Hybrid search for multimodal data**: an improved query engine
  supports custom SQL and expressions that combine with text search, so
  you can ask the Agent for things like "pedestrians ahead within 20 m of
  ego while driving above 20 m/s". Save a complex query as a projected
  field to filter the entire dataset quickly, and use
  `compute_embeddings()` to embed custom, irregular intervals defined by
  temporal tags or query expressions instead of fixed windows
- **3D previews in the grid**: once you generate point cloud previews with
  ``fiftyone.utils.thumbnails.generate_thumbnails()``, point cloud samples
  in the grid show a 3D preview with their cuboids, and hovering over a 3D
  dynamic group plays through it like a video. Samples with an
  orthographic projection keep showing it
- **One sample page for every media type**: multimodal samples open in the
  same sample page as images, videos, and groups, with the same header,
  sidebars, and timeline, and your plugin panels are available from its
  Layout menu. Filter labels by class from the sidebar
- **Start annotating from the selection tray**: one click turns the
  selected samples, or the current view, into an annotation task that is
  assigned to you and opens right away
- **Project priority**: set a priority on a project, and its new batches
  and benchmarks start at that priority. Group the Projects list by
  priority
- **Saved sample layouts**: save the tiles on a sample page, with their
  slices, 3D cameras, and settings, as a layout you can reuse on any
  sample of the dataset. Layouts are kept when you export and import a
  dataset

App
^^^

- Each label field in the grid sidebar has Show all, Show matching only,
  Hide matching only, and Hide all options. Changing them no longer
  reloads the grid, and the sidebar remembers which fields are expanded
  and where you scrolled for each dataset
- Label filters select the same samples everywhere: in the grid, in the
  sidebar counts, in operators, and in saved queries
- A short tour shows first-time visitors around the dataset page
- Links in the Inspect panel are clickable again
- The eye icons in the sample sidebar choose which attributes show as
  text on labels in Annotate as well as Inspect, and can be set per tile
- Opening a sample from a workflow task or with a schema lens loads its
  fields right away instead of loading the page twice
- If a view fails to load, the App keeps your current view instead of
  silently showing the whole dataset
- Tagging large views no longer times out or slows the App down for other
  users while it runs
- Videos with many labels per frame load faster, and the App no longer
  downloads label fields you've hidden
- The grid's toolbar no longer flickers when you resize it, and its
  buttons shrink to icons one at a time as space runs out
- With several 3D tiles on a sample page, choose their source and shared
  scene settings in the Scene tab
- The grid opens and scrolls quickly again on datasets created before
  FiftyOne 1.0
- Fixed an error that kept datasets with more than about 2 billion frames
  from opening in the App
- 3D scenes with assets at Azure or MinIO URLs, or at relative paths in
  scenes stored there, load again
- New, empty datasets no longer show an error when opened

Annotation
^^^^^^^^^^

- Split a new batch into several batches, randomly, in order, or by the
  values of a field
- Choose a default label schema for a new batch, and its annotate and
  review steps start with it
- The workflow editor has a new design: add a stage from any output or
  connection, see warnings on stages that need attention, and edit a stage
  in a tabbed panel, with a built-in guide
- Dynamic groups of images and 3D samples play on a single timeline, and
  saving annotations on them no longer fails
- A classification stays open as you move between samples and frames, so
  you don't have to reopen it each time
- When you open a 3D sample, its cuboids show their class and attributes,
  like boxes on images
- Configure 3D dataset now sets your dataset up for annotation as well as
  viewing
- Only one person at a time can annotate a sample, including samples
  opened from a dynamic group
- Changing the class or a static attribute of a 3D cuboid track updates
  every frame, and changing a dynamic attribute updates it from that frame
  until its next change
- Editing a mask with the brush, pen, or merge tools keeps the mask's
  original resolution
- Click-to-segment shows its mask on videos and on dynamic groups with a
  timeline
- AI tracking is offered only on video samples, instead of failing on
  dynamic groups
- Workflows created before 2.26 appear in a read-only "Pre-v2.26.0
  project", along with their metrics and batches
- A batch created with "Set up later" keeps the priority you picked
  instead of resetting to P3
- Assigning a benchmark to one labeler no longer assigns it to everyone in
  the pool
- Annotation and review submitted in workflows show up in Metrics

Multimodal
^^^^^^^^^^

- Set up projections and track their runs from a new Projections page in
  the dataset's Manage tab. Datasets whose projections were computed by
  an earlier version can be updated there, and failed projection runs can
  be stopped and retried
- Projections and embeddings on cloud storage recover from temporary
  storage errors
- Find similar in the selection tray works on multimodal datasets

Agent
^^^^^

- Agents can use 121 more built-in operators through MCP
- Panels the Agent builds for you use the App's own design system, so
  they look like the rest of the App

Core
^^^^

- ``fo.delete_dataset()`` no longer fails with "Access to the subsets
  collection is not allowed"

Administration
^^^^^^^^^^^^^^

- AWS cloud credentials can use an IAM role with a web identity token file
  instead of access keys
- Storage settings show when storage access was last checked successfully
- Monitoring > Activity shows the number of users in each role per day,
  and counts service accounts in their own row instead of in the user
  count
- Saved views, layouts, and runs can only be read or changed through the
  SDK by users with access to their dataset
- On self-hosted deployments, runs that request a GPU use a GPU
  orchestrator when one is available instead of requiring one, so
  zoo-model runs work without GPU orchestrators
- Opening a dataset or switching views no longer fails with "You have not
  defined a default connection" after a database connection problem, and
  the App reconnects on its own instead of needing a restart
- Dataset counts in Settings > Users stay up to date, and the access and
  share dialogs show the right access
- The file browser no longer lists the server's own files on deployed
  services

.. _fiftyone-enterprise-2-26-0:

Voxel51 2.26.0
--------------
*Released November 11, 2026*

- **Annotation Projects**: a new top-level Projects page replaces the
  dataset Annotate tab. A project holds batches of annotation work across
  datasets; each batch starts from a workflow template on the whole dataset,
  a subset, or a saved query. My work lists every task assigned to you,
  available to pick up, or completed, and projects and batches have their
  own Metrics tabs
- **Benchmarks and consensus**: run a benchmark batch that scores
  labelers against ground truth on a copy of the dataset, or a consensus
  batch that has several labelers annotate the same samples. Boxes are
  scored on same-class IoU and attributes are scored against their label
  schema, with support for custom scoring plugins
- **Task assignment**: workflow stages have an assignee pool of people and
  groups. Tasks can be split by size or count, claimed from the pool,
  assigned manually or automatically, and prioritized
- **Activity and audit logs**: see who did what at every level of your
  deployment. Every sample has a history panel of its edits, reviews, tags,
  and comments. Every dataset has an Activity tab that lists each change
  and who made it, alongside the dataset's snapshots. The new
  Monitoring > Audit Log records every action across your organization,
  filterable by person, dataset, and event type, and downloadable as CSV
- **Multisensor temporal 3D annotation**: play every camera and LiDAR slice
  of a grouped scene in sync on one timeline, in both Inspect and Annotate,
  and label cuboid and polyline tracks across the whole sequence in the new
  3D viewer. Edit cuboid tracks on the timeline (resize, move, split,
  merge, interpolate, keyframes), with ego and top camera presets and a
  draggable heading arrow. The timeline index for groups of up to 100,000
  samples is created automatically
- **Keypoint and skeleton annotation**: create and edit keypoints in the
  App with guided skeleton placement, per-point attributes, and keypoint
  tracks on video datasets
- **Multimodal scripts and robots**: have an agent write a script over an
  MCAP recording's topics, from a chat or the SDK, and see the results as
  plots, timeline events, 3D geometry, or HTML panels that follow playback.
  Scripts can be shared with your organization. Episodes show URDF robots
  from MCAP attachments, description topics, or an org-wide robot library,
  posed from recorded TF and joint states. Import robots and props from
  USD/USDZ files, including NVIDIA SimReady assets. LeRobot episodes show
  URDF robots and camera frustums
- **A redesigned App**: the datasets page, dataset page, view bar, sidebars,
  panels, runs, Manage and Access pages, share dialog, and annotation sidebar
  have a new look, with no features removed. Workspaces are now called
  Layouts, and the App fits phones and narrow windows
- **Subsets and saved queries**: saved views are now called saved queries,
  and existing saved views carry over. Save exact selections of samples as
  reusable subsets, and organize selected samples into sections in the new
  selection tray
- **New view bar**: write and edit view expressions in the App, add stages
  through descriptor-driven forms, and run similarity search from the bar

App
^^^

- Rotated bounding boxes: 2D detections can carry a `rotation` that renders
  in the App and grid, can be edited with a rotate handle, and interpolates
  between keyframes. The CVAT integration converts rotations between
  degrees and radians
- Temporal tags are available on plain video datasets and the video slices
  of grouped datasets, not only multimodal episodes
- Hide a detection field's bounding boxes from the sidebar, for example to
  see instance masks without their boxes
- `fiftyone.utils.thumbnails.generate_thumbnails()` writes multiple image
  and point cloud sizes, and the App loads the smallest size that covers
  each tile
- The App warns when it is open in more than one tab on the same session
- Video timelines count frames from 1, matching FiftyOne frame numbers
- The runs page shows how long each run took
- Fixed label overlay flicker in the modal and during video playback

Annotation
^^^^^^^^^^

- Label schemas can define field visibility and attributes per field, and
  are now enforced server-side by default. To turn enforcement off, set
  `VFF_SCHEMA_ENFORCEMENT=false` on the `fiftyone-app` container, and on
  `teams-plugins` if your deployment runs a dedicated plugins container
- Add selected samples, or all matching results, to a running batch from
  the selection tray
- Annotation tasks open directly on the layout their fields need, and step
  between samples without returning to the grid
- New batches, benchmarks, and tasks default to priority P3
- Annotation instructions moved into a status bar help tooltip
- Temporal detection supports can no longer be set past the end of the
  video or with a stop frame before the start frame

Multimodal
^^^^^^^^^^

- Projections read each recording once, project every field of every
  channel, and run 1.2-3.3x faster. Text and boolean signals are indexed
  automatically, and adding derived events or summaries no longer
  reprojects recordings
- MCAP recordings in cloud storage open, play, and seek faster. The new
  `fiftyone.multimodal.renditions` module writes smaller playback copies
  for slow links
- Video and grouped video datasets support segment embeddings, with
  matches shown on video timelines and tiles. Search multimodal embeddings
  from the view bar, and color embeddings plots by sample fields
- Save and share multimodal viewer layouts with your organization, or
  move them as JSON files
- Plot text fields, such as a drive mode, as state lanes
- Admins can set one managed storage root for FiftyOne-managed data in
  Settings > Infrastructure > Storage or with
  `FIFTYONE_MANAGED_STORAGE_ROOT`
- Clones and native exports keep precomputed projections; pass
  `export_projections=False` to omit them
- An episode that keeps crashing the projection worker fails after 3
  attempts instead of being retried forever

Agent
^^^^^

- The Agent can create frames views from video datasets at a fixed or
  maximum FPS, and search existing embeddings indexes in natural language
- Every member's Agent follows the organization's default model and
  auto-run setting
- LLM provider connections for the Agent are now stored in a shared,
  organization-level service instead of the Agent's own settings, so the
  Agent can be used in other parts of the platform in future releases
- More built-in operators are available to agents through MCP
- The Agent always works on the dataset, view, and selection of the tab
  you are chatting in

Administration
^^^^^^^^^^^^^^

- The new Monitoring > Activity page shows the work your team produced
  each day and by person
- On-prem users can upload files from their computer to cloud storage and
  import them into a dataset
- Invitations hold a license seat until they expire, and seats are
  assigned per member, so an organization at its limit no longer locks
  out existing members
- Fewer unexpected sign-outs: expired sessions refresh when possible or
  return you to the page you were on after sign-in
- Creating a dataset from a view keeps its indexes

Model and dataset zoo
^^^^^^^^^^^^^^^^^^^^^

- Added models to the Model Zoo: C-RADIOv4, MapAnything, Sapiens2 pose,
  Point Transformer V3 point cloud embeddings, Rex-Omni, Unlimited-OCR,
  PaddleOCR-VL, GLM-OCR, TIPSv2, Muse Glimmer 30B, Qwen3.8-27B, MoGe-3,
  Florence-2, Argus and Argus-Lite, MiMo-V2.6-Distill-Qwen-9B, YOLO26
  depth, Clef-Flash, and Winnow-12B. Removed `yolo-nas-torch`
- Added 3D detection evaluation with
  `evaluate_detections(method="nuscenes")`, including in the Model
  Evaluation panel
- Added multimodal, tactile, SLAM, and event camera datasets to the Dataset
  Zoo, including `taf-tactile-force`, `dreamtac`, `haptile`, `tum-rgbd`,
  `dsec-sample`, `m3ed-sample`, `grandtour-sample`, and eleven MCAP
  datasets

Upgrade notes
^^^^^^^^^^^^^

- After upgrading, run `FIFTYONE_DATABASE_ADMIN=true fiftyone migrate --all`
  as described in the upgrade guide. This release adds sample attribution
  fields to existing datasets, and datasets that are not migrated cannot be
  read by older SDK versions once they are edited in 2.26.0
- LLM provider connections for the Agent moved out of the Agent's own
  settings into a shared, organization-level service. Connections created
  before 2.26.0 are not carried over automatically. If the Agent reports
  that no model or API key is configured after upgrading, an admin must add
  each connection again, including its API key
- Legacy authentication mode and `FIFTYONE_AUTH_MODE` are removed. On
  first start after the upgrade, CAS imports remaining Auth0 members,
  roles, and groups. Invitations are enabled by default
- The Enterprise web app no longer runs on Next.js. Deployments that
  override the `teams-app` container command must use
  `node /app/packages/app/dist-server/index.cjs`
- FiftyOne registers its mongoengine connection under the `voxel51` alias
  instead of `default`
- FiftyOne supports pymongo 4.9 through 4.19 and motor 3.6 through 3.7,
  so you can install a pymongo release with recent CVE fixes

.. _fiftyone-enterprise-2-25-2:

Voxel51 2.25.2
--------------
*Released November 3, 2026*

- **Security fixes** in the Enterprise images:

  - App and CAS: upgraded Next.js to 15.5.28, sharp to 0.35.5, browserslist
    to 4.29.5, js-yaml to 4.3.2, ip-address to 10.7.5, brace-expansion,
    shell-quote to 1.12.0, undici to 6.29.1, handlebars to 4.7.10, and
    maplibre-gl to 6.x
  - App and CAS: the bundled npm is upgraded to 12.2.1, with patched copies
    of tar, ip-address, brace-expansion, and undici
  - CAS no longer includes the unused `@auth/core`, and the App image no
    longer includes `tinypool`
  - Brotli is upgraded to 1.2.1 in the FiftyOne, API, and agentic labeling
    images, and the agentic labeling image's system `libbrotli1` is patched
  - API: upgraded aiohttp to 3.14.5
  - Internal and GPT images: upgraded langchain to 1.3.18
  - CV and internal images: upgraded transformers to 5.10.2
  - Internal image: the OSMO CLI's bundled cryptography is upgraded to
    50.0.2
  - Telemetry sidecar: upgraded pip to 26.2

- Expanding a multimodal projection group in the App sidebar no longer
  queries every projection in the dataset
- Auto-projected numeric signals keep floating-point values, and values that
  don't match a column's type are stored as null instead of failing the
  write
- Multimodal datasets in Azure storage can be read with service principal
  credentials

.. _fiftyone-enterprise-2-25-1:

Voxel51 2.25.1
--------------
*Released September 28, 2026*

Includes all updates from :ref:`FiftyOne 1.22.1 <release-notes-v1.22.1>`, plus:

- **Azure support for multimodal datasets**: episodes, projections, and
  embeddings stored in Azure Blob Storage now load, query, and embed like
  they do on GCS and S3
- Multimodal embeddings are computed for every time window; windows at the
  end of an episode are no longer dropped
- GPU video decoding no longer falls back to the CPU after a decoder error
  on datasets with several concurrent streams
- MCAP projection setup samples large datasets and reuses stream metadata,
  so discovery is much faster; `infer_manifest_from_mcaps()` infers an
  editable projection manifest from a set of MCAP files without creating a
  dataset
- Compute embeddings over MCAP video streams, not only image streams
- Labelers can use SAM2 video tracking and click-to-segment when their
  license grants built-in plugin execution

.. _release-notes-v1.22.1:

FiftyOne 1.22.1
---------------
*Released September 28, 2026*

App
^^^
- Toggling a per-frame field in the video modal sidebar no longer closes and
  reopens the timeline drawer
  `#8540 <https://github.com/voxel51/fiftyone/pull/8540>`_
- Per-frame Segmentation and Heatmap label fields are now projected for the
  video timeline surfaces
  `#8461 <https://github.com/voxel51/fiftyone/pull/8461>`_
- Deleting several labels in quick succession no longer fails with a version
  mismatch and rolls the deletes back
  `#8489 <https://github.com/voxel51/fiftyone/pull/8489>`_
- Annotation creation modes now exit consistently: right-click commits the
  in-progress label and keeps the tool armed, right-click again with no label
  open to return to Select, and the Back arrow returns to Select directly in
  every mode
  `#8481 <https://github.com/voxel51/fiftyone/pull/8481>`_
- The label schema editor lets you choose a Radio or Dropdown input for a
  label field's classes, so fields with many classes get a searchable list
  `#8464 <https://github.com/voxel51/fiftyone/pull/8464>`_

.. _fiftyone-enterprise-2-25-0:

Voxel51 2.25.0
--------------
*Released September 11, 2026*

Includes all updates from :ref:`FiftyOne 1.22.0 <release-notes-v1.22.0>`, plus:

- **Multimodal embeddings**: compute embeddings over time windows of an
  episode's sensor streams and explore them in a new embeddings plot. Find
  similar moments by text, point, or lasso, and click a point to jump the
  timeline there
- **Annotation Metrics**: a Metrics tab on every annotation workflow shows
  labeling throughput, time per sample and per label, and rejection rate for
  each contributor, with trend charts by metric and period and a breakdown
  by stage. Scope the board to one workflow, one dataset, or all datasets you
  can access. Labelers see metrics for the workflows they are part of
- **Spatiotemporal comments**: anchor Discussion threads to a point or box
  on a sample, video frame, or multimodal episode
- **FiftyOne Agent built in**: the Agent is available directly in the
  Enterprise App, with no plugin to install. Ask it about selected
  samples, an uploaded image, or the current App state, and track
  long-running delegated operations directly from the Agent. Admins can
  generate, review, edit, and run FiftyOne SDK code and build complete
  plugins through conversation, route traffic through enterprise AI
  gateways and custom endpoints, use cloud-managed credentials instead of
  entering API keys in the App, set organization, user, and dataset-level
  instructions, configure a default model with per-user overrides, and
  see LLM usage and cost by user and model. Admins can also create and
  manage custom Agent skills, duplicate and customize built-in skills, and
  review skills the Agent proposes before they are saved
- **Custom workflow stages**: build your own annotation workflow stages in
  Python and use them in the workflow editor alongside the built-in stages
- Agentic Labeling adds Find samples, a text similarity search that suggests
  example and test samples
- Filter multimodal datasets on events, signals, and label tags, and see
  where each matched on the episode timeline
- Export a single episode as MCAP, load LeRobot datasets from cloud storage,
  and set up projections faster with clear status in Settings
- Annotation workflows: added an In progress status for Annotate and Review
  workflow stages
- Fixes: workflow runs no longer get stuck when a stage step fails, task
  counts stay accurate, samples deleted while a workflow is running are
  skipped instead of blocking the task, and the MCP server starts reliably

.. _release-notes-v1.22.0:

FiftyOne 1.22.0
---------------
*Released September 11, 2026*

App
^^^
- **LeRobot episode viewer**: play LeRobot episodes in the multimodal viewer
  with synchronized camera streams and frame-by-frame state and action values
  `#8363 <https://github.com/voxel51/fiftyone/pull/8363>`_
- **Video timeline in Explore mode**: scrub video samples and see their
  frame-level labels on the timeline without entering Annotate. Sample-level
  classifications show in the viewer as they do for images
  `#8342 <https://github.com/voxel51/fiftyone/pull/8342>`_,
  `#8424 <https://github.com/voxel51/fiftyone/pull/8424>`_
- **Audio in the multimodal viewer**: play a recording's audio tracks in
  sync with the timeline, with per-track volume, mute, and a mixer. Long
  recordings play without loading the whole track first, and each audio
  tile keeps its chosen track as you move between samples
  `#8274 <https://github.com/voxel51/fiftyone/pull/8274>`_,
  `#8409 <https://github.com/voxel51/fiftyone/pull/8409>`_
- Polyline tracks on video interpolate between keyframes, like detection
  tracks
  `#8380 <https://github.com/voxel51/fiftyone/pull/8380>`_
- New temporal tags are pinned to the timeline, and the tag dropdown offers
  the dataset's existing tags
  `#8357 <https://github.com/voxel51/fiftyone/pull/8357>`_
- Signal plots stay readable while zooming and panning. The axis fits what
  is visible, and the plot no longer blanks while new data loads
  `#8364 <https://github.com/voxel51/fiftyone/pull/8364>`_
- Multimodal grid tiles have smoother hover playback and a Cover/Contain fit
  option
  `#8346 <https://github.com/voxel51/fiftyone/pull/8346>`_
- Multimodal episodes reopen instantly after a page reload
  `#8306 <https://github.com/voxel51/fiftyone/pull/8306>`_
- Grouped point cloud slices with static transforms render aligned in the
  world frame. Cuboids drawn there save back in each slice's own sensor frame
  `#8316 <https://github.com/voxel51/fiftyone/pull/8316>`_
- Similarity search shows indexes that don't apply to the current view as
  disabled, with an explanation, instead of hiding them
  `#8352 <https://github.com/voxel51/fiftyone/pull/8352>`_
- The timeline uses its full width when no track labels are shown
  `#8360 <https://github.com/voxel51/fiftyone/pull/8360>`_
- Clicking an existing label while a draw tool is active no longer selects
  it, so dense scenes stay drawable. Use the Select tool to select labels
  `#8318 <https://github.com/voxel51/fiftyone/pull/8318>`_
- Fixed frame numbers in Annotate being offset from Explore and ffmpeg on
  some videos
  `#8410 <https://github.com/voxel51/fiftyone/pull/8410>`_
- Fixed Annotate repeatedly re-saving after a label was deleted
  `#8333 <https://github.com/voxel51/fiftyone/pull/8333>`_
- Fixed camera tiles flickering during 3D label playback in the multimodal
  viewer, and made camera and keypoint tooltips easier to hit
  `#8340 <https://github.com/voxel51/fiftyone/pull/8340>`_
- Fixed the modal crashing when the browser's storage is unavailable
  `#8354 <https://github.com/voxel51/fiftyone/pull/8354>`_
- Fixed a blank grid after a custom grid renderer error. Reloading the page
  now recovers
  `#8400 <https://github.com/voxel51/fiftyone/pull/8400>`_

Performance
^^^^^^^^^^^
- Dataset grids appear up to 14x faster on first load
  `#8325 <https://github.com/voxel51/fiftyone/pull/8325>`_
- Multimodal grids scroll faster
  `#8338 <https://github.com/voxel51/fiftyone/pull/8338>`_
- The timeline stays responsive on samples with hundreds of tracks
  `#8289 <https://github.com/voxel51/fiftyone/pull/8289>`_

Core
^^^^
- **LeRobot v3 datasets**: load LeRobot datasets with the new
  `LeRobotDataset` type
  `#8341 <https://github.com/voxel51/fiftyone/pull/8341>`_
- Fixed `map_samples()` occasionally losing results from its final batch
  `#8343 <https://github.com/voxel51/fiftyone/pull/8343>`_
- Fixed saving dates and other untyped values in `dataset.info`
  `#8379 <https://github.com/voxel51/fiftyone/pull/8379>`_
- Fixed CVAT skeleton keypoint import: keypoints are ordered by node and
  hidden points are marked as `nan`
  `#7520 <https://github.com/voxel51/fiftyone/pull/7520>`_

Models
^^^^^^
- Added DINOv3 image embedding models in four sizes to the Model Zoo, and
  `compute_patch_embeddings()` works with Transformers models
  `#8021 <https://github.com/voxel51/fiftyone/pull/8021>`_
- Depth Anything V3 supports more upstream options: reference view
  strategy, pose scale alignment, metric scale on output heatmaps, and GLB
  export controls
  `#7144 <https://github.com/voxel51/fiftyone/pull/7144>`_
- Find zoo models that support text prompts with the new `text-embedding`
  tag
  `#8372 <https://github.com/voxel51/fiftyone/pull/8372>`_
- Fixed RF-DETR inference with `rfdetr>=1.8`
  `#7959 <https://github.com/voxel51/fiftyone/pull/7959>`_

Datasets
^^^^^^^^
- Added `robolab`, NVIDIA's manipulation benchmark with 4,000 multimodal
  takes across 28 tasks, to the Dataset Zoo
  `#8317 <https://github.com/voxel51/fiftyone/pull/8317>`_
- Added `tii-ratm-drone-racing`, indoor quadrotor racing flights with a
  fisheye camera, IMU, and motion capture ground truth, to the Dataset Zoo
  `#8367 <https://github.com/voxel51/fiftyone/pull/8367>`_
- Added `rtk-slam-absolute-accuracy`, handheld SLAM recordings through a park
  and a construction hall with RTK ground truth, to the Dataset Zoo
  `#8368 <https://github.com/voxel51/fiftyone/pull/8368>`_
- Added `egocentric-emg-force`, first-person depth video with wrist EMG
  across eight household tasks, to the Dataset Zoo
  `#8358 <https://github.com/voxel51/fiftyone/pull/8358>`_

Brain
^^^^^
- The pgvector backend supports IVFFlat indexes, tuned automatically to the
  dataset size, and embeddings with more than 2000 dimensions
  `#311 <https://github.com/voxel51/fiftyone-brain/pull/311>`_

.. _fiftyone-enterprise-2-24-1:

Voxel51 2.24.1
--------------
*Released August 21, 2026*

- Fixed a bug that prevented embeddings and similarity search on camera
  streams using ROS image schemas
- Multimodal stream discovery is now cached, so the embeddings form opens
  much faster

.. _fiftyone-enterprise-2-24-0:

Voxel51 2.24.0
--------------
*Released August 19, 2026*

Includes all updates from :ref:`FiftyOne 1.21.0 <release-notes-v1.21.0>`, plus:

- **Data Quality on every dataset shape**: the Data Quality panel now
  supports patches views and grouped datasets — one board scans all image
  slices — and loads dramatically faster on large datasets
- **Automatic multimodal projections**: multimodal datasets no longer
  require a projection manifest — SIGNALS and LABELS projections are
  generated automatically, with organization-level defaults and readable
  field names in the App
- Embedding visualizations for multimodal datasets are discovered directly
  from MCAP inventories
- A new Discussion panel in the episode sidebar lets teams discuss
  multimodal episodes without leaving the viewer
- License seat limits are now displayed and enforced accurately, including
  unlimited license pools and downgrade confirmations
- Labelers now only have access to samples included in a task assigned to
  them, and restricted viewers no longer see the History, Runs, and Manage
  tabs
- Annotation workflow improvements: task membership is frozen when a
  workflow is created for all source types, a streamlined assignee picker,
  guided onboarding and interaction modes in the workflow canvas, and
  clearer error messages when a task action fails
- Fixed an error that could prevent auto labeling runs from starting

.. _release-notes-v1.21.0:

FiftyOne 1.21.0
---------------
*Released August 19, 2026*

App
^^^
- **Multimodal viewer upgrades**: a new right sidebar with Inspect and
  Fields tabs, navigable transform graphs, alternate media field
  rendering, live point-cloud counts, and faster sample navigation
  `#8199 <https://github.com/voxel51/fiftyone/pull/8199>`_,
  `#8227 <https://github.com/voxel51/fiftyone/pull/8227>`_,
  `#8249 <https://github.com/voxel51/fiftyone/pull/8249>`_,
  `#8244 <https://github.com/voxel51/fiftyone/pull/8244>`_,
  `#8266 <https://github.com/voxel51/fiftyone/pull/8266>`_
- Multimodal point clouds now render on machines without WebGPU via a
  WebGL2 fallback
  `#8276 <https://github.com/voxel51/fiftyone/pull/8276>`_
- **Timeline playback**: sequence and absolute time modes, audio playback,
  and a resizable track label column
  `#8110 <https://github.com/voxel51/fiftyone/pull/8110>`_,
  `#8040 <https://github.com/voxel51/fiftyone/pull/8040>`_,
  `#8204 <https://github.com/voxel51/fiftyone/pull/8204>`_
- **3D viewer**: Gaussian splat support, persistent render preferences
  including node visibility, and batched cuboid rendering for large scenes
  `#8062 <https://github.com/voxel51/fiftyone/pull/8062>`_,
  `#8150 <https://github.com/voxel51/fiftyone/pull/8150>`_,
  `#8124 <https://github.com/voxel51/fiftyone/pull/8124>`_
- Patch label overlays in the grid and modal, with per-attribute
  visibility toggles
  `#8114 <https://github.com/voxel51/fiftyone/pull/8114>`_
- Embeddings panel improvements: selection-scoped legend counts, legend
  filtering for patch embeddings, run cards that distinguish sample and
  patch runs, smoother pan/zoom, and color scheme support in the color-by
  dropdown. Requires `fiftyone-brain>=0.24`
  `#8221 <https://github.com/voxel51/fiftyone/pull/8221>`_,
  `#8209 <https://github.com/voxel51/fiftyone/pull/8209>`_,
  `#8218 <https://github.com/voxel51/fiftyone/pull/8218>`_,
  `#8220 <https://github.com/voxel51/fiftyone/pull/8220>`_,
  `#8189 <https://github.com/voxel51/fiftyone/pull/8189>`_,
  `#8222 <https://github.com/voxel51/fiftyone/pull/8222>`_
- Annotation improvements: single-vertex polylines, fully hideable label
  attributes, drag a cuboid's heading arrow to a different face, 2D labels
  render on 3D annotate camera slices, and date pickers use the App
  timezone
  `#8242 <https://github.com/voxel51/fiftyone/pull/8242>`_,
  `#8146 <https://github.com/voxel51/fiftyone/pull/8146>`_,
  `#8151 <https://github.com/voxel51/fiftyone/pull/8151>`_,
  `#8092 <https://github.com/voxel51/fiftyone/pull/8092>`_
- Wide embedded-document fields are now readable in the sidebar
  `#8217 <https://github.com/voxel51/fiftyone/pull/8217>`_
- A friendly error panel now appears when WebGL fails to initialize
  `#7326 <https://github.com/voxel51/fiftyone/pull/7326>`_
- Fixed a phantom last frame in video annotation playback
  `#8202 <https://github.com/voxel51/fiftyone/pull/8202>`_
- Fixed the grid flickering when rearranging panels
  `#8192 <https://github.com/voxel51/fiftyone/pull/8192>`_
- Fixed the patches modal briefly showing a full-App loading screen
  `#8115 <https://github.com/voxel51/fiftyone/pull/8115>`_

Performance
^^^^^^^^^^^
- Faster sidebar filters via parallelized aggregation reads
  `#8121 <https://github.com/voxel51/fiftyone/pull/8121>`_

Core
^^^^
- Operator view targets now handle group slices consistently
  `#8210 <https://github.com/voxel51/fiftyone/pull/8210>`_

Security
^^^^^^^^
- Fixed an XSS vulnerability in the App via field descriptions
  `#8117 <https://github.com/voxel51/fiftyone/pull/8117>`_

Plugins
^^^^^^^
- Added a `reload_plugins` operator to refresh installed plugins without
  restarting the App
  `#8118 <https://github.com/voxel51/fiftyone/pull/8118>`_

Brain
^^^^^
- Incremental embedding updates now work across environments with
  different Python versions, and failures surface actionable errors
  `#304 <https://github.com/voxel51/fiftyone-brain/pull/304>`_,
  `#301 <https://github.com/voxel51/fiftyone-brain/pull/301>`_

.. _fiftyone-enterprise-2-23-1:

Voxel51 2.23.1
--------------
*Released August 5, 2026*

Includes all updates from :ref:`FiftyOne 1.20.1 <release-notes-v1.20.1>`, plus:

- Fixed a bug that prevented users with the Labeler role from submitting
  annotation tasks
- Fixed an error when deleting brain runs from the Embeddings panel

.. _release-notes-v1.20.1:

FiftyOne 1.20.1
---------------
*Released August 5, 2026*

App
^^^
- Fixed a crash that occurred when opening the Embeddings panel
  `#8181 <https://github.com/voxel51/fiftyone/pull/8181>`_

.. _fiftyone-enterprise-2-23-0:

Voxel51 2.23.0
--------------
*Released July 31, 2026*

Includes all updates from :ref:`FiftyOne 1.20.0 <release-notes-v1.20.0>`, plus:

- **Agentic Labeling**: a new panel for labeling image datasets with
  vision-language models — teach an agent with a prompt and a few labeled
  examples, preview its predictions live, and save agents as reusable
  snapshots. Supports classification and detection labels, region/patch
  labeling, and grouped datasets
- **AI-powered video annotation**: click to segment objects with SAM2 and
  track them automatically through the clip — start from a point, box, or
  existing mask on any frame and track in both directions
- **3D Embeddings**: Visualize and explore embeddings in a 3D plot,
  and update an existing embedding visualization without a full recompute
- Annotation AI features ship as a single `annotation-ai` service — one
  image to deploy — and the Services page and annotation AI panel are
  always visible
- Check service health at a glance from the new status popover, and review
  your runs and jump to service logs from the new Personal > Runs settings
  page
- Service orchestrators: start GPU-backed services for powerful
  new features like agentic labeling and video tracking. Learn more
  about setting up services
  `here <https://github.com/voxel51/fiftyone-teams-app-deploy/blob/main/docs/configuring-service-orchestrator.md>`_
- Delegated operation run logs persist reliably — including very large
  logs — progress logs capture more output, and run metrics report GPU
  usage correctly, including for delegated executor services
- Fixes: the datasets listing page shows the multimodal dataset type,
  multimodal writes honor your Voxel51 cloud credentials,
  workflow canvas connections render after page reloads, the schedule
  dropdown no longer lists named delegation targets, and datasets no
  longer incorrectly appear locked
- Upgraded `protobufjs`, `torch`, `torchvision`, and `transformers`
  dependencies to mitigate CVEs and fix `timm` model support

.. _release-notes-v1.20.0:

FiftyOne 1.20.0
---------------
*Released July 31, 2026*

App
^^^
- **Rebuilt Embeddings panel**: smooth and interactive into the millions of
  points, with a runs list, categorical and continuous color-by legends,
  two-way lasso selection synced with the sample grid, and media previews
  on hover. Works with existing visualization results — no recompute
  required — and requires `fiftyone-brain>=0.23`
  `#8042 <https://github.com/voxel51/fiftyone/pull/8042>`_,
  `#8073 <https://github.com/voxel51/fiftyone/pull/8073>`_,
  `#8076 <https://github.com/voxel51/fiftyone/pull/8076>`_
- Updated the annotation sidebar UX, including a save indicator that shows
  pending and saved edits
  `#7970 <https://github.com/voxel51/fiftyone/pull/7970>`_
- Added dismissible callouts in the annotation surface highlighting more
  capable annotation models
  `#8087 <https://github.com/voxel51/fiftyone/pull/8087>`_
- Improved track deletion behavior in the video annotation timeline
  `#8047 <https://github.com/voxel51/fiftyone/pull/8047>`_
- Shift-drag now pans the canvas while in overlay-creation modes
  `#8050 <https://github.com/voxel51/fiftyone/pull/8050>`_
- Fixed polyline and keypoint point editing in video annotation
  `#8048 <https://github.com/voxel51/fiftyone/pull/8048>`_
- Fixed video annotation tracks being incorrectly merged
  `#8046 <https://github.com/voxel51/fiftyone/pull/8046>`_
- Fixed segmentation mask edits not persisting while annotating with
  autosave enabled
  `#8028 <https://github.com/voxel51/fiftyone/pull/8028>`_
- Fixed "session already started" errors when adding segmentation points
  in quick succession
  `#8101 <https://github.com/voxel51/fiftyone/pull/8101>`_
- Fixed opening a dropdown locking page scroll and flashing the grid
  `#8125 <https://github.com/voxel51/fiftyone/pull/8125>`_
- Polyline labels are now anchored at the centroid of their points
  `#7719 <https://github.com/voxel51/fiftyone/pull/7719>`_
- Temporal tags are now available in every App configuration
  `#8072 <https://github.com/voxel51/fiftyone/pull/8072>`_
- Fixed similarity search on grouped datasets
  `#8049 <https://github.com/voxel51/fiftyone/pull/8049>`_
- Fixed sidebar search inputs losing in-progress text
  `#8029 <https://github.com/voxel51/fiftyone/pull/8029>`_

Performance
^^^^^^^^^^^
- Smoother rendering of mask-heavy samples
  `#7859 <https://github.com/voxel51/fiftyone/pull/7859>`_,
  `#7861 <https://github.com/voxel51/fiftyone/pull/7861>`_
- Smoother video annotation playback, with no mask flicker
  `#8131 <https://github.com/voxel51/fiftyone/pull/8131>`_
- Fixed App memory leaks in the annotation renderer, undo history, and
  sidebar, reducing memory growth during long annotation sessions
  `#8015 <https://github.com/voxel51/fiftyone/pull/8015>`_
- Faster dataset loads
  `#7841 <https://github.com/voxel51/fiftyone/pull/7841>`_

Core
^^^^
- Added Python 3.13 support
  `#7728 <https://github.com/voxel51/fiftyone/pull/7728>`_
- Upgraded `starlette` to `>=1.3.1` to mitigate CVEs
  `#7925 <https://github.com/voxel51/fiftyone/pull/7925>`_

Models
^^^^^^
- Added OneFormer models to the model zoo via the Hugging Face integration
  `#7955 <https://github.com/voxel51/fiftyone/pull/7955>`_
- Added PP-OCRv6 (PaddleOCR) text detection and OCR models to the model zoo
  `#8010 <https://github.com/voxel51/fiftyone/pull/8010>`_
- SAM3 video now accepts a single concept prompt combining text and
  exemplar prompts
  `#7987 <https://github.com/voxel51/fiftyone/pull/7987>`_
- Fixes and updates for FC-CLIP zero-shot segmentation models
  `#7981 <https://github.com/voxel51/fiftyone/pull/7981>`_

Brain
^^^^^
- Add new samples to an existing embeddings visualization without
  recomputing it from scratch
  `#289 <https://github.com/voxel51/fiftyone-brain/pull/289>`_
- Visualization results load dramatically faster for large runs
  `#295 <https://github.com/voxel51/fiftyone-brain/pull/295>`_
- Visualization results saved with `fiftyone-brain` 0.23 cannot be loaded
  by earlier versions. If you connect to your deployment with the SDK, be
  sure to upgrade your local `fiftyone-brain` as well
- Upgraded the Databricks vector search integration
  `#294 <https://github.com/voxel51/fiftyone-brain/pull/294>`_

Documentation
^^^^^^^^^^^^^
- Docs pages now display Open Source / Enterprise availability badges, with
  reorganized guide pages for easier navigation
  `#8108 <https://github.com/voxel51/fiftyone/pull/8108>`_

.. _fiftyone-enterprise-2-22-1:

Voxel51 2.22.1
--------------
*Released July 22, 2026*

App

- Fixed a bug that caused the App to crash for users with the Guest role

.. _release-notes-enterprise-v2.22.0:

.. _fiftyone-enterprise-2-22-0:

Voxel51 2.22.0
--------------
*Released July 14, 2026*

Includes all updates from :ref:`FiftyOne 1.19.0 <release-notes-v1.19.0>`, plus:

- Auto Labeling, Model Evaluation, and Data Quality panels now work on
  grouped datasets, automatically scoping to the active group slice
- Multimodal datasets are backed by parquet-based projection tables, enabling
  fast DuckDB-powered filtering and aggregation queries over large-scale
  sensor and signal data
- Enterprise multimodal timelines show read-only Event tracks alongside MCAP
  annotation label tracks, with track search and persistent layout controls
- Fixed the multimodal grid returning zero samples when a sidebar filter was
  applied, a crash that could blank out sidebar counts, and a stale-metadata
  error after projection tables were recompacted
- Improved multimodal grid stability and query performance under load by
  re-enabling background compaction of projection tables and right-sizing
  the query engine's memory and thread usage to the container
- SDK reference docs now include the `temporal_tags` and
  `match_temporal_tags` methods

.. _release-notes-v1.19.0:

FiftyOne 1.19.0
---------------
*Released July 14, 2026*

App
^^^
- **Multimodal MCAP viewer**: major upgrade to a richer, tiled analysis
  workspace, with GPU-accelerated point-cloud rendering, ROS and JSON-schema
  MCAP topic support, H.264 video decoding, LiDAR point-cloud projection onto
  camera images, accurate camera geometry across projections, and
  generalized support for any MCAP recording
  `#7759 <https://github.com/voxel51/fiftyone/pull/7759>`_,
  `#7765 <https://github.com/voxel51/fiftyone/pull/7765>`_,
  `#7800 <https://github.com/voxel51/fiftyone/pull/7800>`_,
  `#7950 <https://github.com/voxel51/fiftyone/pull/7950>`_,
  `#7961 <https://github.com/voxel51/fiftyone/pull/7961>`_,
  `#7962 <https://github.com/voxel51/fiftyone/pull/7962>`_,
  `#7963 <https://github.com/voxel51/fiftyone/pull/7963>`_,
  `#7988 <https://github.com/voxel51/fiftyone/pull/7988>`_,
  `#7989 <https://github.com/voxel51/fiftyone/pull/7989>`_,
  `#7990 <https://github.com/voxel51/fiftyone/pull/7990>`_,
  `#7999 <https://github.com/voxel51/fiftyone/pull/7999>`_
- **MCAP viewer performance and stability**: faster startup, lower
  CPU/GPU retention across sample navigation, additional topic inspection
  with Plot panel integration, and fixes for crashes and hangs during
  remote reads, navigation, and playback prefetching
  `#7964 <https://github.com/voxel51/fiftyone/pull/7964>`_,
  `#8000 <https://github.com/voxel51/fiftyone/pull/8000>`_,
  `#8005 <https://github.com/voxel51/fiftyone/pull/8005>`_,
  `#8016 <https://github.com/voxel51/fiftyone/pull/8016>`_,
  `#8018 <https://github.com/voxel51/fiftyone/pull/8018>`_,
  `#8020 <https://github.com/voxel51/fiftyone/pull/8020>`_
- **Native video decoding**: video annotation now decodes frames directly in
  the browser via WebCodecs, streaming byte ranges on demand instead of
  requiring `to_frames` preprocessing; fixed a related crash that could
  occur during long-clip playback
  `#7976 <https://github.com/voxel51/fiftyone/pull/7976>`_,
  `#7995 <https://github.com/voxel51/fiftyone/pull/7995>`_,
  `#8003 <https://github.com/voxel51/fiftyone/pull/8003>`_
- Video annotation now works on grouped datasets that contain video slices
  `#8004 <https://github.com/voxel51/fiftyone/pull/8004>`_
- Pinned tracks in the video annotation timeline now persist per sample
  across modal reopens, navigation, and page reloads
  `#7969 <https://github.com/voxel51/fiftyone/pull/7969>`_
- Fixed the New Temporal Detection button to create the detection on the
  active field rather than always the first `TemporalDetections` field in
  the schema
  `#7971 <https://github.com/voxel51/fiftyone/pull/7971>`_
- Timeline ruler tick spacing now scales with clip duration, fixing
  unreadably dense ticks on longer recordings
  `#7965 <https://github.com/voxel51/fiftyone/pull/7965>`_
- **Temporal tags**: added support for custom, user-configurable colors
  (consistent with label tags) and grid filtering/search by tag; fixed a
  regression that broke reading existing tags
  `#7998 <https://github.com/voxel51/fiftyone/pull/7998>`_,
  `#7957 <https://github.com/voxel51/fiftyone/pull/7957>`_,
  `#7956 <https://github.com/voxel51/fiftyone/pull/7956>`_
- Added a scrubbable speed control to the timeline playback controls
  `#7953 <https://github.com/voxel51/fiftyone/pull/7953>`_
- Built-in panels and operators can now automatically apply the active
  group slice when working with grouped datasets
  `#7958 <https://github.com/voxel51/fiftyone/pull/7958>`_
- Fixed an event-propagation bug where clicking the quick-edit button on a
  sidebar label could unexpectedly expand or collapse its container
  `#7942 <https://github.com/voxel51/fiftyone/pull/7942>`_
- Fixed a crash when an operator that touches saved views (e.g. `set_view`)
  is evaluated outside the samples page
  `#7860 <https://github.com/voxel51/fiftyone/pull/7860>`_

Performance
^^^^^^^^^^^
- Reduced excessive re-rendering of the annotation sidebar when hovering
  labels, by scoping hover state to individual label entries
  `#7837 <https://github.com/voxel51/fiftyone/pull/7837>`_
- Parallelized plugin loading for a faster App startup
  `#7913 <https://github.com/voxel51/fiftyone/pull/7913>`_

Core
^^^^
- The SDK now infers the multimodal media type for `.mcap`, `.bag`, and
  `.rrd` sample filepaths
  `#7978 <https://github.com/voxel51/fiftyone/pull/7978>`_
- Cloning a dataset now also copies panel run history (execution-store
  records), alongside saved views, workspaces, and brain/eval runs
  `#7856 <https://github.com/voxel51/fiftyone/pull/7856>`_
- Fixed a `ZeroDivisionError` crash when evaluating instance-segmentation
  masks (`use_masks=True`) against a detection with a zero-area bounding box
  `#7906 <https://github.com/voxel51/fiftyone/pull/7906>`_
- Fixed a crash on startup when FiftyOne's anonymous usage-analytics UID
  file couldn't be written (e.g. in arbitrary-UID containers), falling back
  to a non-persisted UUID instead
  `#7908 <https://github.com/voxel51/fiftyone/pull/7908>`_
- Fixed CVAT annotation imports incorrectly including frames that had
  already been deleted in CVAT
  `#7949 <https://github.com/voxel51/fiftyone/pull/7949>`_
- Fixed brush-mask imports from Label Studio to work with
  `label-studio-sdk` 1.0+, replacing the archived `label_studio_converter`
  package
  `#7934 <https://github.com/voxel51/fiftyone/pull/7934>`_

Security
^^^^^^^^
- Upgraded `strawberry-graphql` to `>=0.315.7` to mitigate known CVEs
  `#7960 <https://github.com/voxel51/fiftyone/pull/7960>`_

Models
^^^^^^
- Added the SAM3 video model to the zoo, with support for both concept and
  visual prompting
  `#7712 <https://github.com/voxel51/fiftyone/pull/7712>`_
- SAM3's concept mode now supports text prompts as bounding box labels
  `#7897 <https://github.com/voxel51/fiftyone/pull/7897>`_
- Added a TwelveLabs integration (Marengo embeddings and Pegasus
  captioning) for video dataset curation, including text-to-video
  similarity search
  `#7877 <https://github.com/voxel51/fiftyone/pull/7877>`_
- Added Grounding DINO, RT-DETRv2 (large), and Mask2Former to the model zoo
  `#7901 <https://github.com/voxel51/fiftyone/pull/7901>`_,
  `#7883 <https://github.com/voxel51/fiftyone/pull/7883>`_,
  `#7920 <https://github.com/voxel51/fiftyone/pull/7920>`_
- Fixed the YOLO-E and YOLO-World zero-shot zoo models, which were missing
  a required `open-clip` dependency
  `#7872 <https://github.com/voxel51/fiftyone/pull/7872>`_

Documentation
^^^^^^^^^^^^^
- Added documentation for the SAM3 image and video models
  `#7801 <https://github.com/voxel51/fiftyone/pull/7801>`_
- Fixed heading levels and formatting inconsistencies on the Enterprise
  Installation docs page
  `#7974 <https://github.com/voxel51/fiftyone/pull/7974>`_


.. _fiftyone-enterprise-2-21-0:

Voxel51 2.21.0
--------------
*Released July 1, 2026*

Includes all updates from :ref:`FiftyOne 1.18.0 <release-notes-v1.18.0>`, plus:

- **Annotation workflows**: streamlined assignment and review flows. See the
  new :doc:`annotation workflows and ontologies tutorial </tutorials/fiftyone_annotation_workflows>`
- Temporal tags support for time-based labeling

.. _release-notes-v1.18.0:

FiftyOne 1.18.0
---------------
*Released July 1, 2026*

App
^^^
- **Video Annotation (GA)**: manually annotate and review object tracks across
  video frames, with a keyframe data model and live preview
  `#7655 <https://github.com/voxel51/fiftyone/pull/7655>`_,
  `#7879 <https://github.com/voxel51/fiftyone/pull/7879>`_,
  `#7880 <https://github.com/voxel51/fiftyone/pull/7880>`_,
  `#7885 <https://github.com/voxel51/fiftyone/pull/7885>`_
- **Playback**: rebuilt playback engine and timeline with smoother scrubbing
  `#7530 <https://github.com/voxel51/fiftyone/pull/7530>`_,
  `#7531 <https://github.com/voxel51/fiftyone/pull/7531>`_,
  `#7646 <https://github.com/voxel51/fiftyone/pull/7646>`_
- **Temporal tags**: tag samples/frames across time ranges
  `#7644 <https://github.com/voxel51/fiftyone/pull/7644>`_,
  `#7649 <https://github.com/voxel51/fiftyone/pull/7649>`_,
  `#7656 <https://github.com/voxel51/fiftyone/pull/7656>`_
- **3D annotation** improvements: cuboid editing previews, face resizing, and
  stable camera focus, plus fixes for Windows ctrl-Z, stale selection when
  entering annotate mode, 3D label bleed into grouped 2D views, and erroneous
  value overwrites
  `#7886 <https://github.com/voxel51/fiftyone/pull/7886>`_,
  `#7849 <https://github.com/voxel51/fiftyone/pull/7849>`_,
  `#7887 <https://github.com/voxel51/fiftyone/pull/7887>`_,
  `#7888 <https://github.com/voxel51/fiftyone/pull/7888>`_,
  `#7889 <https://github.com/voxel51/fiftyone/pull/7889>`_,
  `#7890 <https://github.com/voxel51/fiftyone/pull/7890>`_
- Fixes: Unselect Visible no longer corrupts selected labels
  `#7825 <https://github.com/voxel51/fiftyone/pull/7825>`_, grid sidebar
  max-width `#7835 <https://github.com/voxel51/fiftyone/pull/7835>`_,
  file-explorer initial path display
  `#7632 <https://github.com/voxel51/fiftyone/pull/7632>`_,
  select labels before editing
  `#7726 <https://github.com/voxel51/fiftyone/pull/7726>`_, erase no longer
  creates new detections
  `#7733 <https://github.com/voxel51/fiftyone/pull/7733>`_, duplicate
  conditional attributes
  `#7833 <https://github.com/voxel51/fiftyone/pull/7833>`_, number-dropdown
  attribute `#7893 <https://github.com/voxel51/fiftyone/pull/7893>`_, default
  attribute spec now respected
  `#7896 <https://github.com/voxel51/fiftyone/pull/7896>`_, deleting a
  ``Detection`` with an ``fo.Instance()``
  `#7796 <https://github.com/voxel51/fiftyone/pull/7796>`_

Performance
^^^^^^^^^^^
- Faster App startup and a lighter initial load: the embeddings, histogram, and
  map panels now load on demand
  `#7771 <https://github.com/voxel51/fiftyone/pull/7771>`_,
  `#7772 <https://github.com/voxel51/fiftyone/pull/7772>`_,
  `#7773 <https://github.com/voxel51/fiftyone/pull/7773>`_,
  `#7774 <https://github.com/voxel51/fiftyone/pull/7774>`_,
  `#7788 <https://github.com/voxel51/fiftyone/pull/7788>`_
- Smoother panel opening, with clearer loading states while panels initialize
  `#7754 <https://github.com/voxel51/fiftyone/pull/7754>`_,
  `#7789 <https://github.com/voxel51/fiftyone/pull/7789>`_,
  `#7792 <https://github.com/voxel51/fiftyone/pull/7792>`_
- More responsive sidebar filtering and faster code-block rendering
  `#7823 <https://github.com/voxel51/fiftyone/pull/7823>`_,
  `#7787 <https://github.com/voxel51/fiftyone/pull/7787>`_

Core
^^^^
- Persist dataset media type
  `#7737 <https://github.com/voxel51/fiftyone/pull/7737>`_; faster imports by
  loading protobuf only when needed
  `#7763 <https://github.com/voxel51/fiftyone/pull/7763>`_
- Fixes: race conditions
  `#7762 <https://github.com/voxel51/fiftyone/pull/7762>`_

Models / Zoo
^^^^^^^^^^^^
- Qwen3-VL ``embed_frames`` for in-memory video frame clips
  `#7843 <https://github.com/voxel51/fiftyone/pull/7843>`_
- Transformers 5.x compatibility for the SigLIP and MedSigLIP models
  `#7840 <https://github.com/voxel51/fiftyone/pull/7840>`_,
  `#7820 <https://github.com/voxel51/fiftyone/pull/7820>`_
- New ``quickstart-trajectories`` zoo dataset
  `#7922 <https://github.com/voxel51/fiftyone/pull/7922>`_
- Fix cross-origin CORS failure in browser-inference image fetch
  `#7921 <https://github.com/voxel51/fiftyone/pull/7921>`_

Annotation schema
^^^^^^^^^^^^^^^^^^
- Define and manage attribute schemas, class taxonomies, and smart annotation
  forms directly in the App
  `#7729 <https://github.com/voxel51/fiftyone/pull/7729>`_,
  `#7739 <https://github.com/voxel51/fiftyone/pull/7739>`_,
  `#7755 <https://github.com/voxel51/fiftyone/pull/7755>`_

Documentation
^^^^^^^^^^^^^
- New :doc:`annotation workflows and ontologies tutorial </tutorials/fiftyone_annotation_workflows>`
  `#7931 <https://github.com/voxel51/fiftyone/pull/7931>`_; video annotation
  guide `#7907 <https://github.com/voxel51/fiftyone/pull/7907>`_; custom
  gateway provider config
  `#7741 <https://github.com/voxel51/fiftyone/pull/7741>`_; Kapa widget
  customization `#7753 <https://github.com/voxel51/fiftyone/pull/7753>`_;
  CLI/skills docs `#7558 <https://github.com/voxel51/fiftyone/pull/7558>`_

.. _fiftyone-enterprise-2-20-0:

Voxel51 2.20.0
--------------
*Released June 8, 2026*

Includes all updates from :ref:`FiftyOne 1.17.0 <release-notes-v1.17.0>`. No
additional Enterprise-specific changes in this release.


.. _release-notes-v1.17.0:

FiftyOne 1.17.0
---------------
*Released June 8, 2026*

App

- Fixed a bug where the global "Pixelating…" loading screen could re-appear
  when opening the modal or navigating between samples in explore mode
  `#7526 <https://github.com/voxel51/fiftyone/pull/7526>`_
- Fixed the same loading-screen flicker for grouped datasets when opening
  the modal, switching slices, or navigating between groups in the modal
  `#7551 <https://github.com/voxel51/fiftyone/pull/7551>`_
- Fixed a bug where the 3D viewer could fail to render when a grouped
  dataset's active slice had no sample (sparse / pcd-only groups)
  `#7288 <https://github.com/voxel51/fiftyone/pull/7288>`_
- Fixed value tearing in the dynamic-groups pagination bar during slice
  transitions
  `#7599 <https://github.com/voxel51/fiftyone/pull/7599>`_
- Improved performance of image and mask decoding
  `#7711 <https://github.com/voxel51/fiftyone/pull/7711>`_

In-App Annotation

- Allowed persisting labels that have no `label` attribute set
  `#7639 <https://github.com/voxel51/fiftyone/pull/7639>`_
- Fixed a crash when changing the field of a polylines label
  `#7638 <https://github.com/voxel51/fiftyone/pull/7638>`_
- Fixed a bug where click-to-segment stopped working after navigating between
  samples in the modal
  `#7637 <https://github.com/voxel51/fiftyone/pull/7637>`_
- Improved annotation performance by coalescing hover handling via
  ``requestAnimationFrame`` and fixing duplicate polyline handler creation
  `#7597 <https://github.com/voxel51/fiftyone/pull/7597>`_

Security

- Updated ``Pillow`` to ``>=12.2`` to resolve CVE-2026-40192
  `#7694 <https://github.com/voxel51/fiftyone/pull/7694>`_
- Updated ``strawberry-graphql`` to ``>=0.312.3`` to resolve CVE-2026-35523
  `#7694 <https://github.com/voxel51/fiftyone/pull/7694>`_
- Updated App dependencies to resolve vulnerabilities: ``minimatch`` (9.0.7,
  CVE-2026-27904), ``protobufjs`` (>=7.6, CVE-2026-41242), and
  ``brace-expansion`` (>=5.0.6, CVE-2026-33750)
  `#7694 <https://github.com/voxel51/fiftyone/pull/7694>`_
- Made the App server's CORS policy configurable via ``allowed_origins`` and
  changed the default to same-origin
  `GHSA-q78p-hj9h-5466 <https://github.com/advisories/GHSA-q78p-hj9h-5466>`_

General

- Removed support for Python 3.9; FiftyOne now requires Python 3.10 or later
  `#7585 <https://github.com/voxel51/fiftyone/pull/7585>`_


.. _release-notes-enterprise-v2.19.0:

.. _fiftyone-enterprise-2-19-0:

Voxel51 2.19.0
--------------
*Released May 28, 2026*

Includes all updates from :ref:`FiftyOne 1.16.0 <release-notes-v1.16.0>`, plus:

FiftyOne Agent

- Added the :ref:`FiftyOne Agent <enterprise-agent>`: an AI-powered assistant
  built into the Voxel51 App that lets you work with your datasets
  using natural language, including data import, model inference, duplicate
  detection, model evaluation, and annotation, all from a conversational
  interface
  `#7569 <https://github.com/voxel51/fiftyone/pull/7569>`_
- The Agent supports 100+ LLM providers, including Anthropic, OpenAI, and
  Google. Configure providers and API keys directly from the Agent settings
  panel
- Ships with a set of built-in :ref:`skills <enterprise-agent-skills>`
  covering the most common computer vision workflows, including data import,
  enrichment, quality checks, model evaluation, and annotation. You can also
  build your own custom skills with the
  :ref:`plugin skills framework <plugins-design-skills>`

App

- Added new Observability page allowing admin users to monitor current and
  historical metrics and logs for deployed services
- Upgraded the :ref:`Run page <enterprise-run-page>` of delegated operations
  with a full :ref:`metrics dashboard <enterprise-run-page-metrics>` that
  surfaces live system, database, and delegated-operation telemetry. The
  dashboard is admin-only by default, with dataset-permission-based access
  controls available for non-admin users
- Live :ref:`log streaming <enterprise-run-page-logs>` during delegated
  operation execution is now powered by a sidecar that captures `stdout` and
  `stderr` and surfaces in-progress logs, progress bars, and package versions
  directly in the UI
- Added a new Database panel on the live runs metrics page which is available
  to admin users
- Fixed a bug where the app loading bar could remain visible indefinitely
- Fixed a bug where the Cloud credentials "Groups" tab could show global
  credentials when no groups existed
- Fixed a bug where cloud credentials were unnecessarily queried when no group
  was selected

Core

- Added support for
  :ref:`per-deployment AI model weights <enterprise-ai-model-weights>`,
  allowing administrators to configure where models in the model zoo source
  their weights from, including private buckets and air-gapped mirrors
- Fixed a bug in scheduled tasks where self-rescheduling on each tick could
  cause tasks to drift; tasks are now a self-contained loop

Auth and Users

- Fixed a CAS lockout in legacy mode caused by unrestricted onboarding flows
- Labeler and service accounts now appear in the CAS audit table
- Improved redirect preservation across client-side session and auth errors

Security

- Resolved CVE-2026-24049, CVE-2026-23949, and CVE-2026-6357 in the
  delegated-operation sidecar
- Updated a number of dependencies in order to resolve security
  vulnerabilities: `pyjwt`, `ujson`, and `langchain-core`

Build

- Bumped the minimum supported Redis version


.. _release-notes-v1.16.0:

FiftyOne 1.16.0
---------------
*Released May 28, 2026*

In-App Annotation

- Added :ref:`Annotation Ontologies <annotation-ontologies>`: a new framework
  for declaring an append-only, versioned schema for your labels and their
  attributes. Ontologies support
  :ref:`conditional attributes <annotation-conditional-attributes>` whose
  visibility is driven by composable `When` expressions (`WhenEquals`,
  `WhenIn`, and arbitrary `WhenAnd`/`WhenOr` trees), and they can be applied to
  any field via the :ref:`Schema Manager <schema-manager>`.
- Added support for editing instance segmentation masks in in-app annotation
- Added click-to-segment functionality in the in-app annotation experience,
  allowing annotators to iteratively define masks using SAM2
- Added support for editing 2D polylines in in-app annotation
- Improved overall annotation canvas stability

Plugins and Operators

- Added :ref:`plugin skills <plugins-design-skills>`: plugins can now bundle
  agent-discoverable skills that are surfaced via the
  :ref:`FiftyOne Agent <enterprise-agent>` and a new top-level
  `fiftyone skills` CLI command. Skills are first-class in the plugin
  framework and resolved by name rather than path
  `#7568 <https://github.com/voxel51/fiftyone/pull/7568>`_
- Added several new built-in operators, including operators to get and
  set view filters, list and open panels, get and set panel state and data,
  list brain runs, list evaluations, list model-evaluation scenarios, get
  field schemas, and update the color scheme
- Plugins can now register custom components into arbitrary panel areas,
  including a new resizable right sidebar in the grid view and a header
  placement that lets plugins render content directly into the App header
- Added a `risk_level` configuration option to operators, providing
  additional guardrails for high-impact actions
- Added support for
  :ref:`request_params_overrides <pipeline-request-params-overrides>` on
  pipeline operators
  `#7277 <https://github.com/voxel51/fiftyone/pull/7277>`_

App

- Increased the default width of the panel area
- Centered the BarChart within histogram containers
- Stabilized navigation of dynamic group carousels
  `#7516 <https://github.com/voxel51/fiftyone/pull/7516>`_
- Improved synchronization of Explore and Annotate viewports, reducing
  rendering flicker and stale state when toggling between the two

Models

- Added SAM3 to the model zoo
  `#7303 <https://github.com/voxel51/fiftyone/pull/7303>`_
- Fixed device allocation for the Qwen3-VL model so that it correctly uses
  the user-selected device

Core

- Improved HTTP error responses: malformed JSON now returns 400 instead of
  500, missing filepaths now return 400, and 404 coverage was broadened for
  the `/media` endpoint
- Fixed a bug where serialized segmentation masks could be persisted in an
  incompatible binary format

Build

- Removed the upper bound on supported Python versions. The Windows installer
  now emits a warning when an unsupported Python version is detected rather
  than failing the install

Documentation

- Updated the :ref:`in-App annotation <in-app-annotation>` documentation to
  cover the new ontology, segmentation, polyline, and AI-assisted workflows
- Added :ref:`logs <enterprise-run-page-logs>` and
  :ref:`metrics <enterprise-run-page-metrics>` sections to the delegated
  operation Run page docs
  `#7611 <https://github.com/voxel51/fiftyone/pull/7611>`_
- Added documentation for the
  :ref:`AI model weights <enterprise-ai-model-weights>` endpoint
  `#7556 <https://github.com/voxel51/fiftyone/pull/7556>`_
- Documented the new :ref:`plugin skills <plugins-design-skills>` framework
  and updated the plugin development guide accordingly
- Added a new :ref:`Agent Ecosystem <agents-ecosystem>` section to the docs
  covering the FiftyOne MCP server, the Skills Ecosystem, and guides for
  developing custom skills
  `#7509 <https://github.com/voxel51/fiftyone/pull/7509>`_


.. _fiftyone-enterprise-2-18-1:

Voxel51 2.18.1
--------------
*Released May 7, 2026*

App

- Fixed a bug that caused global cloud credentials to incorrectly appear under
  the "Groups" tab on the Cloud credentials settings page when no groups
  existed in the system

Security

- Updated a number of dependencies in the Voxel51 App in order to
  resolve security vulnerabilities: `picomatch`, `protobufjs`,
  `@xmldom/xmldom`, and `langchain-core`
- Updated a number of dependencies in the Voxel51 API in order to
  resolve security vulnerabilities: `ujson` and `pyjwt`

.. _release-notes-enterprise-v2.18.0:

.. _fiftyone-enterprise-2-18-0:

Voxel51 2.18.0
--------------
*Released May 1, 2026*

Includes all updates from :ref:`FiftyOne 1.15.0 <release-notes-v1.15.0>`, plus:

Core

- Added support for :ref:`Service Accounts <enterprise-service-accounts>`,
  allowing teams to create non-human accounts designed for programmatic,
  automated, or machine-to-machine access to Voxel51
- Removed immediate execution option from builtin operators that should always
  be :ref:`delegated <enterprise-delegated-operations>` due to their compute
  needs
- Fixed a bug where nonstandard file prefixes could cause a deployment to hang
  indefinitely and crash silently
- Fixed a misleading error on the login page

App

- Added an Orchestrators tab to the Settings page that lists all configured
  :ref:`Orchestrators <enterprise-delegated-orchestrator>` and provides links
  for admins to deploy new orchestrators
- Added a "Your recent runs" component to the dataset listing page that
  provides quick access to your most recent
  :ref:`delegated operations <enterprise-delegated-operations>`
- Upgraded to the Logs tab of a delegated operation's
  :ref:`Run page <enterprise-run-page>` to support live streaming during
  execution
- Added more metrics to delegated operation logs to assist with debugging
  resource usage

.. _release-notes-v1.15.0:

FiftyOne 1.15.0
---------------
*Released May 1, 2026*

App

- Added a :ref:`Similarity Search Panel <app-similarity-search-panel>` that
  provides a full-featured experience for performing visual/text similarity
  searches in the App, including a list of historical searches, the ability to
  alt-click in the grid to add negative examples to a search, and much more
- You can now create :ref:`3D datasets <3d-datasets>` composed of samples
  whose filepaths point directly to 3D media assets such as meshes and point
  clouds. Just declare the sample's media type as `media_type="3d"`
- The App and SDK can now automatically resolve unambiguous `source -> world`
  static transforms through intermediate frames

Plugins

- Optimized the
  :class:`FileExplorerView <fiftyone.operators.types.FileExplorerView>`
  component to provide faster load times when working with folders that contain
  many files/subfolders
- Plugins can now register
  :ref:`custom media renderers <custom-sample-renderers>` to support
  visualizing non-native media types in the App grid/modal
  `#7164 <https://github.com/voxel51/fiftyone/pull/7164>`_

.. _fiftyone-enterprise-2-17-2:

Voxel51 2.17.2
--------------
*Released April 22, 2026*

App

- Fixed a bug where signed URLs for point cloud assets in FO3D scenes could be
  stripped before rendering, causing some cloud-backed 3D scenes to fail to
  load.

Cloud Media

- Fixed a bug where HTTP-backed media could hang or fail to load when the
  media cache performed unauthenticated server-side access checks.

Auth and Users

- Improved unauthenticated redirect handling on the sign-in page.

.. _release-notes-v1.14.2:

FiftyOne 1.14.2
---------------
*Released April 22, 2026*

This release does not include any open-source updates.

.. _fiftyone-enterprise-2-17-1:

Voxel51 2.17.1
--------------
*Released April 6, 2026*

Includes all updates from :ref:`FiftyOne 1.14.1 <release-notes-v1.14.1>`, plus:

- Added full support for the :ref:`Labeler <enterprise-labeler>` role in the
  :ref:`Enterprise Management SDK <enterprise-management-sdk>`.

.. _release-notes-v1.14.1:

FiftyOne 1.14.1
---------------
*Released April 6, 2026*

- Fixed: Now, if an :ref:`Operator <using-operators>` defines
  `default_choice_to_delegated=True` and allows immediate execution, the UI
  will not default to "Execute" but correctly default to "Schedule" and select
  an :ref:`Orchestrator <enterprise-delegated-orchestrator>`.
  `#7285 <https://github.com/voxel51/fiftyone/pull/7285>`_


.. _release-notes-enterprise-v2.17.0:

.. _fiftyone-enterprise-2-17-0:

Voxel51 2.17.0
--------------
*Released March 31, 2026*

Includes all updates from :ref:`FiftyOne 1.14.0 <release-notes-v1.14.0>`, plus:

App

- Introduced a "Your recent runs" widget on the Datasets page, showing run
  status with visual indicators and direct links to run details.
- FiftyOne can now automatically resolve unambiguous `source -> world` static
  transforms through intermediate frames like `camera -> ego -> world` when
  `chain_via` is omitted.
- Improved logic when user attempts to follow a link but is not logged in. We
  will now more consistently remember the original destination and redirect on
  login.
- Fixed a bug where saving a valid auth config would result in a validation
  error.
- Fixed search logic on Runs page.

Core

- Added support for Azure SAS token credentials for cloud authentication. If an
  Azure SAS token is provided when setting Azure cloud credentials, we will
  only use that token and not generate one on your behalf.

Auth and Users

- Introduced a new :ref:`Labeler <enterprise-labeler>` role. This role only
  allows explicit dataset access, tagging of samples, and manual annotation in
  those datasets.
- Added `lastUpdatedAt` field to account data to provide a more accurate
  measure of user activity.


.. _release-notes-v1.14.0:

FiftyOne 1.14.0
---------------
*Released March 31, 2026*

In-App Annotation

- Fixed a bug which could cause erroneous patch requests while annotating
  samples `#7224 <https://github.com/voxel51/fiftyone/pull/7224>`_
- Fixed a bug in "Create new Detections" mode where clicking to exit would
  create a new Detection with neither width nor height.
  `#7205 <https://github.com/voxel51/fiftyone/pull/7205>`_
- Fixed a bug where newly created fields in the Schema Manager were not
  available for annotation. `#7140 <https://github.com/voxel51/fiftyone/pull/7140>`_
- Fixed an issue where being in annotation mode, then closing the modal, could
  cause display options to be removed.
  `#7158 <https://github.com/voxel51/fiftyone/pull/7158>`_
- Fixed a bug where tooltips would improperly render above Schema Manager
  `#7102 <https://github.com/voxel51/fiftyone/pull/7102>`_
- Fixed a crash for users with only tagging permissions when attempting to load
  the schema management UI.
  `#7182 <https://github.com/voxel51/fiftyone/pull/7182>`_

CVAT Integration

- Improved handling of mask data when downloading
  :ref:`CVAT <cvat-integration>` annotations to correctly convert masks to
  polylines, polygons, and segmentation formats based on expected label types.
  `#7056 <https://github.com/voxel51/fiftyone/pull/7056>`_
- Fixed `#7024 <https://github.com/voxel51/fiftyone/issues/7024>`_. In the
  :ref:`CVAT integration <cvat-integration>`, annotations could fail to load
  when calling
  :func:`load_annotations() <fiftyone.utils.annotations.load_annotations>`
  if there were >10 CVAT projects.
  `#7058 <https://github.com/voxel51/fiftyone/pull/7058>`_

App

- Added direct support for many 3D formats (PCD, PLY, STL, FBX, GLTF) as well
  as support for mixed formats alongside FO3D.
  `#7164 <https://github.com/voxel51/fiftyone/pull/7164>`_
- Added an affordance to jump between different saved camera poses associated
  with a sample. `#7164 <https://github.com/voxel51/fiftyone/pull/7164>`_
- Improved support of sparse / imbalanced group datasets.
  `#7164 <https://github.com/voxel51/fiftyone/pull/7164>`_
- Updated Adaptive Toolbar to prefer rendering action buttons over 'more
  options' button where possible.
  `#6990 <https://github.com/voxel51/fiftyone/pull/6990>`_
- Improved hover styling for buttons in the Nav Bar.
  `#7092 <https://github.com/voxel51/fiftyone/pull/7092>`_
- Standardized timestamp display and generally improved UI for range filters in
  grid sidebar. `#7027 <https://github.com/voxel51/fiftyone/pull/7027>`_
- Fixed bugs in camera position persistence across scene/sample/navigation
  changes. `#7164 <https://github.com/voxel51/fiftyone/pull/7164>`_
- Fixed `#6388 <https://github.com/voxel51/fiftyone/issues/6388>`_. Exclude
  samples by label tags now works as expected.
  `#7174 <https://github.com/voxel51/fiftyone/pull/7174>`_
- Fixed an issue where frame labels (detections) permanently disappear on
  videos longer than ~5100 frames by detecting LRU cache misses and correctly
  restarting the frame stream.
  `#7053 <https://github.com/voxel51/fiftyone/pull/7053>`_
- Fixed `#2010 <https://github.com/voxel51/fiftyone/issues/2010>`_. Blank page
  when running on windows systems.
  `#7152 <https://github.com/voxel51/fiftyone/pull/7152>`_
- Fixed a bug where the FiftyOne App crashed when loading datasets if Python or
  FiftyOne plugins were installed under non-standard filesystem paths (e.g.,
  `/sc/home/...`). Plugins are now registered using synthetic module names that
  don't depend on filesystem location.
  `#6749 <https://github.com/voxel51/fiftyone/pull/6749>`_

Plugins and Operators

- Added :ref:`async data loading <operator-async-data-loading>` to
  :ref:`Operators <using-operators>`. Added `LoaderView` and `Object.loader()`
  to enable operators to load data asynchronously in forms without blocking
  user input. The loader executes an operator and tracks state
  (`idle`/`loading`/`loaded`/`errored`) with the result stored at the property
  path. `#6723 <https://github.com/voxel51/fiftyone/pull/6723>`_
- When constructing a
  :class:`PipelineStage <fiftyone.operators.types.PipelineStage>`, you can now
  pass `request_params_overrides`, which will override any of the corresponding
  params in the parent operator's request params.
  `#6954 <https://github.com/voxel51/fiftyone/pull/6954>`_
- Added ability to detect failed operator loading for `useOperatorExecutor`
  consumers. `#7203 <https://github.com/voxel51/fiftyone/pull/7203>`_
- All builtin operators that are expensive to execute on large datasets now
  default to delegated execution if
  :ref:`orchestrators <enterprise-delegated-orchestrator>` are available.
  `#6985 <https://github.com/voxel51/fiftyone/pull/6985>`_
- Fixed missing Delegated :ref:`Operators <using-operators>` logs for builtin
  plugins. `#7111 <https://github.com/voxel51/fiftyone/pull/7111>`_

Models

- Added new Depth Anything V3 models to the model zoo:
  `depth-anything-v3-small-torch`, `depth-anything-v3-base-torch`, and
  `depth-anything-v3-large-torch` variants.
  `#6718 <https://github.com/voxel51/fiftyone/pull/6718>`_
- Added text-based similarity search support to `Qwen3VLModel`.
  Implemented `embed_prompt()` / `embed_prompts()` for text embedding. Text
  embeddings use the same pipeline as image embeddings (same chat template
  args, same _postprocess_embedding) so vectors share a common space.
  `#7132 <https://github.com/voxel51/fiftyone/pull/7132>`_
- Added native video embedding support to Qwen3-VL. Now
  :meth:`compute_embeddings()
  <fiftyone.core.collections.SampleCollection.compute_embeddings>` will route
  to the native video path when `model.media_type == "video"`, producing one
  embedding per video. `#7049 <https://github.com/voxel51/fiftyone/pull/7049>`_
- Added Apple SHARP single-image to 3D Gaussian splat model. Outputs `.ply`
  files stored in `splat_path` attribute.
  `#6833 <https://github.com/voxel51/fiftyone/pull/6833>`_
- New argument `pin_memory` in
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`
  and
  :meth:`compute_embeddings() <fiftyone.core.collections.SampleCollection.compute_embeddings>`.
  This argument allows you to use more memory to get faster inference in cases
  when inference is bottlenecked by CPU to GPU transfer times.
  `#7184 <https://github.com/voxel51/fiftyone/pull/7184>`_
- Fixed a bug where YOLO segmentation model masks were not properly scaled
  when inference results were converted using
  :func:`fiftyone.utils.ultralytics.to_instances() <fiftyone.utils.ultralytics.to_instances>`.
  `#7186 <https://github.com/voxel51/fiftyone/pull/7186>`_
- Fixed field name mismatch in `_to_sam_points` that prevents object-level
  point labels from working.
  `#6941 <https://github.com/voxel51/fiftyone/pull/6941>`_

Core

- Improved exception handling robustness across multiple modules by refining
  catch clauses to explicitly target standard exceptions.
  `#7214 <https://github.com/voxel51/fiftyone/pull/7214>`_
- Fixed metadata computations for urls without `Content-Length` set.
  `#6998 <https://github.com/voxel51/fiftyone/pull/6998>`_

Build

- Installer now exposes `-u` flag that switches the `pip` backend to `uv pip`
  for the duration of the install.
  `#7129 <https://github.com/voxel51/fiftyone/pull/7129>`_
- Fixed `#7151 <https://github.com/voxel51/fiftyone/issues/7151>`_. Windows
  source install reports "error: File not found: requirements.txt".
  `#7129 <https://github.com/voxel51/fiftyone/pull/7129>`_
- Fixed nvm installation issue in install.sh. Bumped nvm version to 0.40.4.
  `#7157 <https://github.com/voxel51/fiftyone/pull/7157>`_

Documentation

- Updated example operating system versions in bug report and installation
  issue templates to reflect current platform versions.
  `#6898 <https://github.com/voxel51/fiftyone/pull/6898>`_
- Updated contribution guidelines, adding a Windows-specific instruction for
  running the install script.
  `#6900 <https://github.com/voxel51/fiftyone/pull/6900>`_
- Fixed `#4553 <https://github.com/voxel51/fiftyone/issues/4553>`_. Added
  documentation for the `tolerance` parameter, which controls polygon
  simplification when exporting instance segmentations, to the
  :ref:`COCO integration docs <coco-format>`.
  `#7175 <https://github.com/voxel51/fiftyone/pull/7175>`_
- Fixed incorrect examples in docstring for the :meth:`match()
  <fiftyone.core.collections.SampleCollection.match>` function.
  `#7127 <https://github.com/voxel51/fiftyone/pull/7127>`_



.. _fiftyone-enterprise-2-16-5:

Voxel51 2.16.5
--------------
*Released March 23, 2026*

Includes all updates from :ref:`FiftyOne 1.13.5 <release-notes-v1.13.5>`, plus:

Cloud Media

- Fixed a bug where wildcard bucket-prefix cloud credentials (e.g.
  `https://account.blob.core.windows.net/*`) could incorrectly match buckets
  belonging to different storage accounts.


Security

- Updated a number of dependencies in order to resolve security
  vulnerabilities: `aiohttp`, `axios`, `cryptography`, `dompurify`, `eslint`,
  `immutable`, `lodash`, `minimatch`, `pillow`, `protobuf`, `pynacl`, `qs`,
  `rollup`, and `tar`.


.. _release-notes-v1.13.5:

FiftyOne 1.13.5
---------------
*Released March 23, 2026*

Models

- Fixed issue with grounded zero shot object detection transformer adaptor.
  `#7197 <https://github.com/voxel51/fiftyone/pull/7197>`_


.. _fiftyone-enterprise-2-16-4:

Voxel51 2.16.4
--------------
*Released March 9, 2026*

Includes all updates from :ref:`FiftyOne 1.13.4 <release-notes-v1.13.4>`, plus:

Cloud Media

- Fixed a race condition where concurrent reads and writes of cloud credential
  files could cause credential loading to fail.
- Fixed a bug where Azure `load_credentials()` was not forwarding the profile
  parameter.
- Fixed a bug with cloud credentials priority resolution order, ensuring the
  correct credential is selected first.

Auto-Labeling

- Fixed a bug where :ref:`auto-labeling <verified-auto-labeling>` may fail if a
  mounted directory is not yet initialized.


.. _release-notes-v1.13.4:

FiftyOne 1.13.4
---------------
*Released March 9, 2026*

App

- Ensured the release of `starlette 1.0` will not negatively impact the App.
  `#7137 <https://github.com/voxel51/fiftyone/pull/7137>`_


.. _fiftyone-enterprise-2-16-3:

Voxel51 2.16.3
--------------
*Released March 3, 2026*

Includes all updates from :ref:`FiftyOne 1.13.3 <release-notes-v1.13.3>`, plus:

:ref:`In-App Annotation <in-app-annotation>`

- Adjusted permissions for annotation-related actions, so that users with
  `can_tag` level permissions will be able to perform all annotation workflows.

Cloud Media

- Optimized cloud media access checks in order to reduce the number of requests
  being made.
- Updated default behavior for local SDK use of cloud credentials, checking for
  credentials configured locally before attempting to download
  :ref:`managed cloud credentials <enterprise-cloud-storage-page>`,
  and disabling download of managed credentials by default. Both
  :ref:`local vs remote precedence <enterprise-cloud-creds-origin-preference>`,
  and
  :ref:`enabling vs disabling download of managed credentials <enterprise-cloud-creds-local-download>`
  are configurable.
- Fixed a bug where some cloud credentials would fail if they were uploaded by
  a user who no longer exists in the database.

Models

- Constrained `timm<1.0.24` in enterprise docker images to better support
  `omdet` models.


.. _release-notes-v1.13.3:

FiftyOne 1.13.3
---------------
*Released March 3, 2026*

:ref:`In-App Annotation <in-app-annotation>`

- New feature: Annotation support for detections while in a
  :ref:`patches views <object-patches-views>`.
  `#7012 <https://github.com/voxel51/fiftyone/pull/7012>`_
- Improved UX around bounding box annotation by implementing improved
  heuristics and disabling pan/zoom when drawing and selecting. 
  `#7034 <https://github.com/voxel51/fiftyone/pull/7034>`_
- Improved UX around schema management. Changes now more consistently require
  the user to hit "Save" before being persisted. 
  `#7008 <https://github.com/voxel51/fiftyone/pull/7008>`_
- Improved UX around field visibility. Hiding or showing fields in Explore view
  is also now reflected in the Annotation view. 
  `#6993 <https://github.com/voxel51/fiftyone/pull/6993>`_
- Unified the detection-creation process. 
  `#7019 <https://github.com/voxel51/fiftyone/pull/7019>`_
- Added keyboard shortcut to reset zoom and pan in annotation mode. Press "r"
  to return to the default zoom level and pan position while annotating. 
  `#7073 <https://github.com/voxel51/fiftyone/pull/7073>`_
- Fixed undo/redo inconsistencies for detections. 
  `#7019 <https://github.com/voxel51/fiftyone/pull/7019>`_
- Fixed a bug where a detection could lose attribute values when switching
  between different fields. 
  `#7067 <https://github.com/voxel51/fiftyone/pull/7067>`_
- Fixed a memory leak in the annotation UI. 
  `#7047 <https://github.com/voxel51/fiftyone/pull/7047>`_
- Added comprehensive test suite for data normalization utilities. 
  `#6995 <https://github.com/voxel51/fiftyone/pull/6995>`_


.. _fiftyone-enterprise-2-16-2:

Voxel51 2.16.2
--------------
*Released February 20, 2026*

Includes all updates from :ref:`FiftyOne 1.13.2 <release-notes-v1.13.2>`, plus:

- Fixed a bug where Guest users were unable to load datasets.


.. _release-notes-v1.13.2:

FiftyOne 1.13.2
---------------
*Released February 20, 2026*

:ref:`In-App Annotation <in-app-annotation>`

- Added some 3D annotation polish. We now zoom to the selected vertex for 3D
  polylines. Label selection now uses heuristics to select the right label by
  default. Tooltips are now hidden while editing a 3D label.
  `#7022 <https://github.com/voxel51/fiftyone/pull/7022>`_,
  `#7043 <https://github.com/voxel51/fiftyone/pull/7043>`_
- Fixed a bug with undo/redo when deleting 3D labels.
  `#7022 <https://github.com/voxel51/fiftyone/pull/7022>`_

App

- Fixed issues with video timeline sync: timeline subscribers were not
  receiving frame updates during video playback, and frame stepping (using `.`
  and `,` keys) had a momentary off-by-one flicker.
  `#7044 <https://github.com/voxel51/fiftyone/pull/7044>`_



.. _fiftyone-enterprise-2-16-1:

Voxel51 2.16.1
--------------
*Released February 18, 2026*

Includes all updates from :ref:`FiftyOne 1.13.1 <release-notes-v1.13.1>`, plus:

- Reduced the need for manual refreshes in the App by disabling the in-memory
  singleton cache in the App server
- Disabled, by default, the task-based `disable_sample_fields` behavior that
  reduces timeouts. New behavior can still be enabled by setting the
  `FIFTYONE_ENABLE_RPC` environment variable to `True`. Note: Configuration for
  `teams-api` may need to be
  `updated <https://github.com/voxel51/fiftyone-teams-app-deploy/blob/main/docker/docs/upgrading.md#fiftyone-enterprise-v215-additional-api-routes>`_
  given the new `/rpc` routes.
- `Updated documentation <https://github.com/voxel51/fiftyone-teams-app-deploy/blob/main/docker/docs/expose-teams-api.md>`_
  with updated configuration for exposing the new teams-api routes `/rpc` and
  `/cloud_credentials`.


.. _release-notes-v1.13.1:

FiftyOne 1.13.1
---------------
*Released February 18, 2026*

App
 - Fixed a bug where a new release of the `strawberry-graphql` library was
   incompatible with the application.
   `#7017 <https://github.com/voxel51/fiftyone/pull/7017>`_,
   `#7029 <https://github.com/voxel51/fiftyone/pull/7029>`_
 - Fixed a bug where annotation state wasn't always updating properly when
   switching between samples.
   `#7001 <https://github.com/voxel51/fiftyone/pull/7001>`_


.. _release-notes-enterprise-v2.16.0:

.. _fiftyone-enterprise-2-16-0:

Voxel51 2.16.0
--------------
*Released February 12, 2026*

Includes all updates from :ref:`FiftyOne 1.13.0 <release-notes-v1.13.0>`, plus:

Cloud Media

- New Feature: Scoped Cloud Credentials. Cloud credentials for accessing cloud
  media can now be assigned to one of three different scopes: per-user,
  per-user-group, and (as always) globally. All scopes of credentials support
  being further scoped by bucket-name filters, restricting their use to
  matching bucket names. Via the Settings / Cloud Credentials page, admins can
  manage all scopes of credentials, while any user can manage their own
  credentials. Scoped cloud credentials can also be managed using
  :func:`add_cloud_credentials() <fiftyone.management.cloud_credentials.add_cloud_credentials>`
  and 
  :func:`delete_cloud_credentials() <fiftyone.management.cloud_credentials.delete_cloud_credentials>`.
  Note: Configuration for `teams-api` may need to be
  `updated <https://github.com/voxel51/fiftyone-teams-app-deploy/blob/main/docker/docs/upgrading.md#fiftyone-enterprise-v216-additional-api-routes>`_
  given the new `/cloud_credentials` routes.
- Users can configure their preferences for accessing cloud credentials
  locally. Both
  :ref:`local vs remote precedence <enterprise-cloud-creds-origin-preference>`,
  and
  :ref:`enabling vs disabling download of managed credentials <enterprise-cloud-creds-local-download>`
  are configurable.

Plugins and Operators

- Disabled the plugins cache (`plugins_cache_enabled=False`) by default when
  launching the Enterprise App locally.
- Exposed the :ref:`Data Quality panel's <data-quality>` underlying operators
  for direct invocation by users if desired.

App

- Fixed a bug on the Runs page, where filtering would incorrectly filter out
  certain runs.

Security

- Updated a number of dependencies in order to resolve security
  vulnerabilities: `azure-core`, `eslint`, `js-yaml`, `tar`, and `wheel`


.. _release-notes-v1.13.0:

FiftyOne 1.13.0
---------------
*Released February 12, 2026*

App

- New Feature: :ref:`In-App Annotation <in-app-annotation>` Create, edit, and
  delete classification and detection labels on images, as well as cuboid and
  3d polylines on 3d datasets. :ref:`Dataset Managers <enterprise-can-edit>`
  can define an annotation schema to constrain all metadata edits, either
  manually or by scanning an existing dataset. But, when no schema exists,
  labelers can choose to bypass a schema and quick-edit right away.
- New Feature: 3D → 2D projection overlays for cuboids and polylines on image
  slices, including crosshair with coordinate tooltip.
  `#6935 <https://github.com/voxel51/fiftyone/pull/6935>`_
- Improved cursor tracking and raycasting logic for 3D multi-panel
  visualizations. `#6886 <https://github.com/voxel51/fiftyone/pull/6886>`_,
  `#6921 <https://github.com/voxel51/fiftyone/pull/6921>`_
- Optimization: Significantly reduced time to fetch data to populate the grid
  for datasets with many label fields.
  `#6934 <https://github.com/voxel51/fiftyone/pull/6934>`_
- Fixed a bug where RGB segmentation masks stored directly in MongoDB as
  3-channel arrays were not rendering correctly.
  `#6805 <https://github.com/voxel51/fiftyone/pull/6805>`_
- Fixed a bug where img icons for plugins were not sized correctly.
  `#6937 <https://github.com/voxel51/fiftyone/pull/6937>`_


Core

- Fix file descriptor leak when loading images during model inference.
  `#6773 <https://github.com/voxel51/fiftyone/pull/6773>`_

Models

- Pinned `timm<1.0.24` for omdet-turbo-swin-tiny-torch to fix inference
  failure. `#6891 <https://github.com/voxel51/fiftyone/pull/6891>`_

CLI

- Added a `fiftyone app debug` command that launches the App in debug mode. In
  debug mode, server logs are printed to the shell, which is useful, eg, when
  developing plugins. `#6848 <https://github.com/voxel51/fiftyone/pull/6848>`_



.. _release-notes-enterprise-v2.15.0:

.. _fiftyone-enterprise-2-15-0:

Voxel51 2.15.0
--------------
*Released February 4, 2026*

Includes all updates from :ref:`FiftyOne 1.12.0 <release-notes-v1.12.0>`, plus:

Core

- Introduced the `scan_for_label_mistakes` operator. This operator allows you
  to identify incorrect classification labels, for example those generated by a
  foundation model, by manually selecting a small number of "verified" labels.
- Migrated more methods to use a more robust approach for communication with
  the API: `add_samples()`, `set_values()` now join `delete_sample_fields()`.
  This will significantly increase the reliability and consistency of long
  running requests. This change is disabled by default, but can be enabled
  by setting the `FIFTYONE_ENABLE_RPC` environment variable to `True`.

Plugins, Operators, and Orchestrators

- From the Runs page, users can now rerun an
  :class:`PipelineOperator <fiftyone.operators.PipelineOperator>` starting at a
  failed stage -- rerunning the entire stage, or a single
  :ref:`Operator <using-operators>`. Original runs are archived and hidden by
  default in the UI, but can be made visible using the "show archived" toggle.
- Improved reliability of push-based
  :ref:`orchestrators <enterprise-delegated-orchestrator>`. The system will now
  automatically retry operations stuck in the queued state for push-based
  orchestrators. Users can configure their API to automatically requeue
  operations targeting push-based orchestrators after a delay or a certain
  number of attempts.
- New default expiration time for monitored Delegated
  :ref:`Operators <using-operators>` is now 30 minutes, allowing for more
  accurate termination of stuck pods while respecting non-monitored operations.
- Fixed distributed execution to prevent sample skipping, introducing new
  default ID-range batching strategy, and now use a strategy pattern to select
  between slice-based batching and ID-range batching.
- For `Kubernetes Orchestrator <https://github.com/voxel51/fiftyone-teams-app-deploy/blob/main/docs/orchestrators/configuring-kubernetes-orchestrator.md>`_,
  made both `image` and `kubeConfig` parameters optional, allowing users to
  specify them via configuration if desired.

Authorization

- The restriction on role re-upgrades is no longer based on "role" but now
  "license tier". For example, Admin and Member are considered the same tier
  since they both use up the same seat type, so users are free to switch
  between those roles without restrictions.

App

- Added a multi-scope cloud credentials UI to the Admin's Settings page.
  Available scopes are GLOBAL, GROUP, and USER, each with its own tab.
- Updated UI to show downgrade warning based on tiers.

Security

- Updated a number of dependencies in order to resolve security
  vulnerabilities: `diff`, `fonttools`, `glob`, `h2`, `js-yaml`,
  `langchain-core`, `nodemailer`, `qs`, and `starlette`.

.. _release-notes-v1.12.0:

FiftyOne 1.12.0
---------------
*Released February 4, 2026*

Core

- Added a first-class camera module with 
  :ref:`intrinsics/extrinsics data models <camera-intrinsics-extrinsics>`,
  :ref:`dataset-level refs <storing-camera-calibration>`, and
  :ref:`projection utilities for 3D <-> 2D workflows <camera-projection>`.
  `#6700 <https://github.com/voxel51/fiftyone/pull/6700>`_,
  `#6780 <https://github.com/voxel51/fiftyone/pull/6780>`_,
  `#6703 <https://github.com/voxel51/fiftyone/pull/6703>`_,
  `#6730 <https://github.com/voxel51/fiftyone/pull/6730>`_
- Added a builtin `reload_saved_view` :ref:`operator <using-operators>` that
  allows for checking + reloading saved generated views. Calling `reload()` on
  a saved generated view will now automatically update the saved view's
  metadata. Backing datasets for saved generated views are now marked as
  persistent so that they are not affected by non-persistent dataset cleanup.
  Deleting a dataset or specific generated saved views will automatically mark
  the now-deprecated backing dataset as non-persistent. Switch to
  `_state["dataset_id"]` in generated views to prevent unnecessary reloads when
  the parent dataset is renamed.
  `#6067 <https://github.com/voxel51/fiftyone/pull/6067>`_
- Added :meth:`get_cpu_count() <fiftyone.core.utils.get_cpu_count>` which
  properly accounts for docker / kubernetes CPU limits. Updated
  :meth:`recommend_thread_pool_workers() <fiftyone.core.utils.recommend_thread_pool_workers>`
  and
  :meth:`recommend_process_pool_workers() <fiftyone.core.utils.recommend_process_pool_workers>`
  to use this new function.
  `#6290 <https://github.com/voxel51/fiftyone/pull/6290>`_

Plugins and Operators

- Expanded support for rerunning Delegated :ref:`Operators <using-operators>`.
  Set `rerunnable` to True or False on the operator config of your Operator or
  :class:`PipelineStage <fiftyone.operators.types.PipelineStage>` to control
  whether users can rerun that operation. Note: the PipelineStage config takes
  precedence over the Operator config, or set the stage config to `None` to
  default to the Operator `rerunnable` value. 
  `#6729 <https://github.com/voxel51/fiftyone/pull/6729>`_
- You can now use ``fiftyone delegated rerun <operatorId>`` to rerun
  Delegated :ref:`Operators <using-operators>`.
  `#6729 <https://github.com/voxel51/fiftyone/pull/6729>`_
- Added support for archiving Delegated :ref:`Operators <using-operators>`, in
  addition to deleting them. Archived Delegated Operators will automatically be
  filtered out when calling `list_operations`. 
  `#6716 <https://github.com/voxel51/fiftyone/pull/6716>`_
- Added support for immediate
  :class:`PipelineOperator <fiftyone.operators.PipelineOperator>` execution, with
  added live pipeline execution capability and enhanced error handling. 
  `#6628 <https://github.com/voxel51/fiftyone/pull/6628>`_
- Fixed a bug for multi-select autocomplete fields when setting a default
  value. `#6748 <https://github.com/voxel51/fiftyone/pull/6748>`_

Model Zoo

- SAM2 models now support negative prompts for refined segmentation control.
  Users can specify a `negative_prompt_field` parameter when applying SAM2
  models to exclude unwanted regions from segmentation masks. This enables more
  precise segmentation by providing both positive prompts (regions to segment)
  and negative prompts (regions to exclude). Works with both image and video
  SAM2 models using Detections or Keypoints. 
  `#6520 <https://github.com/voxel51/fiftyone/pull/6520>`_
- Added YOLO26 model family to the model zoo, including classification,
  detection, and instance segmentation models, based on the January 2026
  Ultralytics release. `#6760 <https://github.com/voxel51/fiftyone/pull/6760>`_
- Added three LLMDet open-vocabulary zero-shot object detectors
  (tiny/base/large) to the Torch model zoo. 
  `#6248 <https://github.com/voxel51/fiftyone/pull/6248>`_
- Updated
  :meth:`get_implied_field_kwargs() <fiftyone.core.odm.get_implied_field_kwargs>`
  to correctly handle values that contain subclasses of `EmbeddedDocumentField`. 
  `#6639 <https://github.com/voxel51/fiftyone/pull/6639>`_

Brain

- Fixed: When subselecting samples from the lancedb table, ensure the samples
  being selected exist in the table. 
  `#272 <https://github.com/voxel51/fiftyone-brain/pull/272>`_

ETA

- Fixed an incompatibility with `numpy>=2` and the `FFmpegVideoReader`.
  `#686 <https://github.com/voxel51/eta/pull/686>`_

Docs

- Expanded user guide with comprehensive camera calibration coverage:
  :ref:`Storing Camera Calibration <storing-camera-calibration>`,
  :ref:`Camera Intrinsics/Extrinsics <camera-intrinsics-extrinsics>`, and
  :ref:`3D <-> 2D Projection <camera-projection>`.
  `#6711 <https://github.com/voxel51/fiftyone/pull/6711>`_
- Fixed broken active projects reference in CONTRIBUTING.md 
  `#6770 <https://github.com/voxel51/fiftyone/pull/6770>`_



.. _fiftyone-enterprise-2-14-1:

Voxel51 2.14.1
--------------
*Released January 14, 2026*

Includes all updates from :ref:`FiftyOne 1.11.1 <release-notes-v1.11.1>`, plus:

Security

- Updated a number of dependencies in order to resolve security
  vulnerabilities: `jws`, `next`, `node-forge`, and `validator`.


.. _release-notes-v1.11.1:

FiftyOne 1.11.1
---------------
*Released January 14, 2026*

Core

- Fixed an incompatibility with `sklearn>=1.8`
  `#6657 <https://github.com/voxel51/fiftyone/pull/6657>`_

Security

- Updated `httplib2` in order to resolve a security vulnerability
  `#6726 <https://github.com/voxel51/fiftyone/pull/6726>`_,
  `eta#683 <https://github.com/voxel51/eta/pull/683>`_


.. _release-notes-enterprise-v2.14.0:

.. _fiftyone-enterprise-2-14-0:

Voxel51 2.14.0
--------------
*Released December 5, 2025*

Includes all updates from :ref:`FiftyOne 1.11.0 <release-notes-v1.11.0>`, plus:

Annotation

- Introducing the :ref:`Auto-Labeling <verified-auto-labeling>` Panel! This
  panel allows you to (1) select and configure a model for label generation,
  (2) generate labels using an 
  :ref:`orchestrator <enterprise-delegated-orchestrator>`, and (3) use the
  panel along with the sample grid to review and selectively approve the
  generated labels.

Plugins and Orchestrators

- Introducing a built-in
  `Kubernetes Orchestrator <https://github.com/voxel51/fiftyone-teams-app-deploy/blob/main/docs/orchestrators/configuring-kubernetes-orchestrator.md>`_!
  Delegated :ref:`Operators <using-operators>` can now be scheduled on an
  on-demand Kubernetes cluster, supporting both CPU and GPU configurations.
  This feature is fully available, but considered Beta for self-hosted
  deployments.
- Fixed a bug: terminating / marking a 
  :ref:`Delegated Operator Pipeline <writing-operator-pipelines>` as failed now
  fails all non-terminal children as well.
- Improved error handling and messaging for the Runs > Log tab.
- Improved state transition logic for Delegated :ref:`Operators
  <using-operators>` to reduce flipping back and forth between states.

Core

- Added `user_group`, `id`, and `name` to user and viewer queries to easily
  know if a user is part of a group without additional queries.
- Users with `manage` permissions now have appropriate access to generated
  datasets.
- Snapshot deletion is now more robust to errors.

App

- Added x-axis labels to charts in the 
  :ref:`Data Quality Panel <data-quality>`.
- Fixed a bug on the dataset list page: "All" | "Mine" radio button state
  wasn't resetting when navigating back to dataset listing page.
- Increased the 10mb upload limit to 100mb.
- Improved cache invalidation when groups are updated.

Docs

- Added comprehensive 
  :ref:`Auto Labeling documentation <verified-auto-labeling>`, including
  detailed guides on feature concepts, end-to-end user workflows, configuration
  options, running and monitoring operations, label review and approval
  processes, infrastructure requirements, and troubleshooting.

Security

- Upgraded a number of packages to resolve security vulnerabilities: `aiohttp`,
  `brotli`, `glob`, `h2`, `next-auth`, `nodemailer`, `starlette`, and
  `validator`.


.. _release-notes-v1.11.0:

FiftyOne 1.11.0
---------------
*Released December 5, 2025*

Core

- Added support for importing/exporting instance segmentations in YOLOv4/5
  format. Exports `Polyline` objects that contain multiple shapes as separate
  rows in YOLOv4/5 format. 
  `#6490 <https://github.com/voxel51/fiftyone/pull/6490>`_
- Added support for filtering model predictions by class via a new
  :meth:`SampleCollection.apply_model(..., classes=)
  <fiftyone.core.collections.SampleCollection.apply_model>` syntax. 
  `#6494 <https://github.com/voxel51/fiftyone/pull/6494>`_
- Added low-level utilities for managing workspaces, for consistency with
  existing utilities for other aspects of the data model (saved views, runs,
  etc) `#6598 <https://github.com/voxel51/fiftyone/pull/6598>`_
- Added builtin operators `add_dynamic_sample_fields`,
  `add_dynamic_frame_fields`, `remove_dynamic_sample_fields`, and
  `remove_dynamic_frame_fields` to add/remove :ref:`dynamic attributes
  <dynamic-attributes>` from dataset schemas in the App. 
  `#6486 <https://github.com/voxel51/fiftyone/pull/6486>`_
- Added a new syntax where dicts generated by `get_dynamic_field_schema()` and
  `get_dynamic_frame_field_schema()` may be passed directly to
  `add_dynamic_sample_fields()` and `add_dynamic_frame_fields()`, respectively.
  `#6486 <https://github.com/voxel51/fiftyone/pull/6486>`_
- Optimized the performance of `bool(view)`. 
  `#6552 <https://github.com/voxel51/fiftyone/pull/6552>`_
- Update error message for failed run loading to make it more clear that the
  error only might be due to a version mismatch and to more clearly expose the
  underlying error. `#6573 <https://github.com/voxel51/fiftyone/pull/6573>`_
- Fixed a bug in :func:`fiftyone.core.odm.get_implied_field_kwargs` when
  parsing embedded documents with >=2 levels of nesting 
  `#6609 <https://github.com/voxel51/fiftyone/pull/6609>`_
- Fixed a bug with LFW download URLs, and now handle overlapping splits. 
  `#6611 <https://github.com/voxel51/fiftyone/pull/6611>`_
- Fixed MongoDB serialization error when running keypoint detection with numpy
  >= 2.0. `#6407 <https://github.com/voxel51/fiftyone/pull/6407>`_
- Fixed bug where interactions with Windows file paths would fail 
  `#6578 <https://github.com/voxel51/fiftyone/pull/6578>`_
- Updated HMDB51 dataset download links to working Google Drive mirrors. 
  `#6528 <https://github.com/voxel51/fiftyone/pull/6528>`_

Model Zoo

- Added "embeddings" tag to 27 models, and removed it from two, to more
  accurately represent which models can be used to compute embeddings. 
  `#6587 <https://github.com/voxel51/fiftyone/pull/6587>`_, 
  `#6575 <https://github.com/voxel51/fiftyone/pull/6575>`_

App

- More reliable camera initialization and positioning by recalculating lazily
  if needed. `#6545 <https://github.com/voxel51/fiftyone/pull/6545>`_
- Removed mAP metric from available model performance metrics options in model
  evaluation :ref:`scenarios <app-scenario-analysis>`. 
  `#6524 <https://github.com/voxel51/fiftyone/pull/6524>`_
- Fixed ability to select dynamic embedded doc fields in the sidebar. 
  `#6580 <https://github.com/voxel51/fiftyone/pull/6580>`_
- Fixed a bug where an :ref:`Operator <using-operators>` prompt would sometimes
  get stuck in the loading state. 
  `#6572 <https://github.com/voxel51/fiftyone/pull/6572>`_
- Fixed :ref:`sorting by similarity <app-similarity>` for group datasets in
  the App `#6562 <https://github.com/voxel51/fiftyone/pull/6562>`_
- Fixed a bug where disabling preview when creating scenarios would sometimes
  block user from creating a scenario. 
  `#6535 <https://github.com/voxel51/fiftyone/pull/6535>`_
- Fixed bug where grid selections would be cleared when closing a modal using
  the escape key. Also added a confirmation dialog when clearing grid
  selections using the escape key. 
  `#6387 <https://github.com/voxel51/fiftyone/pull/6387>`_

Brain

- Add support for "prompt" similarity queries with Model instances in the
  current session. `#263 <https://github.com/voxel51/fiftyone-brain/pull/263>`_
- Make `compute_visualization` with TSNE compatible with `scikit-learn`
  versions 1.7.0+ `#264 <https://github.com/voxel51/fiftyone-brain/pull/264>`_

Docs

- Added a new docs section on caching expensive operator inputs to the
  :ref:`operator dev docs <developing-operators>`. 
  `#6486 <https://github.com/voxel51/fiftyone/pull/6486>`_
- Corrected typo and improved clarity in :class:`SelectGroupSlices
  <fiftyone.core.stages.SelectGroupSlices>` documentation regarding performance
  characteristics. `#6561 <https://github.com/voxel51/fiftyone/pull/6561>`_

Plugins

- Added a new :ref:`Operator <developing-operators>` input type
  `ResolvableProperty` and a corresponding new view `ResolvablePropertyView` to
  enable asynchronously resolving a property in an :ref:`Operator's
  <using-operators>` input. 
  `#6544 <https://github.com/voxel51/fiftyone/pull/6544>`_
- Added option to provide a custom view via context parameters when invoking an
  :ref:`Operator <developing-operators>` programmatically. 
  `#6592 <https://github.com/voxel51/fiftyone/pull/6592>`_
- :ref:`Pipeline child operators <writing-operator-pipelines>` now have access
  to a mapping of failed child ID to error message in the
  :class:`PipelineExecutionContext <fiftyone.operators.executor.PipelineExecutionContext>`
  `child_errors` field.
  `#6565 <https://github.com/voxel51/fiftyone/pull/6565>`_

Database

- The `fiftyone-db` library now defaults to MongoDB 7 when possible. 
  `#6533 <https://github.com/voxel51/fiftyone/pull/6533>`_


.. _fiftyone-enterprise-2-13-1:

Voxel51 2.13.1
--------------
*Released November 19, 2025*

Plugins

- Fixed a bug where, in some cases, an Operator input form would get stuck in
  validation.

Security

- Updated a number of dependencies in order to resolve security
  vulnerabilities: `h2`, `starlette`, `aiohttp`, and `brotli`.


.. _fiftyone-enterprise-2-13-0:

Voxel51 2.13.0
--------------
*Released October 31, 2025*

Includes all updates from :ref:`FiftyOne 1.10.0 <release-notes-v1.10.0>`, plus:

Plugins

- Introduced :class:`PipelineOperator <fiftyone.operators.PipelineOperator>`,
  allowing a single Operator to kick off execution of a sequence of Operators.
  Plugin authors define a :class:`Pipeline <fiftyone.operators.types.Pipeline>`
  consisting of :class:`PipelineStages <fiftyone.operators.types.PipelineStage>`,
  and each stage will be executed in sequence. This enables quite complex
  operations to be defined, including distributed execution in any stage,
  and finalization stages. See :ref:`documentation <writing-operator-pipelines>`
  for more.
- Fixed a bug in distributed operations when `target_view` is set to "entire
  dataset" and filters are set, preventing incorrect application of filters.

App

- Increased maximum length for the name of a dataset or view to over 1000
  characters.
- Fixed a bug where the UI would allow exporting media greater than 100 MB, even
  though that is not supported, resulting in the download hanging.

Core

- Optimized :func:`instances_to_polylines() <fiftyone.utils.labels.instances_to_polylines>`
  conversion of instance segmentations whose masks are stored in the cloud.

Compliance

- Fixed a bug where a license compliance error could be raised even after the
  compliance issue had been resolved.
- Modified our builds to remove lock files that were causing some scanners
  (e.g. AWS Inspector) to erroneously report vulnerabilities for dependencies
  not included in our build.


.. _release-notes-v1.10.0:

FiftyOne 1.10.0
--------------
*Released October 31, 2025*

Model Zoo

- Added `FiftyOneTransformerForPoseEstimation` to support transformer-based
  keypoint prediction models (
  `ViTPose <https://huggingface.co/docs/transformers/model_doc/vitpose#vitpose>`_
  ) to the fiftyone model zoo.
  `#6371 <https://github.com/voxel51/fiftyone/pull/6371>`_

Core

- :meth:`add_samples() <fiftyone.core.dataset.Dataset.add_samples>` now
  includes a kwarg for a batcher, which can be a
  :meth:`fiftyone.core.utils.Batcher <fiftyone.core.utils.Batcher>`, `None` to
  use the default defined in the config, or `False` to disable batching for the
  request. `#6400 <https://github.com/voxel51/fiftyone/pull/6400>`_
- Increased maximum resource (dataset, view, snapshot) name size from 100 to
  1551. `#6458 <https://github.com/voxel51/fiftyone/pull/6458>`_

App

- Fixed a bug in :ref:`Model Evaluation Panel's <app-model-evaluation-panel>`
  confusion matrix, where it was possible for the x,y values to get inverted.
  `#6471 <https://github.com/voxel51/fiftyone/pull/6471>`_
- Fixed a bug where the user could not save a
  :ref:`custom color scheme <dataset-app-config-color-scheme>`.
  `#6437 <https://github.com/voxel51/fiftyone/pull/6437>`_


.. _fiftyone-enterprise-2-12-0:

Voxel51 2.12.0
--------------
*Released October 20, 2025*

Includes all updates from :ref:`FiftyOne 1.9.0 <release-notes-v1.9.0>`, plus:

Plugins, Operators, and Orchestrators

- Added ability to manually terminate an :ref:`Operator <using-operators>` 
  while it's running in any supported
  :ref:`orchestrator <enterprise-delegated-orchestrator>`: builtin,
  Databricks, and Anyscale.
- Updated expiration logic for Delegated :ref:`Operators <using-operators>`,
  and introduced `FIFTYONE_DO_EXPIRATION_MINUTES`. Instead of considering an
  Operator terminated one day after *starting*, we now only kill an Operator if
  it hasn't *updated* in `FIFTYONE_DO_EXPIRATION_MINUTES` minutes. This enables
  tighter control over execution, and allows for jobs to run for more than one
  day.
- Added connection retry logic to a number of
  :ref:`orchestrators <enterprise-delegated-orchestrator>`-related requests in
  order to improve resilience.
- Improved logging and logging levels when plugin secrets are not provided.

App

- Added a plugin secret `FIFTYONE_ZOO_ALLOWED_MODEL_NAMES` that allows
  Enterprise admins to configure which zoo models should be available to users
  when using builtin App features, such as the
  :ref:`Embeddings Panel <app-embeddings-panel>` and the
  :ref:`Data Quality Panel <data-quality>`.
- Ensure that user-provided brain/eval keys are valid in the
  :ref:`Embeddings Panel <app-embeddings-panel>` and the
  :ref:`Model Evaluation Panel <app-model-evaluation-panel>`
  to prevent runtime errors.
- Fixed a bug where, after a user first logged in, media in the Grid would fail
  to load because the user's cloud credentials were delayed.

Core

- Reduced likelihood of timeouts when performing `delete_sample_fields`.
- Improved performance of various operations on media files that can be
  executed without downloading the full media file.
- Added some additional logging in the API to aid in debugging and performance
  monitoring.
- Added "User-Agent" to a few requests that were missing it.

Security

- Updated a number of dependencies in order to resolve security
  vulnerabilities: `axios`, `brace-expansion`, `next`, and `starlette`.



.. _release-notes-v1.9.0:

FiftyOne 1.9.0
--------------
*Released October 20, 2025*

Plugins and Operators

- Added `download_file` :ref:`Operator <using-operators>` to download files
  in-browser. 
  `#6369 <https://github.com/voxel51/fiftyone/pull/6369>`_
- Added new hook for easily invoking :ref:`Python Panel <developing-panels>`
  events from JS.
  `#6179 <https://github.com/voxel51/fiftyone/pull/6179>`_
- :ref:`Panel <developing-panels>` events now return their return-value as an
  operator result. NOTE: operator results must be serializable. With this
  change, non-serializable operator results will produce an error.
  `#6179 <https://github.com/voxel51/fiftyone/pull/6179>`_
- Improved reliability when queuing delegated
  :ref:`Operators <using-operators>` by excluding
  non-serializable fields during serialization. 
  `#6406 <https://github.com/voxel51/fiftyone/pull/6406>`_
- Improved :ref:`Operator <using-operators>` monitoring with periodic backend
  pings and stronger handling of ping/get failures. 
  `#6359 <https://github.com/voxel51/fiftyone/pull/6359>`_
- Fixed: :ref:`Operators <using-operators>` now honor the active view when one
  is set, instead of silently falling back to the full dataset. 
  `#6375 <https://github.com/voxel51/fiftyone/pull/6375>`_

Core

- Optimizes and hardens the implementation of
  :meth:`merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>`
  when applied to video collections.
  `#6370 <https://github.com/voxel51/fiftyone/pull/6370>`_
- Added support for updating existing indexes in-place (e.g. converting between
  unique and non-unique). 
  `#6365 <https://github.com/voxel51/fiftyone/pull/6365>`_
- Allow
  :meth:`compute_embeddings() <fiftyone.core.collections.SampleCollection.compute_embeddings>`
  to write to embedded fields. 
  `#6374 <https://github.com/voxel51/fiftyone/pull/6374>`_
- Updated the :mod:`fiftyone.utils.labels` utilities with `overwrite=True`
  options so that they now only overwrite the specific files being exported
  (rather than deleting the entire directory). 
  `#6364 <https://github.com/voxel51/fiftyone/pull/6364>`_
- Optimization: Updated the default behavior of the
  :meth:`sort_by() <fiftyone.core.collections.SampleCollection.sort_by>`,
  :meth:`group_by() <fiftyone.core.collections.SampleCollection.group_by>`,
  :meth:`geo_within() <fiftyone.core.collections.SampleCollection.geo_within>`,
  and 
  :meth:`geo_near() <fiftyone.core.collections.SampleCollection.geo_near>`
  view stages to NOT automatically create an index when used. Indexing is
  opt-in via `create_index=True`. 
  `#6344 <https://github.com/voxel51/fiftyone/pull/6344>`_
- Improved reliability of database connections by detecting closed synchronous
  and asynchronous clients and automatically re-establishing connections to
  avoid errors from stale or closed clients in long-running sessions. 
  `#6354 <https://github.com/voxel51/fiftyone/pull/6354>`_
- Fixed a bug where :mod:`fiftyone.utils.labels` utilities with
  `overwrite=False` options would erroneously start overwriting existing files
  if repeatedly executed more than 2 times. 
  `#6364 <https://github.com/voxel51/fiftyone/pull/6364>`_
- Fix for `#6069 <https://github.com/voxel51/fiftyone/pull/6069>`_ where
  :ref:`YOLO classification models <ultralytics-image-classification>`
  were failing for ultralytics>=8.3.158
  `#6367 <https://github.com/voxel51/fiftyone/pull/6367>`_

App

- Fixed a bug in rare situations where an incorrect header was set that
  resulted in a CORS error. 
  `#6405 <https://github.com/voxel51/fiftyone/pull/6405>`_

Security

- Updated the `brace-expansion` dependency in order to resolve a security
  vulnerability `#6413 <https://github.com/voxel51/fiftyone/pull/6413>`_




.. _fiftyone-enterprise-2-11-2:

Voxel51 2.11.2
--------------
*Released September 25, 2025*

Includes all updates from :ref:`FiftyOne 1.8.1 <release-notes-v1.8.1>`, plus:

- Fixed a security vulnerability in `formidable`

.. _release-notes-v1.8.1:

FiftyOne 1.8.1
--------------
*Released September 25, 2025*

- Fixed a bug where certain plugin form inputs would cause the form to not
  render properly. `#6351 <https://github.com/voxel51/fiftyone/pull/6351>`_


.. _fiftyone-enterprise-2-11-1:

Voxel51 2.11.1
--------------
*Released September 11, 2025*

- Fixed a permissioning edge case that could cause users to view the names of
  datasets they didn't have access to.

.. _release-notes-enterprise-v2.11.0:

.. _fiftyone-enterprise-2-11-0:

Voxel51 2.11.0
--------------
*Released September 3, 2025*

Includes all updates from :ref:`FiftyOne 1.8.0 <release-notes-v1.8.0>`, plus:

- Introduced support for
  :ref:`running delegated operations on-demand <enterprise-on-demand-compute>`
  on a connected Databricks or Anyscale cluster
- Introduced support for
  :ref:`distributed execution of delegated operations <enterprise-distributed-execution>`,
  which splits execution of compatible operations across multiple parallel
  workers, enabling large operations to complete in less time. Users can easily
  modify their existing operators to support distribution by following
  :ref:`these simple instructions <writing-distributed-operators>`
- Added support for identity pool credentials (WIF) and impersonated
  credentials when configuring
  :ref:`cloud credentials <enterprise-cloud-credentials>`
- Fixed `sizeEstimate` fields on datasets and dataset snapshots to return
  floats indicating size in megabytes instead of bytes, preventing GraphQL
  errors with large estimates
- Fixed a memory leak in the server

Logging

- Logging now outputs in structured JSON format when the
  `FIFTYONE_LOGGING_FORMAT='json'` environment variable is set
- Removed duplicate and otherwise noisy server logs to improve performance and
  reduce unnecessary logging
- Ensure timestamp is included on more logs
- Distinguish more clearly between missing token and invalid token errors when
  authentication fails

Dependencies

- Updated `urllib3` dependency to resolve CVE-2025-50181
- Updated `sha.js` dependency to resolve CVE-2025-9288
- Pinned `libssl-dev`, `libssl3`, and `openssl` dependencies to avoid issues
  caused by OpenSSL 3.0.17

.. _release-notes-v1.8.0:

FiftyOne 1.8.0
--------------
*Released September 3, 2025*

App

- Optimized lasso performance in the :ref:`Map panel <app-map-panel>`
  `#6150 <https://github.com/voxel51/fiftyone/pull/6150>`_
- Introduced a number of point-cloud fixes: point-cloud height shader and
  tooltip hover coordinates account for asset-level transformations, PLY point
  clouds that have vertex normals render with correct shading
  `#6254 <https://github.com/voxel51/fiftyone/pull/6254>`_
- Reduced the need for manual refreshes in the App by disabling the in-memory
  singleton cache in the App server
  `#6161 <https://github.com/voxel51/fiftyone/pull/6161>`_

Plugins

- Added a :ref:`target view utility <operator-target-view>` to the operator
  framework that provides a builtin mechanism for giving users the choice of
  operating on a full dataset, current view, or current selection
  `#6235 <https://github.com/voxel51/fiftyone/pull/6235>`_

Annotation

- Fixed a bug in :ref:`CVAT <cvat-integration>` and IoU utilities handling of
  instance segmentation masks
  `#6274 <https://github.com/voxel51/fiftyone/pull/6274>`_
- Fixed :ref:`CVAT <cvat-integration>` instance segmentation mask resolution
  `#5972 <https://github.com/voxel51/fiftyone/pull/5972>`_
- Fixed an error when loading non-list tag attributes from
  :ref:`CVAT <cvat-integration>`
  `#6094 <https://github.com/voxel51/fiftyone/pull/6094>`_

Model Zoo

- Added 6 SegFormer semantic segmentation models to the
  :ref:`model zoo <model-zoo>` (b0-b5 variants)
  `#6217 <https://github.com/voxel51/fiftyone/pull/6217>`_
- Added OWL-ViT large-patch14 to the :ref:`model zoo <model-zoo>` for
  zero-shot object detection
  `#6196 <https://github.com/voxel51/fiftyone/pull/6196>`_
- Added 5 new D-FINE real-time object detection models to the
  :ref:`model zoo <model-zoo>` (nano through xlarge)
  `#6143 <https://github.com/voxel51/fiftyone/pull/6143>`_
- Added 2 new RT-DETRv2 real-time object detection models to the
  :ref:`model zoo <model-zoo>` (small and medium variants)
  `#6106 <https://github.com/voxel51/fiftyone/pull/6106>`_
- Added OWL-ViT base-patch32 model to the :ref:`model zoo <model-zoo>`
  for zero-shot object detection
  `#6140 <https://github.com/voxel51/fiftyone/pull/6140>`_
- Added 4 new Swin V2 hierarchical transformer models to the
  :ref:`model zoo <model-zoo>` (tiny, small, base, large)
  `#6100 <https://github.com/voxel51/fiftyone/pull/6100>`_
- Added 13 new image classification models to the
  :ref:`model zoo <model-zoo>`: ConvNeXt (tiny, small, base, large,
  xlarge) and EfficientNet (b0-b7)
  `#6084 <https://github.com/voxel51/fiftyone/pull/6084>`_
- Zero-shot HuggingFace models no longer require classes to be set by the user
  when using :meth:`load_zoo_model() <fiftyone.zoo.models.load_zoo_model>`
  `#6159 <https://github.com/voxel51/fiftyone/pull/6159>`_
- All semantic segmentation torch models in the
  :ref:`model zoo <model-zoo>` now support confidence thresholding and
  the class indices start at 1 for segmentation masks
  `#6231 <https://github.com/voxel51/fiftyone/pull/6231>`_
- All models in the :ref:`model zoo <model-zoo>` now have clear,
  user-friendly descriptions that explain what each model does and its intended
  use case, making it easier to find the right model for your task
  `#6184 <https://github.com/voxel51/fiftyone/pull/6184>`_
- Official models in the :ref:`model zoo <model-zoo>` are now
  consistently marked with the `official` tag to help users identify
  authoritative model implementations
  `#6192 <https://github.com/voxel51/fiftyone/pull/6192>`_
- TensorFlow 1.x models in the :ref:`model zoo <model-zoo>` are now
  tagged as `legacy` to indicate they are no longer actively maintained due to
  TF1's deprecation
  `#6187 <https://github.com/voxel51/fiftyone/pull/6187>`_
- YOLO segmentation models in the :ref:`model zoo <model-zoo>` are now
  tagged as `instances` rather than `segmentation` to reflect that they perform
  instance segmentation
  `#6219 <https://github.com/voxel51/fiftyone/pull/6219>`_
- Fixed incorrect file size metadata for the ConvNeXt-XLarge model in the
  :ref:`model zoo <model-zoo>`
  `#6195 <https://github.com/voxel51/fiftyone/pull/6195>`_
- Fixed missing file sizes for ConvNeXt and EfficientNet models in the
  :ref:`model zoo <model-zoo>`, enabling accurate download progress
  tracking and storage requirement validation
  `#6104 <https://github.com/voxel51/fiftyone/pull/6104>`_
- Fixed missing model size information in the
  :ref:`model zoo <model-zoo>` for vit-base-patch16-224-imagenet-torch,
  siglip-base-patch16-224-torch, and group-vit-segmentation-transformer-torch
  models
  `#6175 <https://github.com/voxel51/fiftyone/pull/6175>`_
- Fixed a bug that prevented extracting embeddings from zero-shot transformer
  models
  `#6109 <https://github.com/voxel51/fiftyone/pull/6109>`_
- Fixed issue when computing DINO patch embeddings on patches of size <14
  `#6172 <https://github.com/voxel51/fiftyone/pull/6172>`_

Docs

- Introduced a :ref:`getting started page <getting-started-guides>` organized
  by use case to help users quickly discover guides relevant to their needs
  `#6237 <https://github.com/voxel51/fiftyone/pull/6237>`_
- Added comprehensive :ref:`getting started guides <getting-started-guides>`
  for object detection, medical imaging, model evaluation, self-driving, and
  3D visual AI
  `#5967 <https://github.com/voxel51/fiftyone/pull/5967>`_
- Added the Kapa AI agent widget to the documentation site to assist users with
  AI-powered support
  `#6218 <https://github.com/voxel51/fiftyone/pull/6218>`_
- Added a new example notebook showing how to use DINOv3 from Hugging Face with
  FiftyOne for classification, visual search, and PCA-based foreground
  segmentation
  `#6261 <https://github.com/voxel51/fiftyone/pull/6261>`_

Logging

- Added support for specifying additional debug loggers via configuration or
  environment variable
  `#6220 <https://github.com/voxel51/fiftyone/pull/6220>`_

Deprecations

- FiftyOne no longer supports MongoDB <6. Users running MongoDB 5 or older are
  :ref:`advised to upgrade <deprecation-mongodb-5.0>` their instance
  `#6091 <https://github.com/voxel51/fiftyone/pull/6091>`_,
  `#5984 <https://github.com/voxel51/fiftyone/pull/5984>`_

.. _fiftyone-enterprise-2-10-2:

Voxel51 2.10.2
--------------
*Released Aug 5, 2025*

Includes all updates from :ref:`FiftyOne 1.7.2 <release-notes-v1.7.2>`, plus:

- Fixed security vulnerabilities in `form-data`, `next`, and `@babel/runtime`
  libraries.

.. _release-notes-v1.7.2:

FiftyOne 1.7.2
--------------
*Released Aug 5, 2025*

Core

- Added a new syntax to
  :meth:`set_label_values() <fiftyone.core.collections.SampleCollection.set_label_values>`
  that allows users to provide sample IDs in addition to label IDs for each
  update, for efficiency.
  `#6149 <https://github.com/voxel51/fiftyone/pull/6149>`_
- Added a new syntax to
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  where users can update frame fields by directly providing a mapping from
  frame IDs to values.
  `#6149 <https://github.com/voxel51/fiftyone/pull/6149>`_
- Added a new `fiftyone.utils.data.map_values()` utility that performs the same
  operation as
  :meth:`SampleCollection.map_values() <fiftyone.core.collections.SampleCollection.map_values>`
  but it immediately saves the mapped values to the database rather than creating a view.
  `#6149 <https://github.com/voxel51/fiftyone/pull/6149>`_
- Added support for signed URLs when using GCS impersonated credentials and
  identity pool credentials (WIF). 
  `#658 <https://github.com/voxel51/eta/pull/658>`_

Labels

- Fixed: The builtin `edit_field_values` operator can now safely be applied to
  views that filter label fields.
  `#6149 <https://github.com/voxel51/fiftyone/pull/6149>`_
- Fixed a bug with :ref:`CVAT <cvat-integration>` rotation attribute of 3d
  labels.
  `#6163 <https://github.com/voxel51/fiftyone/pull/6163>`_

App

- Introduced tooltip behavior for PLY files similar to PCD files in
  :ref:`3D visualizer <app-3d-visualizer>`.
  `#6202 <https://github.com/voxel51/fiftyone/pull/6202>`_
- Fixed: PLY point clouds were not always rendering in
  :ref:`3D visualizer <app-3d-visualizer>`.
  `#6202 <https://github.com/voxel51/fiftyone/pull/6202>`_
- Improved top and ego view heuristics in
  :ref:`3D visualizer <app-3d-visualizer>`, improving consistency.
  `#6168 <https://github.com/voxel51/fiftyone/pull/6168>`_
- Fixed a bug where camera `lookAt` wasn't being persisted across navigations.
  `#6168 <https://github.com/voxel51/fiftyone/pull/6168>`_
- Fixed a bug with the crop view of 3D labels.
  `#6168 <https://github.com/voxel51/fiftyone/pull/6168>`_
- Fixed: Image-based video playback now correctly renders segmentation maps
  during playback. `#6165 <https://github.com/voxel51/fiftyone/pull/6165>`_

Model Evaluation

- Display a trophy icon, when applicable, for the compare evaluation summary in
  the "overview" tab of the
  :ref:`Model Evaluation panel <app-model-evaluation-panel>`.
  `#6189 <https://github.com/voxel51/fiftyone/pull/6189>`_
- Fixed: :ref:`Scenario Analysis <app-scenario-analysis>` tab loads for
  segmentation evaluations.
  `#6188 <https://github.com/voxel51/fiftyone/pull/6188>`_

Plugins

- Fixed a bug that caused file inputs to be submitted multiple times.
  `#6164 <https://github.com/voxel51/fiftyone/pull/6164>`_

Zoo

- Fixed `#6156 <https://github.com/voxel51/fiftyone/issues/6156>`_: setting
  classes for zero-shot models in Hugging Face
  :ref:`transformers <huggingface-transformers>` integration is now optional.
  `#6159 <https://github.com/voxel51/fiftyone/pull/6159>`_

Security

- Upgraded `pillow` to mitigate
  `CVE-2025-48379 <https://www.cve.org/CVERecord?id=CVE-2025-48379>`_
  vulnerability. `#6216 <https://github.com/voxel51/fiftyone/pull/6216>`_


.. _fiftyone-enterprise-2-10-1:

Voxel51 2.10.1
--------------
*Released July 21, 2025*

Includes all updates from :ref:`FiftyOne 1.7.1 <release-notes-v1.7.1>`, plus:

- Optimized the :ref:`pinned datasets widget <enterprise-pinned-datasets>`
- Enhanced connection handling for HTTP requests, allowing faster failure and
  more robust retry behavior after a successful connection has been
  established
- Changed the `sizeEstimate` fields on both datasets and dataset snapshots to
  return a float indicating size in megabytes, rather than in bytes
- Fixed an error that could prevent
  :ref:`dataset snapshots <dataset_versioning>` from loading in the App in
  certain contexts

.. _release-notes-v1.7.1:

FiftyOne 1.7.1
--------------
*Released July 21, 2025*

App

- Updated the :ref:`Scenario Analysis <app-scenario-analysis>` summary table to
  correctly interpret and display metrics where a lower value is better, such
  as the "Incorrect" metric
  `#6111 <https://github.com/voxel51/fiftyone/pull/6111>`_
- Improved error handling in :ref:`Scenario Analysis <app-scenario-analysis>`
  when empty subsets are defined
  `#6127 <https://github.com/voxel51/fiftyone/pull/6127>`_
- Added calendar picker support for |DateField| and |DateTimeField| inputs in
  the sidebar
  `#6120 <https://github.com/voxel51/fiftyone/pull/6120>`_
- Polished the sidebar's slider UX to improve how we handle numeric precision
  `#6147 <https://github.com/voxel51/fiftyone/pull/6147>`_
- The :ref:`Embeddings panel <app-embeddings-panel>` now supports
  :ref:`frame patch views <frame-patches-views>`
  `#6129 <https://github.com/voxel51/fiftyone/pull/6129>`_
- Updated :ref:`custom color scheme <dataset-app-config-color-scheme>` to allow
  `color_pool` to be optional
  `#6128 <https://github.com/voxel51/fiftyone/pull/6128>`_
- Fixed an issue where renaming a :ref:`saved workspace <app-workspaces>` would
  create a new workspace instead
  `#6125 <https://github.com/voxel51/fiftyone/pull/6125>`_
- Fixed search results for `label tags` in the sidebar when 
  :ref:`Query Performance <app-optimizing-query-performance>` is disabled 
  `#6095 <https://github.com/voxel51/fiftyone/pull/6095>`_
- Fixed an issue where the `useBrowserStorage` utility would persist an invalid
  `undefined` value in localStorage
  `#6116 <https://github.com/voxel51/fiftyone/pull/6116>`_

Core

- Improved handling of path resolution on Windows machines with multiple drives
  `#6088 <https://github.com/voxel51/fiftyone/pull/6088>`_,
  `#6136 <https://github.com/voxel51/fiftyone/pull/6136>`_
- Fixed a recent regression that prevented calling evaluation methods like
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`
  without providing an `eval_key`
  `#6126 <https://github.com/voxel51/fiftyone/pull/6126>`_
- Added a
  :ref:`deprecation notice for Kubernetes 1.30 <deprecation-kubernetes-1.30>`
  indicating support will end on July 11, 2025 and future releases may not be
  compatible with this version
  `#6132 <https://github.com/voxel51/fiftyone/pull/6132>`_

Zoo

- Improved semantics when performing inference with
  :ref:`Ultralytics models <ultralytics-integration>` and no suitable objects
  were found in an image
  `#6131 <https://github.com/voxel51/fiftyone/pull/6131>`_
- Fixed a bug that prevented applying models to image patches with
  `num_workers>0` on macOS
  `#6138 <https://github.com/voxel51/fiftyone/pull/6138>`_
- Fixed a bug that would prevent extracting embeddings from zero-shot
  transformer models with preprocessing disabled
  `#6122 <https://github.com/voxel51/fiftyone/pull/6122>`_

.. _release-notes-enterprise-v2.10.0:

.. _fiftyone-enterprise-2-10-0:

Voxel51 2.10.0
--------------
*Released July 1, 2025*

Includes all updates from :ref:`FiftyOne 1.7.0 <release-notes-v1.7.0>`, plus:

Management SDK

- Added a
  :ref:`fiftyone.management.orchestrator <enterprise-sdk-orchestrator-management>`
  module to support programmatically managing
  :ref:`orchestrators <enterprise-delegated-orchestrator>`
- Added a :ref:`fiftyone.management.secret <enterprise-sdk-secrets>`
  module to support programmatically managing
  :ref:`secrets <enterprise-secrets>`

CLI

- :ref:`Orchestrators <enterprise-delegated-orchestrator>` can now be managed
  from the command line. Use ``fiftyone orchestrator --help`` to get started

Other

- Optimized executors by skipping the sleep step if there is immediately more
  work to execute
- Introduced settings to enable configuration of the Sanic worker timeout
  threshold (default is 60 seconds)
- Fixed a "not consumed" error that could occur when receiving an OPTIONS
  request with a body
- Fixed an access issue with some temporary datasets that would prevent
  authorized users from accessing them
- Fixed vulnerabilities in `cryptography`, `requests`, and `protobuf` libraries

.. _release-notes-v1.7.0:

FiftyOne 1.7.0
--------------
*Released July 1, 2025*

3D point clouds

- Added support coloring point clouds by
  :ref:`dynamically chosen fields  <app-3d-dynamic-coloring>` in the App's 3D
  visualizer
  `#5973 <https://github.com/voxel51/fiftyone/pull/5973>`_,
  `#5995 <https://github.com/voxel51/fiftyone/pull/5995>`_
- The :ref:`3D visualizer <app-3d-visualizer>` now recognizes point cloud
  intensities stored in an `intensity` field of PCD files
  `#5935 <https://github.com/voxel51/fiftyone/pull/5935>`_
- Added interactive tooltips that appear when hovering over point clouds in the
  :ref:`3D visualizer <app-3d-visualizer>` that show point metadata
  (RGB, intensity, index, position)
  `#5951 <https://github.com/voxel51/fiftyone/pull/5951>`_
- Added support for manipulating the "up" vector dynamically in the App
  `#5935 <https://github.com/voxel51/fiftyone/pull/5935>`_,
  `#6035 <https://github.com/voxel51/fiftyone/pull/6035>`_
- Added configurable ray casting sensitivity to the
  :ref:`3D visualizer <app-3d-visualizer>` for better point selection
  `#5951 <https://github.com/voxel51/fiftyone/pull/5951>`_
- Introduced a new auto-rotate camera option that is persisted across sessions
  `#5951 <https://github.com/voxel51/fiftyone/pull/5951>`_
- Improved point cloud material handling for intensity-based coloring
  `#5951 <https://github.com/voxel51/fiftyone/pull/5951>`_
- Updated the FPS viewer to better support air-gapped deployments
  `#5951 <https://github.com/voxel51/fiftyone/pull/5951>`_
- Fixed an asset shifting artifact that would sometimes appear when loading
  point clouds in the 3D visualizer
  `#5951 <https://github.com/voxel51/fiftyone/pull/5951>`_
- Improved 3D visualization in the grid with enhanced background and overlay
  features
  `#5976 <https://github.com/voxel51/fiftyone/pull/5976>`_

App

- :ref:`Dynamic groups <app-query-performant-stages>` can now be optimized by
  providing the new `order_by_key` parameter
  `#5961 <https://github.com/voxel51/fiftyone/pull/5961>`_
- Optimized performance and resource usage of the sidebar and grid
  `#5842 <https://github.com/voxel51/fiftyone/pull/5842>`_,
  `#6056 <https://github.com/voxel51/fiftyone/pull/6056>`_
- Added a new configuration option for maximum query time
  (defaults to 60 seconds)
  `#5842 <https://github.com/voxel51/fiftyone/pull/5842>`_
- Added manual input fields to set the endpoints of int/float field filters in
  the sidebar
  `#5996 <https://github.com/voxel51/fiftyone/pull/5996>`_
- Fixed a regression from ``fiftyone==1.6.0`` that would cause incorrect query
  results when filtering an object list field by a numeric attribute with a min
  or max value (but not both) in the sidebar
  `#6078 <https://github.com/voxel51/fiftyone/pull/6078>`_
- Improved the layout of the stacked bar charts in the
  :ref:`Scenario Analysis <app-scenario-analysis>` tab
  `#6060 <https://github.com/voxel51/fiftyone/pull/6060>`_
- Fixed a bug that could cause incorrect confusion matrix colorscales in the
  :ref:`Scenario Analysis <app-scenario-analysis>` tab
  `#6057 <https://github.com/voxel51/fiftyone/pull/6057>`_
- Improved handling and displaying of embeddings plot loading errors in the
  :ref:`Embeddings panel <app-embeddings-panel>`
  `#5997 <https://github.com/voxel51/fiftyone/pull/5997>`_,
  `#6077 <https://github.com/voxel51/fiftyone/pull/6077>`_

Core

- FiftyOne will now use multiple workers by default on macOS when applying
  Torch models that support data loaders via methods like
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`
  and
  :meth:`compute_embeddings() <fiftyone.core.collections.SampleCollection.compute_embeddings>`
  `#5939 <https://github.com/voxel51/fiftyone/pull/5939>`_
- Added a :func:`beam_map() <fiftyone.utils.beam.beam_map>` utility that
  demonstrates how to perform parallelized map-reduce operations via
  `Apache Beam <https://beam.apache.org>`_
  `#6063 <https://github.com/voxel51/fiftyone/pull/6063>`_
- Fixed a filename clash bug when exporting multiple nested subdirectories that
  contain matching filenames into a single output directory
  `#6064 <https://github.com/voxel51/fiftyone/pull/6064>`_

Zoo

- Added
  :ref:`group-vit-segmentation-transformer-torch <model-zoo-group-vit-segmentation-transformer-torch>`
  to the model zoo
  `#5924 <https://github.com/voxel51/fiftyone/pull/5924>`_
- Added full support for configuring the confidence threshold of
  :ref:`Ultralytics models <ultralytics-integration>` when running inference
  via
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`
  `#5893 <https://github.com/voxel51/fiftyone/pull/5893>`_
- Clarified how to achieve
  :ref:`batch inference <ultralytics-batch-inference>` with Ultralytics models
  `#5895 <https://github.com/voxel51/fiftyone/pull/5895>`_
- Updated all :ref:`YOLOv5 models <ultralytics-object-detection>` to use
  `ultralytics`
  `#5938 <https://github.com/voxel51/fiftyone/pull/5938>`_
- Fixed a regression from ``fiftyone==1.6.0`` that would prevent
  :ref:`YOLOv8 classification models <ultralytics-image-classification>` from
  loading
  `#6073 <https://github.com/voxel51/fiftyone/pull/6073>`_
- Fixed
  :ref:`centernet-mobilenet-v2-fpn-512-coco-tf2 <model-zoo-centernet-mobilenet-v2-fpn-512-coco-tf2>`
  so that it downloads and loads correctly on all platforms
  `#5977 <https://github.com/voxel51/fiftyone/pull/5977>`_
- Added the missing `sam2` requirement so that all
  :ref:`SAM 2 <model-zoo-segment-anything-2-hiera-base-plus-image-torch>`
  and
  :ref:`SAM 2.1 <model-zoo-segment-anything-2.1-hiera-base-plus-image-torch>`
  models now load out-of-the-box
  `#5920 <https://github.com/voxel51/fiftyone/pull/5920>`_
- Improved the warning messages generated by
  :ref:`Transformers models <huggingface-transformers>` to provide clearer
  guidance on handling class conflicts
  `#5913 <https://github.com/voxel51/fiftyone/pull/5913>`_
- Corrected the `size_bytes` metadata for a variety of zoo models
  `#5936 <https://github.com/voxel51/fiftyone/pull/5936>`_,
  `#5919 <https://github.com/voxel51/fiftyone/pull/5919>`_,
  `#5950 <https://github.com/voxel51/fiftyone/pull/5950>`_,
  `#5898 <https://github.com/voxel51/fiftyone/pull/5898>`_

.. _release-notes-enterprise-v2.9.1:

.. _fiftyone-enterprise-2-9-1:

Voxel51 2.9.1
-------------
*Released June 24, 2025*

Includes all updates from :ref:`FiftyOne 1.6.0 <release-notes-v1.6.0>`, plus:

- All builtin delegated operations triggered from the App, such as
  :ref:`evaluating models <app-model-evaluation-panel>`, generating
  :ref:`embedding visualizations <app-embeddings-panel>`, and
  :ref:`data qualitiy <data-quality>` scans, now automatically
  :ref:`report their progress <enterprise-runs-monitoring-progress>` every
  10 seconds during execution
- All delegated operations triggered from the App by
  `core plugins <https://github.com/voxel51/fiftyone-plugins?tab=readme-ov-file#core-plugins>`_
  now automatically
  :ref:`report their progress <enterprise-runs-monitoring-progress>` every
  10 seconds during execution
- Removed spurious log messages when resolving database secrets during plugin
  execution
- Fixed an API connection error with `websocket-client<1.7`
- Fixed support for chunked cookies (cookies larger than 4kb)
- Fixed a bug in executing delegated operators that occurred because of a
  missing `request_token`
- Fixed a bug in the :ref:`Data Quality Panel <data-quality>` when an expected
  field is deleted
- Fixed vulnerabilities in `prismjs`, `jinja2`, and `@babel`
- Kubernetes 1.29 transitioned to end-of-life effective February of 2025, so
  in accordance with our
  :ref:`deprecation schedule <deprecation-kubernetes-1.29>`, Voxel51
  2.9 and later might not be compatible with it

.. _release-notes-v1.6.0:

FiftyOne 1.6.0
--------------
*Released June 24, 2025*

News

- Added :ref:`Scenario Analysis <app-scenario-analysis>` to the Model
  Evaluation panel, allowing you to deep dive into the behavior of your models
  in different scenarios of interest
  `#5626 <https://github.com/voxel51/fiftyone/pull/5626>`_

App

- All fields added when performing :ref:`model evaluations <evaluating-models>`
  are now automatically added to a :ref:`sidebar group <app-sidebar-groups>`
  with name `eval_key` by default
  `#5725 <https://github.com/voxel51/fiftyone/pull/5725>`_
- The current state of the
  :ref:`Model Evaluation panel <app-model-evaluation-panel>` is now persisted
  when you refresh the App
  `#6031 <https://github.com/voxel51/fiftyone/pull/6031>`_
- Added support for displaying only specific classes of interest in confusion
  matrices in the Model Evaluation panel
  `#6031 <https://github.com/voxel51/fiftyone/pull/6031>`_
- Upgraded the builtin `delete_selected_labels` operator to support deleting
  some/all labels in selected samples in the App
  `#5956 <https://github.com/voxel51/fiftyone/pull/5956>`_
- Improved stability when rendering objects with
  :ref:`instance IDs <app-linking-labels>`
  `#5944 <https://github.com/voxel51/fiftyone/pull/5944>`_
- Standardized hover and selection states across detection, keypoint, and
  polyline overlays
  `#5902 <https://github.com/voxel51/fiftyone/pull/5902>`_
- Fixed handling of indexes for dynamic embedded fields that are not declared
  in the dataset's schema
  `#5965 <https://github.com/voxel51/fiftyone/pull/5965>`_
- Fixed unwanted index creation for grid sorting when a compound index already
  applies
  `#5900 <https://github.com/voxel51/fiftyone/pull/5900>`_

Core

- Added a
  :attr:`Dataset.last_deletion_at <fiftyone.core.dataset.Dataset.last_deletion_at>`
  property that is :ref:`automatically updated <builtin-datetime-fields>` when
  samples are deleted
  `#5853 <https://github.com/voxel51/fiftyone/pull/5853>`_
- :attr:`Dataset.last_modified_at <fiftyone.core.dataset.Dataset.last_modified_at>`
  is no longer :ref:`automatically updated <builtin-datetime-fields>` when
  samples are deleted
  `#5853 <https://github.com/voxel51/fiftyone/pull/5853>`_
- Custom indexes are now automatically preserved when calling
  :meth:`reload() <fiftyone.core.view.DatasetView.reload()>` on generated views
  `#5955 <https://github.com/voxel51/fiftyone/pull/5955>`_
- Custom indexes are no longer included by default when cloning views
  `#5955 <https://github.com/voxel51/fiftyone/pull/5955>`_
- Added an `include_indexes` parameter to
  :meth:`clone() <fiftyone.core.dataset.Dataset.clone>`,
  :meth:`to_patches() <fiftyone.core.collections.SampleCollection.to_patches>`,
  :meth:`to_frames() <fiftyone.core.collections.SampleCollection.to_frames>`,
  and
  :meth:`to_clips() <fiftyone.core.collections.SampleCollection.to_clips>`
  that allows for manually controlling what indexes are created on cloned
  datasets and generated views
  `#5955 <https://github.com/voxel51/fiftyone/pull/5955>`_
- Added `instance_ids` arguments to
  :meth:`select_labels() <fiftyone.core.collections.SampleCollection.select_labels>`,
  :meth:`match_labels() <fiftyone.core.collections.SampleCollection.match_labels>`,
  :meth:`exclude_labels() <fiftyone.core.collections.SampleCollection.exclude_labels>`, and
  :meth:`delete_labels() <fiftyone.core.dataset.Dataset.delete_labels>`
  `#5918 <https://github.com/voxel51/fiftyone/pull/5918>`_
- Added an
  :func:`index_to_instance() <fiftyone.utils.labels.index_to_instance>`
  utility for converting old-style `index` properties to
  :ref:`instances <app-linking-labels>`
  `#5918 <https://github.com/voxel51/fiftyone/pull/5918>`_
- Added a new `merge_embedded_docs=True` option to
  :meth:`merge_sample() <fiftyone.core.dataset.Dataset.merge_sample>` and
  :meth:`merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>` that
  causes the attributes of embedded documents to be merged individually, rather
  than as a single "value"
  `#5704 <https://github.com/voxel51/fiftyone/pull/5704>`_
- Added support for passing `output_dir` to
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`
  to store instance segmentation masks on disk rather than in the database
  `#5953 <https://github.com/voxel51/fiftyone/pull/5953>`_
- Optimized label deletion on generated views
  `#5956 <https://github.com/voxel51/fiftyone/pull/5956>`_
- Enhanced
  :meth:`update_samples() <fiftyone.core.collections.SampleCollection.update_samples>`
  by automatically reflecting schema changes that are performed via its
  subprocess workers
  `#5957 <https://github.com/voxel51/fiftyone/pull/5957>`_
- Fixed a bug when using `[]` notation to unwind a terminal list field in
  :meth:`values() <fiftyone.core.collections.SampleCollection.values>`
  aggregations
  `#5941 <https://github.com/voxel51/fiftyone/pull/5941>`_
- Fixed compound key :ref:`groups <view-groups>` when `order_by` is provided to
  :meth:`group_by() <fiftyone.core.collections.SampleCollection.group_by>`
  `#5867 <https://github.com/voxel51/fiftyone/pull/5867>`_
- Fixed a bug where
  :meth:`histogram_values() <fiftyone.core.collections.SampleCollection.histogram_values>`
  would raise an error when processing datetime fields that contain a very
  small range of values
  `#5971 <https://github.com/voxel51/fiftyone/pull/5971>`_
- Fixed a bug with
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  when setting frame fields via dict syntax where not all frame numbers are
  present
  `#5918 <https://github.com/voxel51/fiftyone/pull/5918>`_
- Fixed `#5921 <https://github.com/voxel51/fiftyone/pull/5921>`_, which would
  previously cause runtime errors when using |GroupDatasetImporter| instances
  that declare `has_sample_field_schema=True`
  `#5926 <https://github.com/voxel51/fiftyone/pull/5926>`_
- Fixed a bug where confidence was not applied to
  |Keypoint| instances correctly in
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`
  and
  :meth:`add_labels() <fiftyone.core.sample.Sample.add_labels>`
  `#5894 <https://github.com/voxel51/fiftyone/pull/5894>`_
- Added an
  :meth:`apply_confidence_threshold() <fiftyone.core.labels.Keypoint.apply_confidence_threshold>`
  method that permanently deletes all keypoints below the provided threshold
  `#5894 <https://github.com/voxel51/fiftyone/pull/5894>`_
- Enhanced analytics by including FiftyOne in the Databricks user agent when
  possible
  `#5708 <https://github.com/voxel51/fiftyone/pull/5708>`_

Plugins

- Added
  :meth:`ctx.active_fields <fiftyone.operators.executor.ExecutionContext.active_fields>`
  and
  :meth:`ctx.ops.clear_active_fields() <fiftyone.operators.operations.Operations.clear_active_fields>`
  to the operator execution context, allowing operators to get and set the
  currently active fields in the App sidebar
  `#5952 <https://github.com/voxel51/fiftyone/pull/5952>`_
- Added
  :meth:`resolve_run_name() <fiftyone.operators.Operator.resolve_run_name>`,
  allowing operators to dynamically resolve their run name from the current
  execution context
  `#5916 <https://github.com/voxel51/fiftyone/pull/5916>`_
- Gracefully continue when
  :meth:`ctx.set_progress() <fiftyone.operators.executor.ExecutionContext.set_progress>`
  fails during operator execution to prevent things like intermittent network
  errors from killing otherwise functional long-running operations
  `#5974 <https://github.com/voxel51/fiftyone/pull/5974>`_
- Fixed a bug where passing a
  :ref:`progress callback <operator-reporting-progress>` to a delegated
  operation would fail to report its progress
  `#5974 <https://github.com/voxel51/fiftyone/pull/5974>`_

Zoo

- Formalized and officially documented the
  :meth:`to_torch() <fiftyone.core.collections.SampleCollection.to_torch>`
  interface for optimized model inference
  `#5711 <https://github.com/voxel51/fiftyone/pull/5711>`_
- All inference with
  :class:`TorchImageModel <fiftyone.utils.torch.TorchImageModel>` instances now
  uses :meth:`to_torch() <fiftyone.core.collections.SampleCollection.to_torch>`
  `#5711 <https://github.com/voxel51/fiftyone/pull/5711>`_
- Converted all :ref:`Ultralytics <ultralytics-integration>` and
  :ref:`Hugging Face Transformers <huggingface-transformers>` models in the zoo
  to :class:`TorchImageModel <fiftyone.utils.torch.TorchImageModel>` format so
  that they can leverage performance improvements offered by
  :meth:`to_torch() <fiftyone.core.collections.SampleCollection.to_torch>`
  `#5729 <https://github.com/voxel51/fiftyone/pull/5729>`_,
  `#5761 <https://github.com/voxel51/fiftyone/pull/5761>`_
- Added support for batch inference with
  :ref:`Ultralytics models <ultralytics-integration>`
  `#5836 <https://github.com/voxel51/fiftyone/pull/5836>`_
- Torch models can now provide custom collate functions via the new
  :meth:`collate_fn <fiftyone.core.models.TorchModelMixin.collate_fn>` method
  `#5834 <https://github.com/voxel51/fiftyone/pull/5834>`_

Annotation

- Added support for :ref:`CVAT v2.31.0 <cvat-integration>` servers
  `#5885 <https://github.com/voxel51/fiftyone/pull/5885>`_
- Fixed an issue with duplicate filenames when uploading data to
  :ref:`CVAT <cvat-integration>`
  `#5927 <https://github.com/voxel51/fiftyone/pull/5927>`_

Docs

- Added a top-level :ref:`Importing data into FiftyOne <importing-datasets>`
  page that consolidates all information related to importing data into a
  single location
  `#5933 <https://github.com/voxel51/fiftyone/pull/5933>`_
- Added a :ref:`new section <app-persistent-selections>` to the user guide
  explaining how persistent selections of samples and labels work in the App
  `#5959 <https://github.com/voxel51/fiftyone/pull/5959>`_

.. _fiftyone-enterprise-2-8-2:

Voxel51 2.8.2
-------------
*Released May 9, 2025*

Includes all updates from :ref:`FiftyOne 1.5.2 <release-notes-v1.5.2>`

.. _release-notes-v1.5.2:

FiftyOne 1.5.2
--------------
*Released May 9, 2025*

Core

- Fixed a bug where the system would sometimes detect a multiprocess
  environment incorrectly.
  `#5884 <https://github.com/voxel51/fiftyone/pull/5884>`_

.. _fiftyone-enterprise-2-8-1:

Voxel51 2.8.1
-------------
*Released May 8, 2025*

Includes all updates from :ref:`FiftyOne 1.5.1 <release-notes-v1.5.1>`

.. _release-notes-v1.5.1:

FiftyOne 1.5.1
--------------
*Released May 8, 2025*

App

- Fixed a bug with plot interactivity in the
  :ref:`Model Evaluation panel <app-model-evaluation-panel>`
  `#5844 <https://github.com/voxel51/fiftyone/pull/5844>`_
- Fixed a bug where certain modal sidebar queries would error
  `#5848 <https://github.com/voxel51/fiftyone/pull/5848>`_
- Fixed a bug which caused some SVG icons to not render correctly in deployed
  environments
  `#5849 <https://github.com/voxel51/fiftyone/pull/5849>`_
- Fixed a bug which resulted in the UI displaying a stale set of saved views
  `#5858 <https://github.com/voxel51/fiftyone/pull/5858>`_

Brain

- Fixed a bug when passing a custom non-sklearn `similarity_index` to
  :func:`compute_uniqueness() <fiftyone.brain.compute_uniqueness>`
  `#254 <https://github.com/voxel51/fiftyone-brain/pull/254>`_

Core

- Ensure that read access to the `admin` database is not required in order to
  use FiftyOne
  `#5872 <https://github.com/voxel51/fiftyone/pull/5872>`_
- The :ref:`fiftyone migrate --all <cli-fiftyone-migrate>` command now includes
  private datasets like patches, frames, and clips
  `#5868 <https://github.com/voxel51/fiftyone/pull/5868>`_
- Fixed `#5852 <https://github.com/voxel51/fiftyone/issues/5852>`_ by upgrading
  strawberry-graphql library 
  `#5855 <https://github.com/voxel51/fiftyone/pull/5855>`_

Docs

- Added a docs warning and raises an error when attempting to use the
  :ref:`CVAT integration <cvat-integration>` with a CVAT server > 2.30
  `#5857 <https://github.com/voxel51/fiftyone/pull/5857>`_

.. _release-notes-enterprise-v2.8.0:

.. _fiftyone-enterprise-2-8-0:

Voxel51 2.8.0
-------------
*Released May 2, 2025*

Includes all updates from :ref:`FiftyOne 1.5.0 <release-notes-v1.5.0>`, plus:

- Optimized API performance by enabling
  :ref:`compression and byte-encoding <enterprise-api-connection>`
- Optimized plugin response times by using the Management API as the source of
  truth instead of the filesystem
- Added support for local log file streaming for
  :ref:`delegated operations <enterprise-delegated-operations>`
- Added a warning dialog about role re-upgrade limitations before admins
  downgrade users
- Enabled override of the API batcher via the `override_api_dynamic_batching`
  config setting
- Enabled use of local directories when configuring the log storage location
  for delegated operations
- Introduced FiftyOne versions for Sanic configuration variables, and increased
  default values for keep-alive, request-timeout, response-timeout,
  websocket-max-size, and websocket-ping-timeout
- Fixed a concurrency issue that could previously cause errors such as
  `KeyError: 's3'` during long-running operations like
  :ref:`downloading media <enterprise-cloud-media-python>` that need to refresh
  cloud credentials mid-operation
- Fixed a misleading message during snapshot creation. Message now makes clear
  the snapshot may still be in progress of being created
- Fixed a bug where certain transient 5xx errors were not being correctly
  retried
- Fixed a bug where users with read-only access were unable to load a saved
  view from a snapshot
- Fixed a bug where the dataset access page UI displayed No Access instead of
  the accurate value

.. _release-notes-v1.5.0:

FiftyOne 1.5.0
--------------
*Released May 2, 2025*

App

- Optimized the performance of the sidebar when interacting with dropdowns and
  other field inputs by leveraging indexes when possible and otherwise showing
  :ref:`partial scan results <app-unindexed-sidebar-results>`
  `#5732 <https://github.com/voxel51/fiftyone/pull/5732>`_
- The sidebar can now make use of
  :ref:`compound indexes <app-compound-indexes-for-query-performance>` to
  support multiple filters on massive datasets
  `#5732 <https://github.com/voxel51/fiftyone/pull/5732>`_
- Optimized the performance of the builtin
  :ref:`sort by similarity <app-similarity>` action by removing unnecessary
  duplicate queries when scrolling/bookmarking
  `#5757 <https://github.com/voxel51/fiftyone/pull/5757>`_
- Added a `Sort by` input field to the upper right of the grid
  `#5732 <https://github.com/voxel51/fiftyone/pull/5732>`_
- Added support for linking objects across
  :ref:`group slices <linking-labels-across-slices>` and
  :ref:`video frames <linking-labels-across-frames>` via the new |Instance|
  class
  `#5577 <https://github.com/voxel51/fiftyone/pull/5577>`_
- Added new :ref:`on-hover and shift+click <app-linking-labels>` interactions
  for objects that use the new |Instance| class to represent correspondence
  across group slices and video frames
  `#5577 <https://github.com/voxel51/fiftyone/pull/5577>`_
- Optimized :ref:`Map panel <app-map-panel>` loading and rendering
  `#5775 <https://github.com/voxel51/fiftyone/pull/5775>`_,
  `#5794 <https://github.com/voxel51/fiftyone/pull/5794>`_
- Fixed `#5327 <https://github.com/voxel51/fiftyone/issues/5327>`_
  improving user experience when tagging
  `#5638 <https://github.com/voxel51/fiftyone/pull/5638>`_
- Fixed a z-order issue that would block some clicks in the
  :ref:`Embeddings panel <app-embeddings-panel>`
  `#5627 <https://github.com/voxel51/fiftyone/pull/5627>`_
- Fixed `edit_field_values` operator when values are missing from some samples
  `#5662 <https://github.com/voxel51/fiftyone/pull/5662>`_

Plugins

- Added a new :ref:`execution_cache <panel-execution-cache>` decorator for
  caching intermediate results of dynamic operators and panels
  `#5680 <https://github.com/voxel51/fiftyone/pull/5680>`_
- Added a new `residency` parameter to
  :func:`@execution_cache <fiftyone.operators.cache.execution_cache>`, enabling
  `transient`, `ephemeral`, or `hybrid` caching strategies with optional
  in-memory cache size limits and automatic LRU eviction
  `#5736 <https://github.com/voxel51/fiftyone/pull/5736>`_
- Added 
  :attr:`ctx.prompt_id <fiftyone.operators.executor.ExecutionContext.prompt_id>`
  to the execution context
  `#5678 <https://github.com/voxel51/fiftyone/pull/5678>`_
- Added 
  :attr:`ctx.operator_uri <fiftyone.operators.executor.ExecutionContext.operator_uri>`
  to the execution context
  `#5678 <https://github.com/voxel51/fiftyone/pull/5678>`_
- Added a new `policy` param for creating
  :class:`ExecutionStore <fiftyone.operators.store.ExecutionStore>` items with
  explicit eviction policies
  `#5679 <https://github.com/voxel51/fiftyone/pull/5679>`_

Core

- Introduced :ref:`map_samples() <map-operations>` and
  :ref:`update_samples() <updating-samples>` methods that enable efficient,
  parallelized sample iteration and modification. These methods provide
  significant performance improvements for large datasets and include flexible
  options for batching, parallelization, and progress monitoring
  `#5642 <https://github.com/voxel51/fiftyone/pull/5642>`_
- Added support for creating samples with
  :ref:`arbitrary media types <dataset-media-type>`
  `#5506 <https://github.com/voxel51/fiftyone/pull/5506>`_
- Optimized the content size batcher to account for compressed or encoded
  payloads
  `#5740 <https://github.com/voxel51/fiftyone/pull/5740>`_
- Optimized frame lookups to be as late as possible in aggregation pipelines
  `#5705 <https://github.com/voxel51/fiftyone/pull/5705>`_
- Optimized
  :meth:`values() <fiftyone.core.collections.SampleCollection.values>`
  when retrieving an indexed field value in specific cases
  `#5743 <https://github.com/voxel51/fiftyone/pull/5743>`_
- :attr:`Dataset.last_modified_at <fiftyone.core.dataset.Dataset.last_modified_at>`
  is now automatically updated when samples are deleted
  `#5723 <https://github.com/voxel51/fiftyone/pull/5723>`_
- The `last_modified_at` field of |Sample| objects is now automatically updated
  when frames are deleted
  `#5723 <https://github.com/voxel51/fiftyone/pull/5723>`_
- Optimized
  :meth:`split_labels() <fiftyone.core.collections.SampleCollection.split_labels>`
  and
  :meth:`delete_labels(view=view) <fiftyone.core.dataset.Dataset.delete_labels>`
  by using per-sample update operations rather than requiring full collection
  scans
  `#5730 <https://github.com/voxel51/fiftyone/pull/5730>`_
- Optimized :ref:`save contexts <save-contexts>` to use a more optimal batching
  strategy
  `#5747 <https://github.com/voxel51/fiftyone/pull/5747>`_
- Optimized the performance of :ref:`similarity queries <brain-similarity>` on
  full indexes
  `#209 <https://github.com/voxel51/fiftyone-brain/pull/209>`_
- Added support for similarity queries on filtered views via the
  :ref:`MongoDB backend <mongodb-integration>`
  `#248 <https://github.com/voxel51/fiftyone-brain/pull/248>`_
- Added an optional `generator=True` parameter to methods like
  :meth:`add_samples() <fiftyone.core.dataset.Dataset.add_samples>` that yields
  control to the caller after each batch of samples is added
  `#5666 <https://github.com/voxel51/fiftyone/pull/5666>`_
- Added support for automatically declaring new embedded document fields when
  setting sample fields
  `#5785 <https://github.com/voxel51/fiftyone/pull/5785>`_
- Added support for listing schemas without traversing embedded list
  fields by introducing `subfield` and `unwind` parameters to
  :meth:`get_field_schema() <fiftyone.core.collections.SampleCollection.get_field_schema>`
  `#5663 <https://github.com/voxel51/fiftyone/pull/5663>`_
- Fixed a bug that would cause spurious warnings when calling
  :meth:`rename_evaluation() <fiftyone.core.collections.SampleCollection.rename_evaluation>`
  on an evaluation run with
  :ref:`custom metrics <custom-evaluation-metrics>`
  `#5724 <https://github.com/voxel51/fiftyone/pull/5724>`_
- Fixed `#5335 <https://github.com/voxel51/fiftyone/issues/5335>`_
  which was causing false positives in
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`
  when `classwise=False`
  `#5697 <https://github.com/voxel51/fiftyone/pull/5697>`_
- Fixed a "BSON too large" error that would previously occur when deleting a
  sufficiently long list of IDs via
  :meth:`delete_labels(ids=ids) <fiftyone.core.dataset.Dataset.delete_labels>`
  `#5730 <https://github.com/voxel51/fiftyone/pull/5730>`_
- Fixed a bug where default dataset name generation could result in a collision
  `#5759 <https://github.com/voxel51/fiftyone/pull/5759>`_
- Fixed vulnerabilities in `setuptools` and CVE-2025-22151 in
  `strawberry-graphql`
  `#5719 <https://github.com/voxel51/fiftyone/pull/5719>`_,
  `#5735 <https://github.com/voxel51/fiftyone/pull/5735>`_

Zoo

- Added :ref:`YOLOE <model-zoo-yoloev8s-seg-torch>` instance segmentation
  models to the Model Zoo
  `#5712 <https://github.com/voxel51/fiftyone/pull/5712>`_
- Optimized
  :class:`FiftyOneTorchDataset <fiftyone.utils.torch.FiftyOneTorchDataset>` to
  speed up model inference
  `#5703 <https://github.com/voxel51/fiftyone/pull/5703>`_

Database

- FiftyOne now :ref:`automatically manages <upgrading-fiftyone>` the feature
  compatibility version of FiftyOne-managed MongoDB instances
  `#5639 <https://github.com/voxel51/fiftyone/pull/5639>`_
- Added support for enabling
  :ref:`MongoDB network compression <mongodb-network-compression>`
  `#5693 <https://github.com/voxel51/fiftyone/pull/5693>`_
- Improved performance of :ref:`fiftyone migrate --info <cli-fiftyone-migrate>`
  `#5672 <https://github.com/voxel51/fiftyone/pull/5672>`_
- Raised the minimum MongoDB version from 4.4 to 5.0 in accordance with our
  :ref:`deprecation schedule <deprecation-mongodb-4.4>`. FiftyOne will now
  raise exceptions if the MongoDB version is lower than 5.0 unless
  :ref:`database validation is disabled <using-a-different-mongodb-version>`
  `#5682 <https://github.com/voxel51/fiftyone/pull/5682>`_

.. _fiftyone-enterprise-2-7-2:

Voxel51 2.7.2
-------------
*Released April 4, 2025*

Includes all updates from :ref:`FiftyOne 1.4.1 <release-notes-v1.4.1>`

.. _release-notes-v1.4.1:

FiftyOne 1.4.1
--------------
*Released April 4, 2025*

App

- Fixed rendering of samples in the App that are missing a label tags list
  `#5686 <https://github.com/voxel51/fiftyone/pull/5686>`_
- Fixed built-in sort by similarity for patches views
  `#5685 <https://github.com/voxel51/fiftyone/pull/5685>`_
- Enabled sample tagging in the modal when a selection is present regardless of
  sidebar filters `#5684 <https://github.com/voxel51/fiftyone/pull/5684>`_
- Fixed tagging in the modal for video samples
  `#5683 <https://github.com/voxel51/fiftyone/pull/5683>`_
- Fixed label tags filtering in the
  :ref:`Query Performance <app-optimizing-query-performance>` sidebar
  `#5675 <https://github.com/voxel51/fiftyone/pull/5675>`_
- Fixed bug when entering invalid id into sidebar id filter
  `#5655 <https://github.com/voxel51/fiftyone/pull/5655>`_


.. _fiftyone-enterprise-2-7-1:

Voxel51 2.7.1
-------------
*Released March 24, 2025*

- Fixed the 
  `CVE-2025-29927 <https://github.com/advisories/GHSA-f82v-jwr5-mffw>`_
  vulnerability related to next.js

.. _release-notes-enterprise-v2.7.0:

.. _fiftyone-enterprise-2-7-0:

Voxel51 2.7.0
-------------
*Released March 21, 2025*

Includes all updates from :ref:`FiftyOne 1.4.0 <release-notes-v1.4.0>`, plus:

- Renamed FiftyOne Teams to FiftyOne Enterprise (now Voxel51)
- Expanded functionality of the :ref:`Runs page <enterprise-runs-page>`,
  including providing Admins a view of
  :ref:`delegated operations <enterprise-delegated-operations>` 
  across all datasets and users, and adding support for viewing and downloading
  logs in a new :ref:`Logs tab <enterprise-run-page-logs>`
- Added support for adding
  :ref:`spatial indexes <brain-optimizing-lassoing-performance>` when creating
  visualizations via the :ref:`Embeddings panel <app-embeddings-panel>` to
  optimize lasso performance
- Added a new builtin ``manage_visualization_indexes`` operator for
  adding/removing
  :ref:`spatial indexes <brain-optimizing-lassoing-performance>` to existing
  visualization results from the App
- Added support for selecting embedded fields in the
  :ref:`Embeddings panel <app-embeddings-panel>` and
  :ref:`Model Evaluation panel <app-model-evaluation-panel>`
- Added a new ``cloud_storage_id`` argument to the
  :ref:`CVAT integration <cvat-integration>` to specify the ID of the cloud
  storage to use for the CVAT tasks that are created
- Added configurable connect and read timeouts for the API client
- Added support for filepath aliases/prefixes when using per-user
  cloud credentials
- Added support for 3D media to per-user cloud credentials
- Optimized the :ref:`Data Quality Panel <data-quality>` when loading
  large datasets
- Optimized streaming API responses
- Improved error messages related to license files and compliance
- Security fixes for vitest, nanoid, dompurify, setuptools, and axios
- Fixed a bug where using the :ref:`Query Performance Panel <query-performance>`
  to create an index could result in an error message
- Fixed a bug that allowed users to accidentally exceed license limits
  when auto-join was enabled
- Fixed a bug where, in certain cases, the system would incorrectly
  retry ``insert_many`` operations

.. _release-notes-v1.4.0:

FiftyOne 1.4.0
--------------
*Released March 21, 2025*

App

- Improved grid performance by only rendering labels when they are actually
  visible and hiding dense label fields like :ref:`heatmaps <heatmaps>` and
  :ref:`semantic segmentations <semantic-segmentation>` by default
  `#5356 <https://github.com/voxel51/fiftyone/pull/5356>`_
- Added support for configuring the
  :ref:`default visibility <app-fields-sidebar>` of fields
  `#5356 <https://github.com/voxel51/fiftyone/pull/5356>`_
- Improved performance and stability of the grid by explicitly
  managing memory usage of the grid cache and allowing users to
  set the memory limit of that cache
  `#5214 <https://github.com/voxel51/fiftyone/pull/5214>`_,
  `#5548 <https://github.com/voxel51/fiftyone/pull/5548>`_
- Improved buffering behavior, particularly for longer videos
  `#5515 <https://github.com/voxel51/fiftyone/pull/5515>`_
- :ref:`Query Performance <app-optimizing-query-performance>` mode now supports
  views that select/exclude slices of group datasets
  `#5428 <https://github.com/voxel51/fiftyone/pull/5428>`_,
  `#5460 <https://github.com/voxel51/fiftyone/pull/5460>`_
- Improved performance of sample field filtering on large video
  samples in the grid
  `#5450 <https://github.com/voxel51/fiftyone/pull/5450>`_
- Optimized sidebar counts when
  :ref:`Query Performance <app-optimizing-query-performance>` is enabled
  `#5538 <https://github.com/voxel51/fiftyone/pull/5538>`_
- Removed an inapplicable sidebar sorting option from the settings menu when
  :ref:`Query Performance <app-optimizing-query-performance>` is enabled
  `#5531 <https://github.com/voxel51/fiftyone/pull/5531>`_
- Fixed hard errors related to invalid ID searches in the sidebar
  `#5415 <https://github.com/voxel51/fiftyone/pull/5415>`_
- Fixed a mask rendering bug related to missing MIME type
  `#5419 <https://github.com/voxel51/fiftyone/pull/5419>`_
- Fixed a bug where :meth:`session.wait() <fiftyone.core.session.Session.wait>`
  would prematurely exit while App windows remained open
  `#5437 <https://github.com/voxel51/fiftyone/pull/5437>`_
- Fixed a bug when animating frame sequences with 0 or 1 frames
  `#5442 <https://github.com/voxel51/fiftyone/pull/5442>`_
- Fixed a bug where color schemes may not correctly reset when switching datasets
  `#5485 <https://github.com/voxel51/fiftyone/pull/5485>`_
- Fixed sample updates after tagging in the modal
  `#5514 <https://github.com/voxel51/fiftyone/pull/5514>`_
- Fixed a data formatting bug in
  :attr:`Session.selected_labels <fiftyone.core.session.Session.selected_labels>`
  `#5533 <https://github.com/voxel51/fiftyone/pull/5533>`_
- Fixed a bug when deleting :ref:`custom workspaces <app-workspaces>`
  `#5590 <https://github.com/voxel51/fiftyone/pull/5590>`_

Embeddings Panel

- Added support for adding
  :ref:`spatial indexes <brain-optimizing-lassoing-performance>` to embeddings
  visualizations to optimize lasso performance when using the
  :ref:`Embeddings panel <app-embeddings-panel>`
  `#5500 <https://github.com/voxel51/fiftyone/pull/5500>`_,
  `#5534 <https://github.com/voxel51/fiftyone/pull/5534>`_,
  `#5539 <https://github.com/voxel51/fiftyone/pull/5539>`_

Model Evaluation Panel

- Users can now rename and delete evaluations from the
  :ref:`Model Evaluation panel <app-model-evaluation-panel>`
  `#5553 <https://github.com/voxel51/fiftyone/pull/5553>`_,
  `#5559 <https://github.com/voxel51/fiftyone/pull/5559>`_
- Evaluation types are now clearly indicated
  `#5509 <https://github.com/voxel51/fiftyone/pull/5509>`_
- Model comparisons are now restricted to evaluation runs of compatible types
  `#5541 <https://github.com/voxel51/fiftyone/pull/5541>`_
- Custom metrics can now be added to existing evaluations via a new
  :meth:`results.add_custom_metrics() <fiftyone.utils.eval.base.BaseEvaluationResults.add_custom_metrics>`
  method
  `#5436 <https://github.com/voxel51/fiftyone/pull/5436>`_
- Fixed a bug when rendering performance charts for semantic segmentations with
  no provided mask targets
  `#5504 <https://github.com/voxel51/fiftyone/pull/5504>`_

Core

- Relaxed SDK <> database compatibility to allow connections when both are
  within the same major version, starting from this release
  `#5581 <https://github.com/voxel51/fiftyone/pull/5581>`_
- Added a
  :meth:`map_values() <fiftyone.core.collections.SampleCollection.map_values>`
  view stage that generalizes
  :meth:`map_labels() <fiftyone.core.collections.SampleCollection.map_labels>`
  to any field or embedded field
- Added a builtin `edit_field_values` operator that allows for bulk editing
  field values from the App
- :meth:`ViewExpression.map_values(mapping) <fiftyone.core.expressions.ViewExpression.map_values>`
  now supports mapping dicts with None keys
  `#5561 <https://github.com/voxel51/fiftyone/pull/5561>`_
- Added a :meth:`to_torch() <fiftyone.core.collections.SampleCollection.to_torch>`
  method for converting FiftyOne datasets into Torch Datasets
  `#5321 <https://github.com/voxel51/fiftyone/pull/5321>`_
- Added a
  :meth:`select_group_slices(..., flat=False) <fiftyone.core.collections.SampleCollection.select_group_slices>`
  syntax for selecting group slices without flattening
  `#5198 <https://github.com/voxel51/fiftyone/pull/5198>`_
- Added an
  :meth:`exclude_group_slices() <fiftyone.core.collections.SampleCollection.exclude_group_slices>`
  method for excluding group slices
  `#5198 <https://github.com/voxel51/fiftyone/pull/5198>`_
- Optimized
  :meth:`compute_metadata() <fiftyone.core.collections.SampleCollection.compute_metadata>`
  for PNGs
  `#5564 <https://github.com/voxel51/fiftyone/pull/5564>`_
- Added a :func:`binarize_instances() <fiftyone.utils.labels.binarize_instances>`
  utility for converting instance segmentation masks in ``[0, 255]`` into
  binary instance masks
  `#5516 <https://github.com/voxel51/fiftyone/pull/5516>`_
- Updated the runs interface to correctly record when runs are performed on
  full datasets
  `#5519 <https://github.com/voxel51/fiftyone/pull/5519>`_
- Added support for list values to
  :meth:`deserialize_value() <fiftyone.core.odm.deserialize_value>`
- Added support for setting nested list attributes directly via
  `Sample.__setitem__`
  `#5582 <https://github.com/voxel51/fiftyone/pull/5582>`_
- Fixed a bug that prevented importing data in
  :ref:`FiftyOneDataset <FiftyOneDataset-import>` format to non-empty datasets
  `#5586 <https://github.com/voxel51/fiftyone/pull/5586>`_
- Fixed recomputing frames on a video dataset
  `#5554 <https://github.com/voxel51/fiftyone/pull/5554>`_
- Fixed installation on Windows from source
  `#5481 <https://github.com/voxel51/fiftyone/pull/5481>`_

Annotation

- Added support for :ref:`3D cuboid annotation <cvat-3d>` on point clouds with
  CVAT
  `#5458 <https://github.com/voxel51/fiftyone/pull/5458>`_
- Added support for annotating rotated bounding boxes with CVAT
  `#5457 <https://github.com/voxel51/fiftyone/pull/5457>`_
- Annotation label schema attributes now support custom attributes
  for annotation backends
  `#5502 <https://github.com/voxel51/fiftyone/pull/5502>`_

Brain

- Added a new :ref:`Pgvector vector search <pgvector-integration>` integration
  `#234 <https://github.com/voxel51/fiftyone-brain/pull/234>`_,
  `#222 <https://github.com/voxel51/fiftyone-brain/pull/222>`_
- Added a new :ref:`Mosaic AI vector search <mosaic-integration>` integration
  `#233 <https://github.com/voxel51/fiftyone-brain/pull/233>`_
- Added optional ``create_index=True`` and ``points_field`` arguments to
  :func:`compute_visualization() <fiftyone.brain.compute_visualization>`
  to allow users to add
  :ref:`spatial indexes <brain-optimizing-lassoing-performance>` when creating
  visualizations to optimize lasso performance in the
  :ref:`Embeddings panel <app-embeddings-panel>`
  `#236 <https://github.com/voxel51/fiftyone-brain/pull/236>`_
- Optimized usage of :ref:`similarity indexes <brain-similarity>` initially
  defined on views by registering the full dataset
  `#238 <https://github.com/voxel51/fiftyone-brain/pull/238>`_
- The :ref:`Redis vector search <redis-integration>` backend now supports
  similarity queries with more than 10 results
  `#240 <https://github.com/voxel51/fiftyone-brain/pull/240>`_

Zoo

- Populated author and license information for all zoo models/datasets
  `#5438 <https://github.com/voxel51/fiftyone/pull/5438>`_
- Adds support for filtering zoo models by license via
  :func:`list_zoo_models(..., license="MIT") <fiftyone.zoo.models.list_zoo_models>`
  `#5438 <https://github.com/voxel51/fiftyone/pull/5438>`_
- Adds support for filtering zoo datasets by license via
  :func:`list_zoo_datasets(..., license="CC-BY-4.0") <fiftyone.zoo.datasets.list_zoo_datasets>`
  `#5438 <https://github.com/voxel51/fiftyone/pull/5438>`_
- Added support for
  :ref:`declaring custom parameters <model-zoo-remote-creation>` when defining
  remote zoo models
  `#5439 <https://github.com/voxel51/fiftyone/pull/5439>`_

CLI

- Added support for glob patterns when listing operators via the CLI
  `#5587 <https://github.com/voxel51/fiftyone/pull/5587>`_

Docs

- Fixed some documentation typos/broken links
  `#5558 <https://github.com/voxel51/fiftyone/pull/5558>`_,
  `#235 <https://github.com/voxel51/fiftyone-brain/pull/235>`_

.. _fiftyone-enterprise-2-6-2:

Voxel51 2.6.2
-------------
*Released March 12, 2025*

Includes all updates from :ref:`FiftyOne 1.3.2 <release-notes-v1.3.2>`

.. _release-notes-v1.3.2:

FiftyOne 1.3.2
--------------
*Released March 12, 2025*

SDK

- Fixed a bug
  `#5486 <https://github.com/voxel51/fiftyone/issues/5486>`_
  that caused model evaluation to fail in certain cases
  `#5472 <https://github.com/voxel51/fiftyone/pull/5472>`_

.. _fiftyone-enterprise-2-6-1:

Voxel51 2.6.1
-------------
*Released February 28, 2025*

Includes all updates from :ref:`FiftyOne 1.3.1 <release-notes-v1.3.1>`, plus:

- Per-user cloud credentials now support masks and 3D media
- Security fixes for nextjs, cookie, cross-spawn, and lodash
- Bump node version to 22

.. _release-notes-v1.3.1:

FiftyOne 1.3.1
--------------
*Released February 28, 2025*

App

- Optimized modal tagger to support massive datasets
  `#5417 <https://github.com/voxel51/fiftyone/pull/5417>`_
- Fixed a bug with sample updates after tagging in the modal
  `#5514 <https://github.com/voxel51/fiftyone/pull/5514>`_

.. _fiftyone-enterprise-2-6-0:

Voxel51 2.6.0
-------------
*Released February 10, 2025*

- Improved backwards compatibility between an older SDK and newer deployment.
- Added a configurable banner which appears at top and bottom of every page,
  often used for compliance reasons.
- Fixed a bug where invite email smtp configuration was not saving correctly.

.. _fiftyone-enterprise-2-5-1:

Voxel51 2.5.1
-------------
*Released February 3, 2025*

- Fixed a bug where we displayed a session error before initial user login

.. _release-notes-enterprise-v2.5.0:

.. _fiftyone-enterprise-2-5-0:

Voxel51 2.5.0
-------------
*Released January 24, 2025*

Includes all updates from :ref:`FiftyOne 1.3.0 <release-notes-v1.3.0>`, plus:

- Fixed a bug which prevented very large media from being fetched
- Fixed a race condition which prevented downloading initial batches of cloud
  media

.. _release-notes-v1.3.0:

FiftyOne 1.3.0
--------------
*Released January 24, 2025*

App

- Reduced memory requirements for :ref:`heatmap fields <heatmaps>` by 4x!
  `#5340 <https://github.com/voxel51/fiftyone/pull/5340>`_
- Optimized rendering of dense label masks like segmentations and heatmaps
  `#5337 <https://github.com/voxel51/fiftyone/pull/5337>`_
- Added support for rendering 16 bit PNG label masks
  `#5413 <https://github.com/voxel51/fiftyone/pull/5413>`_
- Added support for rendering JPG label masks
  `#5406 <https://github.com/voxel51/fiftyone/pull/5406>`_
- Improved robustness when label mask MIME type is missing
  `#5419 <https://github.com/voxel51/fiftyone/pull/5419>`_
- Added support for
  :ref:`multiple media fields <dataset-app-config-media-fields>` when viewing
  :ref:`dynamic groups <app-dynamic-groups>` of image frames
  `#5394 <https://github.com/voxel51/fiftyone/pull/5394>`_
- Improved stability of the :ref:`tagging menu <app-tagging>` when adding new
  sample/label tags
  `#5378 <https://github.com/voxel51/fiftyone/pull/5378>`_
- Added a `dynamic_groups_target_frame_rate` setting to the
  :ref:`dataset app config <dataset-app-config>` that allows users to configure
  the target frame rate when animating
  :ref:`dynamic groups <app-dynamic-groups>` in the modal
  `#5368 <https://github.com/voxel51/fiftyone/pull/5368>`_
- Fixed a bug that prevented expanding the `label tags` sidebar facet for
  datasets that contain |Classifications| fields
  `#5322 <https://github.com/voxel51/fiftyone/pull/5322>`_
- Improved reliability when running the App in GitHub Codespaces
  `#5349 <https://github.com/voxel51/fiftyone/pull/5349>`_

SDK

- Significantly optimized `len(dataset)` and
  :meth:`dataset.count() <fiftyone.core.dataset.Dataset.count>` by using
  estimated document counts when possible
  `#5398 <https://github.com/voxel51/fiftyone/pull/5398>`_
- Added index usage info to
  :meth:`get_index_information() <fiftyone.core.collections.SampleCollection.get_index_information>`
  `#5320 <https://github.com/voxel51/fiftyone/pull/5320>`_
- Improved error messaging when attempting to add
  :ref:`dynamic attributes <dynamic-attributes>` whose names clash with
  reserved attributes
  `#5357 <https://github.com/voxel51/fiftyone/pull/5357>`_
- :meth:`Polyline.to_detection() <fiftyone.core.labels.Polyline.to_detection>`
  now gracefully handles polylines with no vertices
  `#642 <https://github.com/voxel51/eta/pull/642>`_
- Added a `create_index` parameter to the
  :meth:`geo_near() <fiftyone.core.collections.SampleCollection.geo_near>` and
  :meth:`geo_within() <fiftyone.core.collections.SampleCollection.geo_within>`
  view stages for consistency with
  :meth:`sort_by() <fiftyone.core.collections.SampleCollection.sort_by>` and
  :meth:`group_by() <fiftyone.core.collections.SampleCollection.group_by>`
  `#5325 <https://github.com/voxel51/fiftyone/pull/5325>`_

Annotation

- A dataset's :ref:`mask targets <storing-mask-targets>` are now automatically
  used by default when annotating existing segmentation fields
  `#5318 <https://github.com/voxel51/fiftyone/pull/5318>`_
- The :ref:`CVAT integration <cvat-integration>` now supports annotating
  instance segmentations via the brush tool when connected to
  `CVAT Server >=- 2.5 <https://github.com/cvat-ai/cvat/releases/tag/v2.3.0>`_
  `#5319 <https://github.com/voxel51/fiftyone/pull/5319>`_

Evaluation

- Added support for defining
  :ref:`custom evaluation metrics <custom-evaluation-metrics>` and applying
  them when evaluating models
  `#5279 <https://github.com/voxel51/fiftyone/pull/5279>`_
- Added COCO-style Mean Average Recall (mAR) to
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`
  `#5274 <https://github.com/voxel51/fiftyone/pull/5274>`_
- Clicking the class performance bars and confusion matrix cells in the
  :ref:`Model Evaluation panel <app-model-evaluation-panel>` will now
  automatically load the corresponding views in the samples panel for
  :ref:`segmentation evaluations <evaluating-segmentations>`
  `#5332 <https://github.com/voxel51/fiftyone/pull/5332>`_
- Added a display options settings cog to the
  :ref:`Model Evaluation panel <app-model-evaluation-panel>` when viewing
  results in table view
  `#5367 <https://github.com/voxel51/fiftyone/pull/5367>`_
- Added an `include_missing=True` option to
  :meth:`plot_confusion_matrix() <fiftyone.utils.eval.base.BaseClassificationResults.plot_confusion_matrix>`
  `#5408 <https://github.com/voxel51/fiftyone/pull/5408>`_
- Fixed a bug where
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`
  would fail when applied to :ref:`keypoint fields <keypoints>`
  `#5344 <https://github.com/voxel51/fiftyone/pull/5344>`_

Brain

- Added support for cloud URIs to the
  :ref:`LanceDB integration <lancedb-integration>`
  `#228 <https://github.com/voxel51/fiftyone-brain/pull/228>`_
- Removed usage of the deprecated `InsetPosition` class when
  :ref:`visualizing embeddings <embeddings-plots>` via the `matplotlib` backend
  `#5343 <https://github.com/voxel51/fiftyone/pull/5343>`_

Zoo

- Added :ref:`DINOv2 with registers <model-zoo-dinov2-vits14-reg-torch>` to the
  model zoo!
  `#5201 <https://github.com/voxel51/fiftyone/pull/5201>`_
- All Torch models in the :ref:`Model Zoo <model-zoo>` will now automatically
  use GPU resources when available
  `#5026 <https://github.com/voxel51/fiftyone/pull/5026>`_

Plugins

- Upgraded all applicable :mod:`builtin operators <plugins.operators>` to
  support bulk actions on multiple fields at once
  `#5379 <https://github.com/voxel51/fiftyone/pull/5379>`_
- Added
  :meth:`show_sidebar() <fiftyone.operators.operations.Operations.show_sidebar>`,
  :meth:`hide_sidebar() <fiftyone.operators.operations.Operations.hide_sidebar>`,
  and
  :meth:`toggle_sidebar() <fiftyone.operators.operations.Operations.toggle_sidebar>`
  operations to programmatically show/hide/toggle the visibility of the App's
  sidebar
  `#5297 <https://github.com/voxel51/fiftyone/pull/5297>`_
- Automatically coerce empty input fields back to `None` in
  :meth:`str() <fiftyone.operators.types.Object.str>` and
  :meth:`list() <fiftyone.operators.types.Object.list>`
  properties
  `#5375 <https://github.com/voxel51/fiftyone/pull/5375>`_
- Improved default user interface of
  :class:`DropdownView(multiple=True) <fiftyone.operators.types.DropdownView>`
  views to support autocomplete, tag bubbles, and easy deletion via the `ESC`
  keyboard shortcut
  `#5375 <https://github.com/voxel51/fiftyone/pull/5375>`_
- The :func:`download_plugin() <fiftyone.plugins.core.download_plugin>` method
  and
  `@voxel51/plugins/install_plugin <https://github.com/voxel51/fiftyone-plugins/tree/main/plugins/plugins>`_
  operator now support installing plugins from GitHub branches that contain
  slashes and/or nested tree paths
  `#5324 <https://github.com/voxel51/fiftyone/pull/5324>`_

CLI

- Added metadata about builtin plugins to the
  :ref:`fiftyone plugins list <cli-fiftyone-plugins-list>` command
  `#5333 <https://github.com/voxel51/fiftyone/pull/5333>`_

.. _fiftyone-enterprise-2-4-0:

Voxel51 2.4.0
-------------
*Released January 10, 2025*

- Added ability to set a user-specific auth header when making media queries.

.. _release-notes-enterprise-v2.3.0:

.. _fiftyone-enterprise-2-3-0:

Voxel51 2.3.0
-------------
*Released December 20, 2024*

Includes all updates from :ref:`FiftyOne 1.2.0 <release-notes-v1.2.0>`, plus:

- Added an example :ref:`Databricks connector <data-lens-databricks>` showing
  how to connect Voxel51 to your lakehouse via
  :ref:`Data Lens <data-lens>`
- Added a :ref:`Data Lens connector <data-lens-snippet-remap-fields>`
  that demonstrates how to allow users to dynamically configure the field(s)
  that are imported
- :ref:`Data Lens <data-lens>` now supports previewing 3D data imports
- Guest users can now open :ref:`Data Lens <data-lens>`
- When scanning for issues with the :ref:`Data Quality Panel <data-quality>`,
  any fields created are now added to a `DATA QUALITY` sidebar group
- Prevented unnecessary scrollbars from appearing when using the
  :ref:`Data Quality Panel <data-quality>`
- AWS session tokens are now supported when configuring
  :ref:`cloud credentials <enterprise-cloud-credentials>`
- Fixed a bug that could cause `StopIteration` errors when performing
  long-running operations like computing embeddings when using
  :ref:`API connections <enterprise-api-connection>`

.. _release-notes-v1.2.0:

FiftyOne 1.2.0
--------------
*Released December 20, 2024*

App

- Added support for :ref:`instance segmentations <instance-segmentation>` whose
  masks are stored on-disk
  `#5120 <https://github.com/voxel51/fiftyone/pull/5120>`_,
  `#5256 <https://github.com/voxel51/fiftyone/pull/5256>`_
- Optimized overlay rendering for dense label fields like segmentations and
  heatmaps
  `#5156 <https://github.com/voxel51/fiftyone/pull/5156>`_,
  `#5169 <https://github.com/voxel51/fiftyone/pull/5169>`_,
  `#5247 <https://github.com/voxel51/fiftyone/pull/5247>`_
- Improved stability of frame rendering for videos
  `#5199 <https://github.com/voxel51/fiftyone/pull/5199>`_,
  `#5293 <https://github.com/voxel51/fiftyone/pull/5293>`_
- Sidebar groups that contain only list fields are no longer collapsed by
  default
  `#5280 <https://github.com/voxel51/fiftyone/pull/5280>`_
- The :ref:`Model Evaluation panel <app-model-evaluation-panel>` now filters
  both ground truth and prediction fields when you perform interactive filters
  via the TP/FP/FN icons, per-class histograms, and confusion matrices
  `#5268 <https://github.com/voxel51/fiftyone/pull/5268>`_
- When comparing two models in the
  :ref:`Model Evaluation panel <app-model-evaluation-panel>`, interactive
  filters now apply to both evaluation runs
  `#5268 <https://github.com/voxel51/fiftyone/pull/5268>`_
- The :ref:`Model Evaluation panel <app-model-evaluation-panel>` now supports
  evaluations that were performed on subsets (views) of the full dataset
  `#5267 <https://github.com/voxel51/fiftyone/pull/5267>`_
- The :ref:`Model Evaluation panel <app-model-evaluation-panel>` now shows mask
  targets for segmentation evaluations when they are available
  `#5281 <https://github.com/voxel51/fiftyone/pull/5281>`_
- The :ref:`Model Evaluation panel <app-model-evaluation-panel>` now hides
  metrics that aren't applicable to a given evaluation type
  `#5281 <https://github.com/voxel51/fiftyone/pull/5281>`_
- Fixed an issue where backtick can't be typed when editing markdown notes in
  the :ref:`Model Evaluation panel <app-model-evaluation-panel>`
  `#5233 <https://github.com/voxel51/fiftyone/pull/5233>`_
- Fixed a race condition that could cause errors when performing
  :ref:`text similarity searches <brain-similarity-text>`
  `#5273 <https://github.com/voxel51/fiftyone/pull/5273>`_
- Fixed a caching bug that prevented label overlay font sizes from dynamically
  resizing as expected in some cases
  `#5287 <https://github.com/voxel51/fiftyone/pull/5287>`_
- Fixed a bug that excluded selected samples from the counter above the Samples
  panel
  `#5286 <https://github.com/voxel51/fiftyone/pull/5286>`_

SDK

- Optimized :meth:`dataset.first() <fiftyone.core.dataset.Dataset.first>` calls
  `#5305 <https://github.com/voxel51/fiftyone/pull/5305>`_

Brain

- Upgraded the :ref:`MongoDB vector search integration <mongodb-integration>`
  to use the `vectorSearch` type
  `#218 <https://github.com/voxel51/fiftyone-brain/pull/218>`_

Zoo

- Fixed a bug with loading the
  :ref:`rtdetr-l-coco-torch <model-zoo-rtdetr-l-coco-torch>` and
  :ref:`rtdetr-x-coco-torch <model-zoo-rtdetr-x-coco-torch>` zoo models
  `#5220 <https://github.com/voxel51/fiftyone/pull/5220>`_

.. _release-notes-enterprise-v2.2.0:

.. _fiftyone-enterprise-2-2-0:

Voxel51 2.2.0
-------------
*Released December 6, 2024*

Includes all updates from :ref:`FiftyOne 1.1.0 <release-notes-v1.1.0>`, plus:

- All Enterprise deployments now have builtin compute capacity for
  executing :ref:`delegated operations <enterprise-delegated-operations>` in the
  background while you work in the App
- Introduced :ref:`Data Lens <data-lens>`, which allows you to explore and
  import samples from external data sources into FiftyOne
- Added a :ref:`Data Quality Panel <data-quality>` that automatically scans
  your data for quality issues and helps you take action to resolve them
- Added a :ref:`Query Performance Panel <query-performance>` that helps you
  create the necessary indexes to optimize queries on large datasets
- Added support for creating embeddings visualizations natively from the
  :ref:`Embeddings panel <app-embeddings-panel>`
- Added support for evaluating models natively from the
  :ref:`Model Evaluation panel <app-model-evaluation-panel>`
- Added support for :ref:`configuring an SMTP server <identity-providers>` for
  sending user invitations via email when running in
  :ref:`Internal Mode <internal-mode>`

.. _release-notes-v1.1.0:

FiftyOne 1.1.0
--------------
*Released December 6, 2024*

What's New

- Added a :ref:`Model Evaluation panel <app-model-evaluation-panel>` for
  visually and interactively evaluating models in the FiftyOne App
- Introduced :ref:`Query Performance <app-optimizing-query-performance>` in the
  App, which automatically nudges you to create the necessary indexes to
  greatly optimize queries on large datasets
- Added a :ref:`leaky splits method <brain-leaky-splits>` for automatically
  detecting near-duplicate samples in different splits of your datasets
- Added a :ref:`near duplicates method <brain-near-duplicates>` that scans
  your datasets and detects potential duplicate samples

App

- Added zoom-to-crop and set-look-at for selected labels in the
  :ref:`3D visualizer <app-3d-visualizer>`
  `#4931 <https://github.com/voxel51/fiftyone/pull/4931>`_
- Gracefully handle deleted + recreated datasets of the same name
  `#5183 <https://github.com/voxel51/fiftyone/pull/5183>`_
- Added a `referrerPolicy` so the App can run behind reverse proxies
  `#4944 <https://github.com/voxel51/fiftyone/pull/4944>`_
- Fixed a bug that prevented video playback from working for videos with
  unknown frame rate
  `#5155 <https://github.com/voxel51/fiftyone/pull/5155>`_

SDK

- Added :meth:`min() <fiftyone.core.collections.SampleCollection.min>` and
  :meth:`max() <fiftyone.core.collections.SampleCollection.max>` and
  aggregations
  `#5029 <https://github.com/voxel51/fiftyone/pull/5029>`_
- Optimized object detection evaluation with r-trees
  `#4758 <https://github.com/voxel51/fiftyone/pull/4758>`_
- Improved support for creating summary fields and indexes
  `#5091 <https://github.com/voxel51/fiftyone/pull/5091>`_
- Added support for creating compound indexes when using the builtin
  :class:`create_index <plugins.operators.CreateIndex>` operator that
  optimize sidebar queries for group datasets
  `#5174 <https://github.com/voxel51/fiftyone/pull/5174>`_
- The builtin
  :class:`clear_sample_field <plugins.operators.ClearSampleField>`
  and
  :class:`clear_frame_field <plugins.operators.ClearFrameField>`
  operators now support clearing fields of views, in addition to full datasets
  `#5122 <https://github.com/voxel51/fiftyone/pull/5122>`_
- Fixed a bug that prevented users with `pydantic` installed from loading the
  :ref:`quickstart-3d dataset <dataset-zoo-quickstart-3d>` from the zoo
  `#4994 <https://github.com/voxel51/fiftyone/pull/4994>`_
- Added optional `email` parameter to the
  :ref:`CVAT integration <cvat-integration>`
  `#5218 <https://github.com/voxel51/fiftyone/pull/5218>`_

Brain

- Added support for passing existing
  :ref:`similarity indexes <brain-similarity>` to
  :func:`compute_visualization() <fiftyone.brain.compute_visualization>`,
  :func:`compute_uniqueness() <fiftyone.brain.compute_uniqueness>`, and
  :func:`compute_representativeness() <fiftyone.brain.compute_representativeness>`
  `#201 <https://github.com/voxel51/fiftyone-brain/pull/201>`_,
  `#204 <https://github.com/voxel51/fiftyone-brain/pull/204>`_
- Upgraded the :ref:`Pinecone integration <pinecone-integration>` to support
  `pinecone-client>=3.2`
  `#202 <https://github.com/voxel51/fiftyone-brain/pull/202>`_

Plugins

- Added an :ref:`Execution Store <panel-execution-store>` that provides a
  key-value interface for persisting data beyond the lifetime of a panel
  `#4827 <https://github.com/voxel51/fiftyone/pull/4827>`_,
  `#5144 <https://github.com/voxel51/fiftyone/pull/5144>`_
- Added
  :meth:`ctx.spaces <fiftyone.operators.executor.ExecutionContext.spaces>`
  and
  :meth:`set_spaces() <fiftyone.operators.operations.Operations.set_spaces>`
  to the operator execution context
  `#4902 <https://github.com/voxel51/fiftyone/pull/4902>`_
- Added
  :meth:`open_sample() <fiftyone.operators.operations.Operations.open_sample>`
  and
  :meth:`close_sample() <fiftyone.operators.operations.Operations.close_sample>`
  methods for programmatically controlling what sample(s) are displayed in the
  App's sample modal
  `#5168 <https://github.com/voxel51/fiftyone/pull/5168>`_
- Added a `skip_prompt` option to
  :meth:`ctx.prompt <fiftyone.operators.executor.ExecutionContext.prompt>`,
  allowing users to bypass prompts during operation execution
  `#4992 <https://github.com/voxel51/fiftyone/pull/4992>`_
- Introduced a new
  :class:`StatusButtonView <fiftyone.operators.types.StatusButtonView>` type
  for rendering buttons with status indicators
  `#5105 <https://github.com/voxel51/fiftyone/pull/5105>`_
- Added support for giving
  :class:`ImageView <fiftyone.operators.types.ImageView>` components click
  targets
  `#4996 <https://github.com/voxel51/fiftyone/pull/4996>`_
- Added an :ref:`allow_legacy_orchestrators <configuring-fiftyone>` config flag
  to enable running delegated operations
  :ref:`locally <delegated-orchestrator-open-source>`
  `#5176 <https://github.com/voxel51/fiftyone/pull/5176>`_
- Fixed a bug when running delegated operations
  :ref:`programmatically <direct-operator-execution>`
  `#5180 <https://github.com/voxel51/fiftyone/pull/5180>`_
- Fixed a bug when running delegated operations with output schemas on
  MongoDB <v5
  `#5181 <https://github.com/voxel51/fiftyone/pull/5181>`_


.. _fiftyone-enterprise-2-1-3:

Voxel51 2.1.3
-------------
*Released November 8, 2024*

Includes all updates from :ref:`FiftyOne 1.0.2 <release-notes-v1.0.2>`.

.. _release-notes-v1.0.2:

FiftyOne 1.0.2
--------------
*Released November 8, 2024*

Zoo

- Added :ref:`SAM 2.1 <model-zoo-segment-anything-2.1-hiera-base-plus-image-torch>`
  to the :ref:`Model Zoo <model-zoo>`
  `#4979 <https://github.com/voxel51/fiftyone/pull/4979>`_
- Added :ref:`YOLO11 <ultralytics-instance-segmentation>` to the
  :ref:`Model Zoo <model-zoo>`
  `#4899 <https://github.com/voxel51/fiftyone/pull/4899>`_
- Added generic model architecture and backbone tags to all relevant models
  :ref:`in the zoo <model-zoo>` for easier navigation
  `#4899 <https://github.com/voxel51/fiftyone/pull/4899>`_

Core

- Fixed input shape in the depth estimation transformer
  `#5035 <https://github.com/voxel51/fiftyone/pull/5035>`_
- Added graceful handling of empty datasets when computing embeddings
  `#5043 <https://github.com/voxel51/fiftyone/pull/5043>`_

App

- Added a new :class:`TimelineView <fiftyone.operators.types.TimelineView>` for
  building custom animations
  `#4965 <https://github.com/voxel51/fiftyone/pull/4965>`_
- Fixed overlay z-index and overflow for panels
  `#4956 <https://github.com/voxel51/fiftyone/pull/4956>`_
- Fixed bug where timeline name wasn't being forwarded in seek utils
  `#4975 <https://github.com/voxel51/fiftyone/pull/4975>`_
- Performance improvements in the grid and modal
  `#5009 <https://github.com/voxel51/fiftyone/pull/5009>`_,
  `#5015 <https://github.com/voxel51/fiftyone/pull/5015>`_,
  `#5018 <https://github.com/voxel51/fiftyone/pull/5018>`_,
  `#5019 <https://github.com/voxel51/fiftyone/pull/5019>`_,
  `#5022 <https://github.com/voxel51/fiftyone/pull/5022>`_
- Fixed batch selection with ctrl + click in the grid
  `#5046 <https://github.com/voxel51/fiftyone/pull/5046>`_


.. _fiftyone-enterprise-2-1-2:

Voxel51 2.1.2
-------------
*Released October 31, 2024*

- Fixed an issue that prevented `delegation_target` from being properly set when
  running delegated operations with orchestrator registration enabled

.. _fiftyone-enterprise-2-1-1:

Voxel51 2.1.1
-------------
*Released October 14, 2024*

Includes all updates from :ref:`FiftyOne 1.0.1 <release-notes-v1.0.1>`, plus:

- Fixed an issue with Auth0 connections for deployments behind proxies
- Bumped dependency requirement `voxel51-eta>=0.13`

.. _release-notes-v1.0.1:

FiftyOne 1.0.1
--------------
*Released October 14, 2024*

App

- Video playback now supports the timeline API
  `#4878 <https://github.com/voxel51/fiftyone/pull/4878>`_
- Added utils to support a `rerun <https://rerun.io>`_ panel
  `#4876 <https://github.com/voxel51/fiftyone/pull/4876>`_
- Fixed a bug that prevented |Classifications| labels from rendering
  `#4891 <https://github.com/voxel51/fiftyone/pull/4891>`_
- Fixed a bug that prevented the `fiftyone quickstart` and
  `fiftyone app launch` commands from launching the App
  `#4888 <https://github.com/voxel51/fiftyone/pull/4888>`_

Core

- COCO exports now use 1-based categories
  `#4884 <https://github.com/voxel51/fiftyone/pull/4884>`_
- Fixed a bug when passing the `classes` argument to load specific classes in
  :ref:`COCO format <COCODetectionDataset-import>`
  `#4884 <https://github.com/voxel51/fiftyone/pull/4884>`_

.. _release-notes-enterprise-v2.1.0:

.. _fiftyone-enterprise-2-1-0:

Voxel51 2.1.0
-------------
*Released October 1, 2024*

Includes all updates from :ref:`FiftyOne 1.0.0 <release-notes-v1.0.0>`, plus:

- Super admins can now migrate their deployments to
  :ref:`Internal Mode <internal-mode>` via the
  :ref:`Super Admin UI <super-admin-ui>`
- Added support for sending user invitations in
  :ref:`Internal Mode <internal-mode>`
- Optimized performance of the :ref:`dataset page <enterprise-homepage>`
- Fixed a BSON serialization bug that could cause errors when cloning or
  exporting certain dataset views from the Enterprise UI

.. _release-notes-v1.0.0:

FiftyOne 1.0.0
--------------
*Released October 1, 2024*

What's New

- The `FiftyOne Brain <https://github.com/voxel51/fiftyone-brain>`_ is now
  fully open source. Contributions are welcome!
- Added :ref:`Modal Panels <panel-config>`, bringing the ability to develop and
  use panels in the App's sample modal
  `#4625 <https://github.com/voxel51/fiftyone/pull/4625>`_
- All datasets now have :ref:`automatically populated <default-sample-fields>`
  `created_at` and `last_modified_at` fields on their samples and frames
  `#4597 <https://github.com/voxel51/fiftyone/pull/4597>`_
- Added support for loading
  :ref:`remotely-sourced zoo datasets <dataset-zoo-remote>` whose
  download/preparation instructions are stored in GitHub or public URLs
  `#4752 <https://github.com/voxel51/fiftyone/pull/4752>`_
- Added support for loading
  :ref:`remotely-sourced zoo models <model-zoo-remote>` whose definitions are
  stored in GitHub or public URLs
  `#4786 <https://github.com/voxel51/fiftyone/pull/4786>`_
- Added `Med-SAM2 <https://arxiv.org/abs/2408.00874>`_ to the
  :ref:`model zoo <model-zoo-med-sam-2-video-torch>`!
  `#4733 <https://github.com/voxel51/fiftyone/pull/4733>`_,
  `#4828 <https://github.com/voxel51/fiftyone/pull/4828>`_

App

- Added dozens of :ref:`builtin operators <using-operators>` for performing
  common operations directly from the App
  `#4830 <https://github.com/voxel51/fiftyone/pull/4830>`_
- Label overlays in the grid are now scaled proportionally to grid zoom
  `#4747 <https://github.com/voxel51/fiftyone/pull/4747>`_
- Improved support for visualizing and filtering |DynamicEmbeddedDocument| list
  fields
  `#4833 <https://github.com/voxel51/fiftyone/pull/4833>`_
- Added a new timeline API for synchronizing playback of multiple modal panels
  `#4772 <https://github.com/voxel51/fiftyone/pull/4772>`_
- Improved UI, documentation, and robustness when working with
  :ref:`custom color schemes <app-color-schemes-app>`
  `#4763 <https://github.com/voxel51/fiftyone/pull/4763>`_
- Fixed a bug where the active group slice was not being persisted when
  navigating between groups in the modal
  `#4836 <https://github.com/voxel51/fiftyone/pull/4836>`_
- Fixed a bug when selecting samples in grouped datasets in the modal
  `#4789 <https://github.com/voxel51/fiftyone/pull/4789>`_
- Fixed :ref:`heatmaps <heatmaps>` rendering for values outside of the `range`
  attribute `#4865 <https://github.com/voxel51/fiftyone/pull/4865>`_

Core

- Added support for creating :ref:`summary fields <summary-fields>` to optimize
  queries on large datasets with many objects
  `#4765 <https://github.com/voxel51/fiftyone/pull/4765>`_
- Dataset fields now have automatically populated `created_at` attributes
  `#4730 <https://github.com/voxel51/fiftyone/pull/4730>`_
- Upgraded the
  :meth:`delete_samples() <fiftyone.core.dataset.Dataset.delete_samples>`
  and :meth:`clear_frames() <fiftyone.core.dataset.Dataset.clear_frames>`
  methods to support bulk deletions of 100k+ samples/frames
  `#4787 <https://github.com/voxel51/fiftyone/pull/4787>`_
- The :meth:`default_sidebar_groups() <fiftyone.core.odm.dataset.DatasetAppConfig.default_sidebar_groups>`
  method now correctly handles datetime fields
  `#4815 <https://github.com/voxel51/fiftyone/pull/4815>`_
- Fixed an off-by-one error when converting semantic segmentations to/from
  instance segmentations
  `#4826 <https://github.com/voxel51/fiftyone/pull/4826>`_
- Protect against infinitely growing content size batchers
  `#4806 <https://github.com/voxel51/fiftyone/pull/4806>`_
- Removed the deprecated `remove_sample()` and `remove_samples()` methods from
  the |Dataset| class
  `#4832 <https://github.com/voxel51/fiftyone/pull/4832>`_
- Deprecated :ref:`Python 3.8 support <deprecation-python-3.8>`

Plugins

- Added
  :meth:`ctx.group_slice <fiftyone.operators.executor.ExecutionContext.group_slice>`
  to the operator execution context
  `#4850 <https://github.com/voxel51/fiftyone/pull/4850>`_
- Added
  :meth:`set_group_slice() <fiftyone.operators.operations.Operations.set_group_slice>`
  to the operator execution context
  `#4844 <https://github.com/voxel51/fiftyone/pull/4844>`_
- Improved styling for :class:`GridView <fiftyone.operators.types.GridView>`
  components
  `#4764 <https://github.com/voxel51/fiftyone/pull/4764>`_
- A loading error is now displayed in the actions row when operators with
  :ref:`placements <operator-placement>` fail to load
  `#4714 <https://github.com/voxel51/fiftyone/pull/4714>`_
- Ensure the App loads when plugins fail to load
  `#4769 <https://github.com/voxel51/fiftyone/pull/4769>`_

.. _release-notes-v0.25.2:

FiftyOne 0.25.2
---------------
*Released September 19, 2024*

- Require `pymongo<4.9` to fix database connections
- Require `pydicom<3` for :ref:`DICOM datasets <DICOMDataset-import>`

.. _fiftyone-enterprise-2-0-1:

Voxel51 2.0.1
-------------
*Released September 6, 2024*

Includes all updates from :ref:`FiftyOne 0.25.1 <release-notes-v0.25.1>`, plus:

- Optimized the `Manage > Access` page for datasets
- Added support for configuring a deployment to allow Guests to run custom
  plugins
- Fixed a bug where dataset permissions assigned to
  :ref:`groups <enterprise-groups>` were not correctly applied to users that do not
  otherwise have access to the dataset
- Fixed a bug where a deployment's default user role as configured on the
  `Security > Config` page would not be respected
- Fixed a bug that could cause 3D scenes stored in Azure to fail to load
- Fixed a bug that erroneously caused the currently selected samples to be
  cleared when navigating between samples or closing the sample modal

.. _release-notes-v0.25.1:

FiftyOne 0.25.1
---------------
*Released September 6, 2024*

App

- Fixed an issue with sidebar state persistence when opening and closing the
  sample modal
  `#4745 <https://github.com/voxel51/fiftyone/pull/4745>`_
- Fixed a bug with sample selection in the :ref:`Map panel <app-map-panel>`
  when the grid is reset
  `#4739 <https://github.com/voxel51/fiftyone/pull/4739>`_
- Fixed a bug when filtering |Keypoint| fields using the App sidebar
  `#4735 <https://github.com/voxel51/fiftyone/pull/4735>`_
- Fixed a bug when tagging in the sample modal with active sidebar filters
  `#4723 <https://github.com/voxel51/fiftyone/pull/4723>`_
- Disabled ``fiftyone-desktop`` builds until package size can be optimized
  `#4746 <https://github.com/voxel51/fiftyone/pull/4746>`_

SDK

- Added support for loading lists of TXT files in
  :ref:`YOLOv5 format <YOLOv5Dataset-import>`
  `#4742 <https://github.com/voxel51/fiftyone/pull/4742>`_
- Fixed a bug with the ``match_expr`` argument of
  :meth:`group_by() <fiftyone.core.collections.SampleCollection.group_by>`
  `#4754 <https://github.com/voxel51/fiftyone/pull/4754>`_
- Fixed a regression when running inference with
  :ref:`Ultralytics models <ultralytics-integration>` that don't support track
  IDs
  `#4720 <https://github.com/voxel51/fiftyone/pull/4720>`_

Plugins

- Fixed a bug that caused :class:`TabsView <fiftyone.operators.types.TabsView>`
  components to erroneously reset to their default state
  `#4732 <https://github.com/voxel51/fiftyone/pull/4732>`_
- Fixed a bug where calling
  :meth:`set_state() <fiftyone.operators.panel.PanelRef.set_state>` and
  :meth:`set_data() <fiftyone.operators.panel.PanelRef.set_data>` to patch
  state/data would inadvertently clobber other existing values
  `#4753 <https://github.com/voxel51/fiftyone/pull/4753>`_
- Fixed a spurious warning that would appear for delegated operations that
  don't return outputs
  `#4715 <https://github.com/voxel51/fiftyone/pull/4715>`_

.. _release-notes-enterprise-v2.0.0:

.. _fiftyone-enterprise-2-0-0:

Voxel51 2.0.0
-------------
*Released August 20, 2024*

Includes all updates from :ref:`FiftyOne 0.25.0 <release-notes-v0.25.0>`, plus:

What's New

- Added a :ref:`Can tag <enterprise-can-tag>` permission to allow users to tag
  samples/labels but not otherwise perform edits
- Added support for authorized user credentials and external account
  credentials when configuring :ref:`GCP credentials <enterprise-google-cloud>`
- All :ref:`plugin execution <enterprise-plugins>` is now user-aware and will
  respect the executing user’s role and dataset permissions
- All deployments now include a LICENSE file that enforces user quotas
- Guests can no longer access operators/panels in custom plugins

App

- Added a caching layer to optimize media serving in the App
- Cloning an entire dataset via the `Clone` button now includes saved views,
  saved workspaces, and runs
- Optimized the performance and UX of the `Settings > Users` page
- The users table on the `Settings > Users` page is now sortable
- Fixed a bug when updating the user role of a pending invitation
- Fixed a bug that prevented the Recent views widget from showing all recently
  loaded views as intended

CAS

- Added an `Audit` page to the :ref:`Super Admin UI <super-admin-ui>` that
  shows current license utilization and RBAC settings
- Super admins can now disable manual group management in the App. This is
  useful, for example, if groups are defined via hooks
- Legacy mode deployments now have access to the relevant pages of the Super
  Admin UI

SDK

- Added a
  :ref:`fiftyone.management.user_groups <enterprise-sdk-group-management>`
  module to the Management SDK for programmatically managing user groups
- The `fiftyone delegated` CLI command is now available to Enterprise users
- Upgraded the :ref:`upload_media() <enterprise-cloud-media-python>` function to
  gracefully support fields with missing media paths
- Added an `overwrite` parameter to
  :func:`add_cloud_credentials() <fiftyone.management.cloud_credentials.add_cloud_credentials>`
  to control whether existing cloud credentials with the same prefix for a
  provider are overwritten

.. _release-notes-v0.25.0:

FiftyOne 0.25.0
---------------
*Released August 20, 2024*

What's New

- Introducing :ref:`Python panels <developing-panels>`, a powerful framework for
  building custom App panels via a simple Python interface that includes a
  wealth of builtin components to convey information, create tutorials, show
  interactive graphs, trigger operations, and more
- Released a
  `Dashboard panel <https://github.com/voxel51/fiftyone-plugins/tree/main/plugins/dashboard>`_
  that allows users to build custom no-code dashboards that display statistics
  of interest about the current dataset (and beyond)
- Added `Segment Anything 2 <https://ai.meta.com/sam2>`_ to the
  :ref:`model zoo <model-zoo-segment-anything-2-hiera-small-video-torch>`!
  `#4671 <https://github.com/voxel51/fiftyone/pull/4671>`_
- Added an :ref:`Elasticsearch integration <elasticsearch-integration>` for
  native text and image searches on FiftyOne datasets!
- Added an :ref:`image representativeness <brain-image-representativeness>`
  method to the Brain that can be used to find the most common/uncommon types
  of images in your datasets

App

- You can now
  :ref:`link directly to a sample or group <loading-a-sample-or-group>`
  in the App by copy + pasting URLs into your browser bar or programmatically
  via your App `session`
  `#4281 <https://github.com/voxel51/fiftyone/pull/4281>`_
- Added a config option to
  :ref:`disable frame filtering <dataset-app-config-disable-frame-filtering>`
  in the App globally or on specific datasets
  `#4604 <https://github.com/voxel51/fiftyone/pull/4604>`_
- Added support for dynamically adjusting 3D label linewidths
  `#4590 <https://github.com/voxel51/fiftyone/pull/4590>`_
- Added a status bar when loading large 3D assets in the modal
  `#4546 <https://github.com/voxel51/fiftyone/pull/4546>`_
- Added support for visualizing :ref:`heatmaps <heatmaps>` in `.jpg` format
  `#4531 <https://github.com/voxel51/fiftyone/pull/4531>`_
- Exposed camera position as a recoil atom
  `#4535 <https://github.com/voxel51/fiftyone/pull/4535>`_
- Added anonymous analytics collection on an opt-in basis
  `#4559 <https://github.com/voxel51/fiftyone/pull/4559>`_
- Fixed a bug when viewing :ref:`dynamic groups <app-dynamic-groups>` of 3D
  scenes in the modal
  `#4527 <https://github.com/voxel51/fiftyone/pull/4527>`_
- Fixed a bug when rendering scenes with relative 3D asset paths on Windows
  `#4579 <https://github.com/voxel51/fiftyone/pull/4579>`_
- Fixed keyboard shortcuts when viewing dynamic groups in the modal
  `#4510 <https://github.com/voxel51/fiftyone/pull/4510>`_

Annotation

- Added support for annotating :ref:`frame views <frame-views>`
  `#4477 <https://github.com/voxel51/fiftyone/pull/4477>`_
- Added support for annotating :ref:`clip views <clip-views>`
  `#4511 <https://github.com/voxel51/fiftyone/pull/4511>`_
- Added support for preserving existing COCO IDs when exporting in
  :ref:`COCO format <COCODetectionDataset-export>`
  `#4530 <https://github.com/voxel51/fiftyone/pull/4530>`_

Core

- Added support for :ref:`save contexts <save-contexts>` to generated
  views (patches, frames, and clips)
  `#4636 <https://github.com/voxel51/fiftyone/pull/4636>`_
- Added support for downloading plugins from branches that contain slashes `/`
  `#4614 <https://github.com/voxel51/fiftyone/pull/4614>`_
- Added support for including index statistics in
  :meth:`Dataset.stats() <fiftyone.core.dataset.Dataset.stats>`
  `#4653 <https://github.com/voxel51/fiftyone/pull/4653>`_
- Added a source install script for Windows
  `#4582 <https://github.com/voxel51/fiftyone/pull/4582>`_
- Ubuntu 24.04 users no longer have to manually install MongoDB
  `#4533 <https://github.com/voxel51/fiftyone/pull/4533>`_
- Removed Python 3.7 support and marked Python 3.8 as
  :ref:`deprecated <deprecation-notices>`
  `#4538 <https://github.com/voxel51/fiftyone/pull/4538>`_
- Fixed a bug that could cause side effects when creating clip views defined
  by expressions
  `#4492 <https://github.com/voxel51/fiftyone/pull/4492>`_
- Fixed a concatenation bug when downloading videos from
  :ref:`CVAT <cvat-integration>`
  `#4674 <https://github.com/voxel51/fiftyone/pull/4674>`_

Plugins

- The actions row now automatically overflows into a `More items` menu as
  necessary when there is insufficient horizontal space
  `#4595 <https://github.com/voxel51/fiftyone/pull/4595>`_
- Added a
  :meth:`set_active_fields() <fiftyone.operators.operations.Operations.set_active_fields>`
  operator for programmatically controlling the selected fields in the sidebar
  `#4482 <https://github.com/voxel51/fiftyone/pull/4482>`_
- Added a
  :meth:`notify() <fiftyone.operators.operations.Operations.notify>`
  operator for programmatically showing notifications in the App
  `#4344 <https://github.com/voxel51/fiftyone/pull/4344>`_
- Added
  :meth:`ctx.extended_selection <fiftyone.operators.executor.ExecutionContext.extended_selection>`
  to retrieve the current extended selection
  `#4413 <https://github.com/voxel51/fiftyone/pull/4413>`_
- Added a
  :meth:`set_extended_selection() <fiftyone.operators.operations.Operations.set_extended_selection>`
  operator for programmatically setting the extended selection
  `#4409 <https://github.com/voxel51/fiftyone/pull/4409>`_
- Added a
  :meth:`track_event() <fiftyone.operators.operations.Operations.track_event>`
  operator for logging plugin events in the App
  `#4489 <https://github.com/voxel51/fiftyone/pull/4489>`_

Zoo

- Added :ref:`YOLOv10 and RT-DETR models <ultralytics-object-detection>`
  to the zoo
  `#4544 <https://github.com/voxel51/fiftyone/pull/4544>`_
- Added :ref:`YOLOv8 classification models <ultralytics-image-classification>`
  to the zoo
  `#4549 <https://github.com/voxel51/fiftyone/pull/4549>`_
- Added support for storing object track IDs if present when running
  :ref:`Ultralytics models <ultralytics-integration>` from the zoo
  `#4569 <https://github.com/voxel51/fiftyone/pull/4569>`_
- Added support for GPU inference when running
  :ref:`Hugging Face Transformers <huggingface-transformers>` models from the
  zoo
  `#4587 <https://github.com/voxel51/fiftyone/pull/4587>`_
- Extended support for group datasets, masks, heatmaps, and thumbnails when
  uploading FiftyOne datasets to :ref:`Hugging Face Hub <huggingface-hub>`
  `#4566 <https://github.com/voxel51/fiftyone/pull/4566>`_
- Allow `ragged_batches` to be configured when using Torch models with custom
  transforms
  `#4509 <https://github.com/voxel51/fiftyone/pull/4509>`_,
  `#4512 <https://github.com/voxel51/fiftyone/pull/4512>`_

.. _fiftyone-enterprise-1-7-1:

Voxel51 1.7.1
-------------
*Released June 11, 2024*

Includes all updates from :ref:`FiftyOne 0.24.1 <release-notes-v0.24.1>`, plus:

- Improved stability of loading/navigating to saved views in the App
- Fixed a notification error when deleting users from the Team Settings page
- Improved stability of the Team Groups page after deleting users
- Optimized export of cloud-backed 3D scenes

.. _release-notes-v0.24.1:

FiftyOne 0.24.1
---------------
*Released June 11, 2024*

What's New

- Added :ref:`Ultralytics YOLOv8 models <ultralytics-integration>` trained on
  Open Images v7 to the model zoo!
  `#4398 <https://github.com/voxel51/fiftyone/pull/4398>`_

App

- Fixed a regression from FiftyOne 0.24.0 that would prevent operator outputs
  and error states from displaying in the App
  `#4445 <https://github.com/voxel51/fiftyone/pull/4445>`_

Core

- Optimized metadata computation for 3D scenes
  `#4442 <https://github.com/voxel51/fiftyone/pull/4442>`_
- Fixed a bug that could cause 3D assets to be omitted when exporting 3D scenes
  `#4442 <https://github.com/voxel51/fiftyone/pull/4442>`_

Utils

- The
  :func:`make_patches_dataset() <fiftyone.core.patches.make_patches_dataset>`,
  :func:`make_frames_dataset() <fiftyone.core.video.make_frames_dataset>`,
  and :func:`make_clips_dataset() <fiftyone.core.clips.make_clips_dataset>`
  utilities can now be directly called
  `#4416 <https://github.com/voxel51/fiftyone/pull/4416>`_

Annotation

- Added support loading annotations for large CVAT tasks with many jobs
  `#4392 <https://github.com/voxel51/fiftyone/pull/4392>`_

.. _release-notes-enterprise-v1.7.0:

.. _fiftyone-enterprise-1-7-0:

Voxel51 1.7.0
-------------
*Released May 29, 2024*

Includes all updates from :ref:`FiftyOne 0.24.0 <release-notes-v0.24.0>`, plus:

- Added a :ref:`Roles page <enterprise-roles-page>` that summarizes the actions and
  permissions available to each user role
- Added support for customizing the role that a user will have when sending an
  invitation for a new user to access a specific dataset
- Added the ability to configure the expiration time for signed URLs used by
  your Voxel51 deployment
- Fixed a regression from Voxel51 1.6 that could cause login errors when
  accepting invites

.. _release-notes-v0.24.0:

FiftyOne 0.24.0
---------------
*Released May 29, 2024*

What's New

- Added support for :ref:`3D meshes and 3D geometries <3d-datasets>`!
  `#3985 <https://github.com/voxel51/fiftyone/pull/3985>`_
- Added a :ref:`quickstart-3d dataset <dataset-zoo-quickstart-3d>` to the zoo!
  `#4406 <https://github.com/voxel51/fiftyone/pull/4406>`_
- Added support for :ref:`saving custom workspaces <app-workspaces>`!
  `#4205 <https://github.com/voxel51/fiftyone/pull/4205>`_,
  `#4211 <https://github.com/voxel51/fiftyone/pull/4211>`_
- You can now scroll/customize the content displayed in the
  :ref:`App tooltip <app-sample-view>`!
  `#4254 <https://github.com/voxel51/fiftyone/pull/4254>`_
- FiftyOne now lazily connects to the database only when needed
  `#4236 <https://github.com/voxel51/fiftyone/pull/4236>`_
- Added :ref:`Grounding DINO <huggingface-transformers-zero-shot-detection>`
  as an option for zero shot object detection
  `#4292 <https://github.com/voxel51/fiftyone/pull/4292>`_
- Added a new :doc:`anomaly detection tutorial </tutorials/anomaly_detection>`
  `#4312 <https://github.com/voxel51/fiftyone/pull/4312>`_

App

- Added a ``media_fallback`` option to the
  :ref:`dataset App config <dataset-app-config-media-fields>`
  `#4280 <https://github.com/voxel51/fiftyone/pull/4280>`_
- :meth:`launch_app() <fiftyone.core.session.launch_app>` now respects the
  current  :meth:`group_slice <fiftyone.core.dataset.Dataset.group_slice>`
  when loading grouped datasets
  `#4423 <https://github.com/voxel51/fiftyone/pull/4423>`_
- Allow sidebar changes during
  :ref:`lightning loading states <app-lightning-mode>`
  `#4319 <https://github.com/voxel51/fiftyone/pull/4319>`_
- Fixed overlay processing for empty label lists
  `#4345 <https://github.com/voxel51/fiftyone/pull/4345>`_
- Fixed ``support`` filtering in the sample modal for |TemporalDetections|
  fields
  `#4346 <https://github.com/voxel51/fiftyone/pull/4346>`_
- Fixed a regression from FiftyOne 0.23.8 when viewing dynamically grouped
  views into group datasets
  `#4299 <https://github.com/voxel51/fiftyone/pull/4299>`_

Core

- Gracefully handle None-valued ``tags`` fields
  `#4351 <https://github.com/voxel51/fiftyone/pull/4351>`_
- More robust path normalization when importing
  :ref:`FiftyOneDataset <FiftyOneDataset-import>` exports from other operating
  systems
  `#4353 <https://github.com/voxel51/fiftyone/pull/4353>`_
- Fixed possible concurrency bugs when updating/deleting runs
  `#4323 <https://github.com/voxel51/fiftyone/pull/4323>`_
- Fixed possible concurrency bugs when updating views, workspaces, and group
  slices `#4350 <https://github.com/voxel51/fiftyone/pull/4350>`_
- Fixed a timezone bug with |DateField| for GMT+ users
  `#4371 <https://github.com/voxel51/fiftyone/pull/4371>`_

Utils

- Added support for non-sequential category IDs when importing/exporting data
  in :ref:`COCO format <COCODetectionDataset-import>`
  `#4354 <https://github.com/voxel51/fiftyone/pull/4354>`_,
  `#4309 <https://github.com/voxel51/fiftyone/pull/4309>`_
- Added a :class:`DeepSort <fiftyone.utils.tracking.deepsort.DeepSort>`
  tracking utility
  `#4372 <https://github.com/voxel51/fiftyone/pull/4372>`_,
  `#4296 <https://github.com/voxel51/fiftyone/pull/4296>`_

Plugins

- Added a :class:`DrawerView <fiftyone.operators.types.DrawerView>` option to
  render your operators as a side drawer in the grid/sample visualizer rather
  than as a modal
  `#4240 <https://github.com/voxel51/fiftyone/pull/4240>`_
- Added a
  :meth:`set_spaces() <fiftyone.operators.operations.Operations.set_spaces>`
  method for setting the current spaces layout from operators
  `#4381 <https://github.com/voxel51/fiftyone/pull/4381>`_
- Added support for numpy dtypes when serializing operator results
  `#4324 <https://github.com/voxel51/fiftyone/pull/4324>`_
- Fixed a bug where recently used operators may not appear first in the
  :ref:`Operator browser <using-operators>`
  `#4287 <https://github.com/voxel51/fiftyone/pull/4287>`_
- Fixed logging syntax in the builtin
  :meth:`set_progress() <fiftyone.operators.operations.Operations.set_progress>`
  operation
  `#4417 <https://github.com/voxel51/fiftyone/pull/4417>`_

Zoo

- Fixed a bug with :ref:`YOLO-NAS inference <super-gradients-integration>`
  `#4429 <https://github.com/voxel51/fiftyone/pull/4429>`_

.. _fiftyone-enterprise-1-6-1:

Voxel51 1.6.1
-------------
*Released May 10, 2024*

Bugs

- Fixed an issue with logging into Voxel51 in Enterprise Proxy
  environments

.. _fiftyone-enterprise-1-6-0:

Voxel51 1.6.0
-------------
*Released April 30, 2024*

What's New

- Added :ref:`Groups <enterprise-groups>` for managing and dataset access for groups
  of users
- Introduced a new :ref:`Pluggable Authentication <pluggable-auth>` system for
  customizing Voxel51 authentication
- Removed Auth0 as a hard dependency for Enterprise deployments with the
  introduction of :ref:`Internal Mode <internal-mode>`
- Added support for directly authenticating with
  :ref:`Identity Providers <identity-providers>`
- Added a :ref:`Super Admin UI <super-admin-ui>` for administering Voxel51
  deployments
- Added the ability to search for users on the Users page

.. _fiftyone-enterprise-1-5-10:

Voxel51 1.5.10
--------------
*Released April 18, 2024*

- Fixed an issue where video datasets were not loading due to ffmpeg dependency

.. _release-notes-enterprise-v1.5.9:

.. _fiftyone-enterprise-1-5-9:

Voxel51 1.5.9
-------------
*Released April 15, 2024*

Includes all updates from :ref:`FiftyOne 0.23.8 <release-notes-v0.23.8>`, plus:

- :ref:`Download contexts <enterprise-cloud-media-python>` now support batching
  based on content size
- All builtin methods that require access to cloud media now use
  :ref:`download contexts <enterprise-cloud-media-python>` to download media in
  batches during execution rather than downloading media in a single batch
  up-front
- The :meth:`export() <fiftyone.core.collections.SampleCollection.export>`
  method no longer caches all cloud media involved in the export
- Optimized the localhost App experience when using
  :ref:`API connections <enterprise-api-connection>`
- Optimized performance of data-intensive API calls when using
  :ref:`API connections <enterprise-api-connection>`

.. _release-notes-v0.23.8:

FiftyOne 0.23.8
---------------
*Released April 15, 2024*

News

- Released a :ref:`Hugging Face Hub integration <huggingface-hub>` for
  programmatically publishing and downloading datasets to/from Hugging Face Hub!
  `#4193 <https://github.com/voxel51/fiftyone/pull/4193>`_

App

- :ref:`Space sizes <app-spaces>` are now persisted when the App is refreshed
  `#4171 <https://github.com/voxel51/fiftyone/pull/4171>`_
- Added support for rendering detections with empty instance masks in the App
  `#4227 <https://github.com/voxel51/fiftyone/pull/4227>`_
- Enhanced label overlay processing to support empty label lists
  `#4215 <https://github.com/voxel51/fiftyone/pull/4215>`_
- Optimized by the App server by removing unnecessary server lock-ups due to
  synchronous IO calls
  `#4180 <https://github.com/voxel51/fiftyone/pull/4180>`_
- Optimized sidebar performance for grouped datasets
  `#4182 <https://github.com/voxel51/fiftyone/pull/4182>`_
- Optimized dataset counting for index page queries
  `#4114 <https://github.com/voxel51/fiftyone/pull/4114>`_
- Fixed a bug where sidebar group name changes in the App were not persisted
  `#4241 <https://github.com/voxel51/fiftyone/pull/4241>`_
- Fixed a bug when applying filters to |Keypoint| fields
  `#4201 <https://github.com/voxel51/fiftyone/pull/4201>`_
- Fixed a bug where in-App tagging actions may not be restricted to the
  currently selected samples
  `#4195 <https://github.com/voxel51/fiftyone/pull/4195>`_
- Fixed a bug when bookmarking sidebar filters for group datasets
  `#4097 <https://github.com/voxel51/fiftyone/pull/4097>`_
- Fixed a bug where the saved view dropdown would cover the view stage popover
  `#4242 <https://github.com/voxel51/fiftyone/pull/4242>`_

Core

- All :ref:`save contexts <save-contexts>` now respect the
  :ref:`default batching strategy <configuring-fiftyone>` and can be configured
  to use content size-based batching
  `#4243 <https://github.com/voxel51/fiftyone/pull/4243>`_
- All SDK methods now use :ref:`save contexts <save-contexts>`
  rather than calling :meth:`sample.save() <fiftyone.core.sample.Sample.save>`
  in a loop
  `#4243 <https://github.com/voxel51/fiftyone/pull/4243>`_
- Added a :func:`read_files() <fiftyone.core.storage.read_files>` utility to
  efficiently read from multiple files in a threadpool
  `#4243 <https://github.com/voxel51/fiftyone/pull/4243>`_
- Optimized segmentation mask conversion
  `#4185 <https://github.com/voxel51/fiftyone/pull/4185>`_,
  `#4188 <https://github.com/voxel51/fiftyone/pull/4188>`_
- Resolved singularity issues in
  :func:`compute_orthographic_projection_images() <fiftyone.utils.utils3d.compute_orthographic_projection_images>`
  `#4206 <https://github.com/voxel51/fiftyone/pull/4206>`_
- Fixed matplotlib style deprecation error
  `#4213 <https://github.com/voxel51/fiftyone/pull/4213>`_

Docs

- Added a :doc:`clustering tutorial </tutorials/clustering>`
  `#4245 <https://github.com/voxel51/fiftyone/pull/4245>`_
- Added a
  :doc:`small object detection tutorial </tutorials/small_object_detection>`
  `#4263 <https://github.com/voxel51/fiftyone/pull/4263>`_
- Refreshed many popular :ref:`tutorials <tutorials>`
  `#4207 <https://github.com/voxel51/fiftyone/pull/4207>`_

Annotation

- Upgraded the :ref:`Labelbox integration <labelbox-integration>` to support
  the Export V2 API
  `#4260 <https://github.com/voxel51/fiftyone/pull/4260>`_

Plugins

- :ref:`Secrets <operator-secrets>` are now available to operators in
  their
  :meth:`resolve_input() <fiftyone.operators.operator.Operator.resolve_input>`,
  :meth:`resolve_output() <fiftyone.operators.operator.Operator.resolve_output>`, and
  :meth:`resolve_execution_options() <fiftyone.operators.operator.Operator.resolve_execution_options>`
  methods
  `#4169 <https://github.com/voxel51/fiftyone/pull/4169>`_
- ``ctx.view`` now reflects when the current view is saved
  `#4200 <https://github.com/voxel51/fiftyone/pull/4200>`_
- Fixed a regression in debounce behavior in operator input forms that could
  potentially result in degraded performance
  `#4199 <https://github.com/voxel51/fiftyone/pull/4199>`_
- Fixed a bug when using the
  :meth:`set_view() <fiftyone.operators.operations.Operations.set_view>`
  method in operators
  `#4198 <https://github.com/voxel51/fiftyone/pull/4198>`_

Zoo

- Added support for loading
  :ref:`YOLOv8 and YOLOv9 segmentation models <ultralytics-instance-segmentation>`
  from the Model Zoo
  `#4220 <https://github.com/voxel51/fiftyone/pull/4220>`_
- Added support for applying
  :ref:`YOLO oriented bounding box models <ultralytics-oriented-bounding-boxes>`
  to FiftyOne datasets
  `#4230 <https://github.com/voxel51/fiftyone/pull/4230>`_,
  `#4238 <https://github.com/voxel51/fiftyone/pull/4238>`_
- Added support for applying
  :ref:`Segment Anything <model-zoo-segment-anything-vitb-torch>` models to the
  frames of video datasets
  `#4229 <https://github.com/voxel51/fiftyone/pull/4229>`_

.. _release-notes-enterprise-v1.5.8:

.. _fiftyone-enterprise-1-5-8:

Voxel51 1.5.8
-------------
*Released March 21, 2024*

Includes all updates from :ref:`FiftyOne 0.23.7 <release-notes-v0.23.7>`.

.. _release-notes-v0.23.7:

FiftyOne 0.23.7
---------------
*Released March 21, 2024*

App

- Updated `Have a Team?` link in the App to point to the
  `Book a demo <https://voxel51.com/book-a-demo/?utm_source=FiftyOneApp>`_ page
  `#4127 <https://github.com/voxel51/fiftyone/pull/4127>`_
- Fixed indexed boolean fields in :ref:`lightning mode <app-lightning-mode>`
  `#4139 <https://github.com/voxel51/fiftyone/pull/4139>`_
- Fixed app crash when many None-valued fields exist in the sample modal
  `#4154 <https://github.com/voxel51/fiftyone/pull/4154>`_

Docs

- Added an :ref:`Albumentations integration <albumentations-integration>` for
  performing data augmentation on FiftyOne datasets
  `#4155 <https://github.com/voxel51/fiftyone/pull/4155>`_
- Added :ref:`Places2 dataset <dataset-zoo-places>` to the zoo
  `#4130 <https://github.com/voxel51/fiftyone/pull/4130>`_
- Added a
  :doc:`zero-shot image classification tutorial </tutorials/zero_shot_classification>`
  `#4133 <https://github.com/voxel51/fiftyone/pull/4133>`_
- :ref:`Improved documentation <enterprise-cloud-credentials>` for configuring AWS
  and GCP cloud credentials
  `#4151 <https://github.com/voxel51/fiftyone/pull/4151>`_
- Added :ref:`YOLOv8, YOLOv9, and YOLO-World <ultralytics-integration>` to the
  FiftyOne Model Zoo
  `#4153 <https://github.com/voxel51/fiftyone/pull/4153>`_
- Added `og:image` meta tag to all documentation pages for better page sharing
  on socials
  `#4173 <https://github.com/voxel51/fiftyone/pull/4173>`_
- Updated the :ref:`lightning mode docs <app-lightning-mode>` to clarify that
  wildcard indexes should not generally be used by default
  `#4138 <https://github.com/voxel51/fiftyone/pull/4138>`_

Plugins and Operators

- Added support for
  :ref:`executing operators programmatically <executing-operators-sdk>` in
  notebook contexts
  `#4134 <https://github.com/voxel51/fiftyone/pull/4134>`_
- Improved execution of operators during loading of the App
  `#4136 <https://github.com/voxel51/fiftyone/pull/4136>`_
- Added a new :ref:`on_dataset_open <operator-config>` hook to auto-execute
  operators when datasets are opened in the App
  `#4137 <https://github.com/voxel51/fiftyone/pull/4137>`_
- Improved performance of operator type resolution by only calling
  :meth:`resolve_input() <fiftyone.operators.operator.Operator.resolve_input>`
  on demand
  `#4152 <https://github.com/voxel51/fiftyone/pull/4152>`_
- Added support for loading saved views by name or slug when using the
  :meth:`set_view() <fiftyone.operators.operations.Operations.set_view>`
  operator
  `#4159 <https://github.com/voxel51/fiftyone/pull/4159>`_ and 
  `#4178 <https://github.com/voxel51/fiftyone/pull/4178>`_
- Added ability to :ref:`trigger builtin operators <operator-execution>` during
  operator execution via
  :meth:`ctx.ops <fiftyone.operators.executor.ExecutionContext.ops>`
  `#4164 <https://github.com/voxel51/fiftyone/pull/4164>`_
- Fixed issue where JS operator input was not validated when calling
  `ctx.trigger()` or `executeOperator()` directly
  `#4170 <https://github.com/voxel51/fiftyone/pull/4170>`_
- Show execution error of an operator in a notification when calling
  `ctx.trigger()` or `executeOperator()` directly 
  `#4170 <https://github.com/voxel51/fiftyone/pull/4170>`_ and 
  `#4178 <https://github.com/voxel51/fiftyone/pull/4178>`_

Core

- Improved :ref:`SuperGradients <super-gradients-integration>` inference
  performance
  `#4149 <https://github.com/voxel51/fiftyone/pull/4149>`_
- Passing a :ref:`grouped collection <groups>` to a method that was not
  specifically designed to handle them now raises better validation errors
  `#4150 <https://github.com/voxel51/fiftyone/pull/4150>`_
- :class:`MediaExporter <fiftyone.utils.data.MediaExporter>` no longer
  re-exports media unnecessarily
  `#4143 <https://github.com/voxel51/fiftyone/pull/4143>`_
- Added explicit support for Python 3.11 and 3.12
  `#4157 <https://github.com/voxel51/fiftyone/pull/4157>`_
- Added a :func:`perform_nms() <fiftyone.utils.labels.perform_nms>` utility for
  non-maximum suppression on object detections
  `#4160 <https://github.com/voxel51/fiftyone/pull/4160>`_
- Improved error message when the given dataset name is unavailable
  `#4161 <https://github.com/voxel51/fiftyone/pull/4161>`_
- Removed use of deprecated non-integer arguments in
  :meth:`take() <fiftyone.core.collections.SampleCollection.take>` and
  :meth:`shuffle() <fiftyone.core.collections.SampleCollection.shuffle>`
  `#4052 <https://github.com/voxel51/fiftyone/pull/4052>`_
- Added ability to change ``map_type`` from the default ``roadmap``
  (`carto-positron <https://plotly.com/python/mapbox-layers/>`_) to
  ``satellite`` (`public USGS map imagery <https://basemap.nationalmap.gov/>`_)
  in :func:`location_scatterplot() <fiftyone.core.plots.plotly.location_scatterplot>`
  `#4075 <https://github.com/voxel51/fiftyone/pull/4075>`_
- Cloning a dataset or view now includes any custom MongoDB indexes
  `#4115 <https://github.com/voxel51/fiftyone/pull/4115>`_

.. _release-notes-enterprise-v1.5.7:

.. _fiftyone-enterprise-1-5-7:

Voxel51 1.5.7
-------------
*Released March 6, 2024*

Includes all updates from :ref:`FiftyOne 0.23.6 <release-notes-v0.23.6>`, plus:

- Improved performance of
  :meth:`values() <fiftyone.core.collections.SampleCollection.values>` when
  using :ref:`API connections <enterprise-api-connection>`
- Improved stability of long-running operations when using
  :ref:`API connections <enterprise-api-connection>`
- Added support for including prefixes when providing
  :ref:`bucket-specific credentials <enterprise-cloud-storage-page>`

.. _release-notes-v0.23.6:

FiftyOne 0.23.6
---------------
*Released March 6, 2024*

What's New

- Added a
  :doc:`dimensionality reduction tutorial </tutorials/dimension_reduction>`
  `#4033 <https://github.com/voxel51/fiftyone/pull/4033>`_
- Added a :doc:`data augmentation tutorial </tutorials/data_augmentation>`
  `#4109 <https://github.com/voxel51/fiftyone/pull/4109>`_
- Added a formal :ref:`Open CLIP integration page <openclip-integration>`
  `#4049 <https://github.com/voxel51/fiftyone/pull/4049>`_
- Documented support for open-world object detection with
  :ref:`YOLO World <ultralytics-open-vocabulary-object-detection>`
  `#4112 <https://github.com/voxel51/fiftyone/pull/4112>`_
- Added support for importing/exporting contours in
  :ref:`YOLO format <YOLOv5Dataset-import>`
  `#4094 <https://github.com/voxel51/fiftyone/pull/4094>`_
- Added cosine metric as an option for
  :ref:`Milvus similarity indexes <milvus-integration>`
  `#4081 <https://github.com/voxel51/fiftyone/pull/4081>`_
- Added support for local files when using the
  :ref:`Label Studio integration <label-studio-local-storage>`
  `#3969 <https://github.com/voxel51/fiftyone/pull/3969>`_
- Removed App dependency on ``_cls`` for embedded documents
  `#4090 <https://github.com/voxel51/fiftyone/pull/4090>`_

Bugs

- Fixed issue with filter counts on video datasets in the App
  `#4095 <https://github.com/voxel51/fiftyone/pull/4095>`_
- Fixed issue with color scheme initialization in the App
  `#4092 <https://github.com/voxel51/fiftyone/pull/4092>`_
- Fixed issue when changing group slice with filters in the App
  `#4098 <https://github.com/voxel51/fiftyone/pull/4098>`_
- Fixed issue with zero-shot detection batching
  `#4108 <https://github.com/voxel51/fiftyone/pull/4108>`_
- Fixed issue with the operator target view utility when no view or sample
  selection is present
  `#4113 <https://github.com/voxel51/fiftyone/pull/4113>`_

.. _fiftyone-enterprise-1-5-6:

Voxel51 1.5.6
-------------
*Released February 14, 2024*

Includes all updates from :ref:`FiftyOne 0.23.5 <release-notes-v0.23.5>`, plus:

- Improved dataset search user experience
- Post login redirects will now send the user to the correct page

.. _release-notes-v0.23.5:

FiftyOne 0.23.5
---------------
*Released February 14, 2024*


What's New

- Added subcounts to search results in the sidebar 
  `#3973 <https://github.com/voxel51/fiftyone/pull/3973>`_
- Added :class:`fiftyone.operators.types.ViewTargetProperty` to make it simpler to add view selection to a :class:`fiftyone.operators.Operator`
  `#4076 <https://github.com/voxel51/fiftyone/pull/4076>`_
- Added support for apply monocular depth estimation transformers from the 
  Hugging Face `transformers` library directly to FiftyOne datasets
  `#4082 <https://github.com/voxel51/fiftyone/pull/4035>`_
  

Bugs

- Fixed an issue where increments were padded improperly 
  `#4035 <https://github.com/voxel51/fiftyone/pull/4035>`_
- Fixed an issue when setting `session.color_scheme`
  `#4060 <https://github.com/voxel51/fiftyone/pull/4060>`_
- Fixed sidebar groups resolution when the dataset app config setting is configured
  `#4064 <https://github.com/voxel51/fiftyone/pull/4064>`_
- Fixed issue when `SelectGroupSlices` view stage is applied with only one slice within video grouped datasets
  `#4066 <https://github.com/voxel51/fiftyone/pull/4066>`_
- Fixed non-default pcd slice rendering in the App
  `#4044 <https://github.com/voxel51/fiftyone/pull/4044>`_
- Dynamic groups configuration options are now only shown when relevant
  `#4068 <https://github.com/voxel51/fiftyone/pull/4068>`_
- Fixed issue with dynamic groups mode pagination
  `#4068 <https://github.com/voxel51/fiftyone/pull/4068>`_
- Enabled tagging in sidebar lightning mode
  `#4048 <https://github.com/voxel51/fiftyone/pull/4048>`_


.. _release-notes-enterprise-v1.5.5:

.. _fiftyone-enterprise-1-5-5:

Voxel51 1.5.5
-------------
*Released January 25, 2024*

Includes all updates from :ref:`FiftyOne 0.23.4 <release-notes-v0.23.4>`, plus:

Bugs

- Fixed a proxy URL bug that prevented custom JS panels from launching

.. _release-notes-v0.23.4:

FiftyOne 0.23.4
---------------
*Released January 25, 2024*

Core

- Added support for passing kwargs directly when creating custom runs
  `#4039 <https://github.com/voxel51/fiftyone/pull/4039>`_

Brain

- Added support for registering
  :ref:`custom visualization methods <brain-visualization-api>`
  `#4038 <https://github.com/voxel51/fiftyone/pull/4038>`_

.. _release-notes-enterprise-v1.5.4:

.. _fiftyone-enterprise-1-5-4:

Voxel51 1.5.4
-------------
*Released January 19, 2024*

Includes all updates from :ref:`FiftyOne 0.23.3 <release-notes-v0.23.3>`, plus:

General

- Optimized
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>` calls
  involving cloud-backed media
- Deployments with their `FIFTYONE_API_URI` environment variable set will now
  display the API URI to users in the Enterprise App
- Improved debug logs by adding the head and tail of large results
- Updated `motor` dependency to 3.3.0

Bugs

- Fixed a regression when exporting cloud-backed media to
  :ref:`CVAT <cvat-integration>` for annotation
- Fixed an issue where API requests were not being prefixed with the correct
  proxy URL
- Fixed running
  :func:`compute_similarity() <fiftyone.brain.compute_similarity>` over API
  connections with the :ref:`MongoDB backend <mongodb-integration>`

.. _release-notes-v0.23.3:

FiftyOne 0.23.3
---------------
*Released January 19, 2024*

News

- Released a :ref:`Hugging Face integration <huggingface-integration>` for
  running inference with `transformers` models on your FiftyOne datasets!
- Released a :ref:`SuperGradients integration <super-gradients-integration>`
  for running inference with YOLO-NAS architectures!

App

- Primitive values in |DynamicEmbeddedDocument| list fields are now displayed
  as comma-separated values (previously displayed as None) in the sample modal
  `#3963 <https://github.com/voxel51/fiftyone/pull/3963>`_
- Improved field visibility's show metadata toggle
  `#3926 <https://github.com/voxel51/fiftyone/pull/3926>`_
- Fixed issues for unknown operator types and defaults
  `#3851 <https://github.com/voxel51/fiftyone/pull/3851>`_
- Miscellaneous saved view improvements
  `#3974 <https://github.com/voxel51/fiftyone/pull/3974>`_
- Fixed a bug where images in the sample modal errored when frame fields were
  added to video slices in mixed datasets
  `#3966 <https://github.com/voxel51/fiftyone/pull/3966>`_
- Fixed in-App sort by similarity for datasets with a color scheme
  `#3966 <https://github.com/voxel51/fiftyone/pull/3958>`_
- Fixed issues where media and other URLs were constructed incorrectly
  `#3976 <https://github.com/voxel51/fiftyone/pull/3976>`_
- Fixed keyboard navigation for dropdowns throughout the App
  `#3965 <https://github.com/voxel51/fiftyone/pull/3965>`_

Brain

- Added support for passing
  :ref:`Hugging Face <huggingface-integration>`,
  :ref:`Ultralytics <ultralytics-integration>`, and
  :ref:`SuperGradients <super-gradients-integration>` models directly brain
  methods
  `#4004 <https://github.com/voxel51/fiftyone/pull/4004>`_
- Added support to :meth:`register_run() <fiftyone.brain.similarity.Similarity.register_run>`
  for configuring whether run cleanup happens
  `#3978 <https://github.com/voxel51/fiftyone/pull/3978>`_
- Added support for passing model kwargs to
  :func:`compute_similarity() <fiftyone.brain.compute_similarity>` and
  :func:`compute_visualization() <fiftyone.brain.compute_visualization>`
- Fixed issues with similarity searches on views and with pre-computed embeddings
  using the :ref:`MongoDB backend <mongodb-integration>`

Core

- Added dynamic batching to bulk writes like
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  `#4015 <https://github.com/voxel51/fiftyone/pull/4015>`_
- Added support for customizing progress bar rendering at method level
  `#3979 <https://github.com/voxel51/fiftyone/pull/3979>`_
- Include sample/frame singletons when clearing dataset cache via
  :meth:`clear_cache() <fiftyone.core.dataset.Dataset.clear_cache>`
  `#4016 <https://github.com/voxel51/fiftyone/pull/4016>`_
- Fixed issues with embedded document field schemas
  `#4002 <https://github.com/voxel51/fiftyone/pull/4002>`_

Models

- Added support for directly passing
  :ref:`Ultralytics models <ultralytics-integration>` models to
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`
- Added GPU support for :ref:`OpenCLIP <model-zoo-open-clip-torch>` models
  `#3986 <https://github.com/voxel51/fiftyone/pull/3986>`_
- Added prompt embedding capabilities to
  :ref:`OpenCLIP <model-zoo-open-clip-torch>` models
  `#3960 <https://github.com/voxel51/fiftyone/pull/3960>`_

Plugins

- Added a builtin `delete_selected_labels` operator
  `#4001 <https://github.com/voxel51/fiftyone/pull/4001>`_
- Updated
  :attr:`ctx.selected_labels <fiftyone.operators.executor.ExecutionContext.selected_labels>`
  format to be consistent with other SDK methods
  `#3998 <https://github.com/voxel51/fiftyone/pull/3998>`_

Tutorials

- Added a
  :doc:`monocular depth estimation </tutorials/monocular_depth_estimation>`
  tutorial
  `#3991 <https://github.com/voxel51/fiftyone/pull/3991>`_

.. _release-notes-enterprise-v1.5.3:

.. _fiftyone-enterprise-1-5-3:

Voxel51 1.5.3
-------------
*Released December 21, 2023*

Includes all updates from :ref:`FiftyOne 0.23.2 <release-notes-v0.23.2>`, plus:

General

- Improved performance of
  :meth:`add_samples() <fiftyone.core.dataset.Dataset.add_samples>`,
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`,
  :meth:`compute_metadata() <fiftyone.core.collections.SampleCollection.compute_metadata>`,
  and other large batched computations when using
  :ref:`API connections <enterprise-api-connection>`
- Added `label` as a searchable field for delegated operations
- Fixed issue where invalid tokens were not causing redirects
- Re-running a delegated operation now uses dataset ID instead of name
- Trimmed API logging of large batch SDK operations

.. _release-notes-v0.23.2:

FiftyOne 0.23.2
---------------
*Released December 21, 2023*

News

- Added :ref:`OpenCLIP <model-zoo-open-clip-torch>` to the FiftyOne Model Zoo!
  `#3925 <https://github.com/voxel51/fiftyone/pull/3925>`_

App

- Added support for frames-as-videos in nested groups
  `#3935 <https://github.com/voxel51/fiftyone/pull/3935>`_
- Fixed an issue where embeddings legend did not display full names
  `#3927 <https://github.com/voxel51/fiftyone/pull/3927>`_
- Added a toggle to show/hide fields in the sample modal that have undefined
  values
  `#3937 <https://github.com/voxel51/fiftyone/pull/3937>`_
- Fixed an issue with the Lightning threshold reset button
  `#3933 <https://github.com/voxel51/fiftyone/pull/3933>`_
- Fixed an issue where similarity search only worked on the default group slice
  `#3912 <https://github.com/voxel51/fiftyone/pull/3912>`_
- Fixed issue where users could not select scalar fields in the sidebar
  `#3938 <https://github.com/voxel51/fiftyone/pull/3938>`_

Core

- Added configurable batching choices to optimize throughput for operations like
  :meth:`add_samples() <fiftyone.core.dataset.Dataset.add_samples>`
  `#3923 <https://github.com/voxel51/fiftyone/pull/3923>`_
- IoU computations for non-filled polylines now uses keypoint similarity
  `#3930 <https://github.com/voxel51/fiftyone/pull/3930>`_
- Optimized bulk write database operations like
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  `#3942 <https://github.com/voxel51/fiftyone/pull/3942>`_
- Added configurable batch sizes to bulk write operations
  `#3944 <https://github.com/voxel51/fiftyone/pull/3944>`_
- Added builtin support for Ubuntu 23
  `#3936 <https://github.com/voxel51/fiftyone/pull/3936>`_
- Fixed an issue where exporting patches would have incorrect path names
  `#3921 <https://github.com/voxel51/fiftyone/pull/3921>`_
- Removed loading from mongoengine cache
  `#3922 <https://github.com/voxel51/fiftyone/pull/3922>`_
- Fixed overwriting dataset metadata with empty values during import
  `#3913 <https://github.com/voxel51/fiftyone/pull/3913>`_

Annotation

- Added support for annotating multiple label fields using the Label Studio
  backend
  `#3895 <https://github.com/voxel51/fiftyone/pull/3895>`_

Plugins

- Added support for
  :ref:`delegating function calls <delegating-function-calls>` via the new
  `@voxel51/utils/delegate <https://github.com/voxel51/fiftyone-plugins/pull/98>`_
  operator
  `#3939 <https://github.com/voxel51/fiftyone/pull/3939>`_
- Added the ability to search multiple fields in a delegated operation list
  query
  `#3892 <https://github.com/voxel51/fiftyone/pull/3892>`_
- Delegated operators now reference datasets by ID rather than name for
  robustness to dataset name changes
  `#3920 <https://github.com/voxel51/fiftyone/pull/3920>`_
- Improved validation for the builtin `delete_selected_samples` and
  `clone_selected_samples` operators
  `#3914 <https://github.com/voxel51/fiftyone/pull/3914>`_
- Fixed backwards compatibility issues with `ctx.secrets`
  `#3908 <https://github.com/voxel51/fiftyone/pull/3908>`_
- Fixed issue with JS plugin App configs
  `#3924 <https://github.com/voxel51/fiftyone/pull/3924>`_

.. _release-notes-enterprise-v1.5.2:

.. _fiftyone-enterprise-1-5-2:

Voxel51 1.5.2
-------------
*Released December 11, 2023*

Bugs

- Avoid creating non-existent database indexes on API startup
- Avoid errors when archiving snapshots with corrupted run results

.. _release-notes-enterprise-v1.5.1:

.. _fiftyone-enterprise-1-5-1:

Voxel51 1.5.1
-------------
*Released December 8, 2023*

Includes all updates from :ref:`FiftyOne 0.23.1 <release-notes-v0.23.1>`

.. _release-notes-v0.23.1:

FiftyOne 0.23.1
---------------
*Released December 8, 2023*

App

- Fixed Python 3.8 installations
  `#3905 <https://github.com/voxel51/fiftyone/pull/3905>`_
- Fixed App error pages
  `#3903 <https://github.com/voxel51/fiftyone/pull/3903>`_
- Fixed `session.dataset = None`
  `#3890 <https://github.com/voxel51/fiftyone/pull/3890>`_

Core

- Fixed inferring doubly-nested dynamic list field types
  `#3900 <https://github.com/voxel51/fiftyone/pull/3900>`_
- Fixed
  :meth:`compute_metadata() <fiftyone.core.collections.SampleCollection.compute_metadata>`
  when `Pillow<7` is installed
  `#3897 <https://github.com/voxel51/fiftyone/pull/3897>`_
- Fixed default group indexes creation when importing a
  :ref:`FiftyOneDataset <FiftyOneDataset-import>`
  `#3894 <https://github.com/voxel51/fiftyone/pull/3894>`_

.. _release-notes-enterprise-v1.5.0:

.. _fiftyone-enterprise-1-5-0:

Voxel51 1.5.0
-------------
*Released December 6, 2023*

Includes all updates from :ref:`FiftyOne 0.23.0 <release-notes-v0.23.0>`, plus:

Features

- Added support for archiving older
  :ref:`dataset snapshots <dataset-versioning-snapshot-archival>` to cold
  storage
- Added support for executing operators on
  :ref:`dataset snapshots <dataset_versioning>`
- Added support for uploading
  :ref:`multiple sets of cloud credentials <enterprise-cloud-storage-page>`, some of
  which may only apply to data in certain bucket(s)
- Added support for uploading media :ref:`to Labelbox <labelbox-integration>`
  directly from S3 buckets
- Added support for executing the builtin ``open_dataset`` operator in the
  Enterprise UI
- Added support for executing operators when viewing datasets with no samples,
  for example to add media/labels to the dataset from within the App
- Added support for :ref:`editing the label <enterprise-runs-renaming>` of a
  delegated operation
- Added support for manually marking delegated operations
  :ref:`as failed <enterprise-runs-mark-as-failed>`
- Added support for
  :ref:`monitoring the progress <enterprise-runs-monitoring-progress>`
  of delegated operations
- Improved handling of plugin secrets
- Added the ability to attach authorization tokens to media/asset requests
- Added new filter options to the dataset listing page
- Filters/searches on the dataset listing page are now persisted through URL
  query parameters
- Validate regexes before searching datasets to stop hard crashes
- Enforce exact version of ``auth0`` python package
- Added debug logging on API startup

Bugs

- Fixed an issue with the :ref:`Runs page <enterprise-runs-page>` when viewing
  delegated operations that were scheduled via the SDK
- Users with special access to a dataset are now displayed properly
- Fixed an issue when loading certain datasets with saved
  :ref:`color schemes <app-color-schemes>` in the Enterprise UI
- Fixed an issue on the dataset listing page where the page size menu would
  sometimes stay open after making a selection
- Fixed an issue when downloading plugins via the API that contain bytes data
  or ``.pyc`` files
- Fixed an issue where certain disabled operators were not correctly appearing
  as disabled in the operator browser
- Improved reliability of similarity sort actions

.. _release-notes-v0.23.0:

FiftyOne 0.23.0
---------------
*Released December 6, 2023*

News

- Released a :ref:`Redis integration <redis-integration>` for native text and
  image searches on FiftyOne datasets!
- Released a :ref:`MongoDB integration <mongodb-integration>` for native text
  and image searches on FiftyOne datasets!
- Released a :ref:`V7 integration <v7-integration>` for annotating FiftyOne
  datasets!

App

- Added a new :ref:`Lightning mode <app-lightning-mode>` to the App sidebar
  that provides an optimized filtering experience for large datasets
  `#3807 <https://github.com/voxel51/fiftyone/pull/3807>`_
- Added support for viewing image groups :ref:`as a video <app-dynamic-groups>`
  `#3812 <https://github.com/voxel51/fiftyone/pull/3812>`_
- Added support for configuring custom color schemes for
  :ref:`semantic segmentation <semantic-segmentation>` labels via the
  :ref:`color scheme editor <app-color-schemes>`
  `#3727 <https://github.com/voxel51/fiftyone/pull/3727>`_
- Added support for configuring custom :ref:`Heatmap <heatmaps>` colorscales
  via the :ref:`color scheme editor <app-color-schemes>`
  `#3804 <https://github.com/voxel51/fiftyone/pull/3804>`_
- Improved rendering and customizability of label tags in the
  :ref:`color scheme <app-color-schemes>`
  `#3622 <https://github.com/voxel51/fiftyone/pull/3622>`_
- Added an empty dataset landing page that allows for importing media and/or
  labels to the dataset from the App by running operators
  `#3766 <https://github.com/voxel51/fiftyone/pull/3766>`_
- Added a landing page that appears when no dataset is currently selected that
  allows for creating/opening datasets in the App by running operators
  `#3766 <https://github.com/voxel51/fiftyone/pull/3766>`_
- Added support for executing operators when the sample modal is open
  `#3747 <https://github.com/voxel51/fiftyone/pull/3747>`_
- Added a keyboard shortcut for batch selecting samples in grid and modal
  `#3718 <https://github.com/voxel51/fiftyone/pull/3718>`_
- Made field visibility's selections persistent across page refreshes
  `#3646 <https://github.com/voxel51/fiftyone/pull/3646>`_
- Introduced error alert for view bar errors in view stages
  `#3613 <https://github.com/voxel51/fiftyone/pull/3613>`_
- Ensure that the last used brain key is loaded by default in the similarity
  search menu
  `#3714 <https://github.com/voxel51/fiftyone/pull/3714>`_
- Added support for launching the App with a non-default browser
  `#3789 <https://github.com/voxel51/fiftyone/pull/3789>`_
- Upgraded ``werkzeug`` from 2.0.3 to 3.0.1 in requirements for improved
  compatibility
  `#3723 <https://github.com/voxel51/fiftyone/pull/3723>`_

Core

- Adding support for registering
  :ref:`custom evaluation methods <custom-evaluation-backends>`
  `#3695 <https://github.com/voxel51/fiftyone/pull/3695>`_
- Optimized the
  :meth:`compute_metadata() <fiftyone.core.collections.SampleCollection.compute_metadata>`
  implementation
  `#3801 <https://github.com/voxel51/fiftyone/pull/3801>`_
- Added full support for working with images that use ``EXIF`` tags
  `#3824 <https://github.com/voxel51/fiftyone/pull/3824>`_
- Added support for parsing and exporting visibility attribute for keypoints in
  :ref:`COCO format <COCODetectionDataset-export>`
  `#3808 <https://github.com/voxel51/fiftyone/pull/3808>`_

Plugins

- Added ``ctx.current_sample`` to operator's
  :class:`ExecutionContext <fiftyone.operators.executor.ExecutionContext>` to
  support applying operators to the current sample open in the App modal
  `#3792 <https://github.com/voxel51/fiftyone/pull/3792>`_
- Added support for configuring an operator's available
  :ref:`execution options <operator-execution-options>` in cases where
  immediate and/or delegated execution should be available
  `#3839 <https://github.com/voxel51/fiftyone/pull/3839>`_
- Added support for :ref:`programmatically executing <executing-operators-sdk>`
  generator operators via the SDK
  `#3803 <https://github.com/voxel51/fiftyone/pull/3803>`_
- Added a builtin ``clear_sample_field`` operator for clearing sample fields
  `#3800 <https://github.com/voxel51/fiftyone/pull/3800>`_
- Loosened the
  :class:`OperatorConfig <fiftyone.operators.operator.OperatorConfig>`
  constructor signature for enhanced forward/backward compatibility
  `#3786 <https://github.com/voxel51/fiftyone/pull/3786>`_
- Fixed an issue where operator form defaults were not always applied
  `#3777 <https://github.com/voxel51/fiftyone/pull/3777>`_
- Improved handling of fields in operator forms
  `#3728 <https://github.com/voxel51/fiftyone/pull/3728>`_
- Improved default value control in operator forms
  `#3371 <https://github.com/voxel51/fiftyone/pull/3371>`_

Annotation

- Updated the :ref:`Labelbox integration <labelbox-integration>` to support the
  latest version of the Labelbox API
  `#3781 <https://github.com/voxel51/fiftyone/pull/3781>`_
- Removed the need for prepending sequence numbers to filenames when uploading
  images to the :ref:`CVAT integration <cvat-integration>` with sufficiently
  new versions of the CVAT SDK
  `#3823 <https://github.com/voxel51/fiftyone/pull/3823>`_

Bugs

- Improved the implementation of saved view loading in the App
  `#3788 <https://github.com/voxel51/fiftyone/pull/3788>`_
- Fixed an issue where typing the backtick key would close the operator palette
  `#3790 <https://github.com/voxel51/fiftyone/pull/3790>`_
- Fixed orthographic projection bug for more accurate 3D rendering
  `#3864 <https://github.com/voxel51/fiftyone/pull/3864>`_
- Addressed missing notifications when scheduling certain delegated operations
  from the App
  `#3861 <https://github.com/voxel51/fiftyone/pull/3861>`_
- Resolved issues with generator operators
  `#3861 <https://github.com/voxel51/fiftyone/pull/3861>`_
- Fixed operator form exception when ``onChange`` is missing
  `#3840 <https://github.com/voxel51/fiftyone/pull/3840>`_
- Corrected operator form crash and changed field re-render
  `#3833 <https://github.com/voxel51/fiftyone/pull/3833>`_
- Fixed select/show samples builtin operator for better sample management
  `#3818 <https://github.com/voxel51/fiftyone/pull/3818>`_
- Addressed hidden validation error bug for more accurate error handling
  `#3776 <https://github.com/voxel51/fiftyone/pull/3776>`_
- Fixed issue with custom colors when switching between name and list
  `#3847 <https://github.com/voxel51/fiftyone/pull/3847>`_
- Various improvements and fixes around color management
  `#3649 <https://github.com/voxel51/fiftyone/pull/3649>`_
- Resolved issue where tag labels in multiple samples could only tag labels in
  the last sample
  `#3858 <https://github.com/voxel51/fiftyone/pull/3858>`_
- Prevent operator list from rendering behind the sample modal
  `#3757 <https://github.com/voxel51/fiftyone/pull/3757>`_
- Fixed boolean not displayed in modal view sidebar entry for consistent data
  representation
  `#3713 <https://github.com/voxel51/fiftyone/pull/3713>`_
- Fixed random seed issue when creating
  :class:`Take <fiftyone.core.stages.Take>` view stages in the App
  `#3855 <https://github.com/voxel51/fiftyone/pull/3855>`_
- Fixed dynamically grouped views for non-group parent media types of grouped datasets
  `#3798 <https://github.com/voxel51/fiftyone/pull/3798>`_
- Addressed media fields issues for more reliable media handling
  `#3722 <https://github.com/voxel51/fiftyone/pull/3722>`_
- Fixed an issue with selecting group slices in views that contain a
  :class:`Select <fiftyone.core.stages.Select>` view stage
  `#3852 <https://github.com/voxel51/fiftyone/pull/3852>`_
- Fixed an issue with view reloading for datasets that have saved views
  `#3838 <https://github.com/voxel51/fiftyone/pull/3838>`_
- Fixed rendering of semantic segmentation masks within
  |DynamicEmbeddedDocument| fields
  `#3825 <https://github.com/voxel51/fiftyone/pull/3825>`_
- Resolved an issue with the slice/group statistics selector where no default
  option is selected
  `#3698 <https://github.com/voxel51/fiftyone/pull/3698>`_
- Fixed various issues with builtin operators
  `#3817 <https://github.com/voxel51/fiftyone/pull/3817>`_
- Addressed a potential data duplication issue when merging in-memory samples
  into grouped datasets
  `#3816 <https://github.com/voxel51/fiftyone/pull/3816>`_
- Resolved possible malformed :ref:`FiftyOneDataset <FiftyOneDataset-export>`
  format exports due to concurrent edits
  `#3726 <https://github.com/voxel51/fiftyone/pull/3726>`_
- Fixed the plugin cache check
  `#3676 <https://github.com/voxel51/fiftyone/pull/3676>`_
- Fixed an error when pressing the esc key in the App
  `#3662 <https://github.com/voxel51/fiftyone/pull/3662>`_

.. _release-notes-enterprise-v1.4.5:

.. _fiftyone-enterprise-1-4-5:

Voxel51 1.4.5
-------------
*Released November 21, 2023*

General

- Added debug log events to API server startup

.. _release-notes-enterprise-v1.4.4:

.. _fiftyone-enterprise-1-4-4:

Voxel51 1.4.4
-------------
*Released November 3, 2023*

Includes all updates from :ref:`FiftyOne 0.22.3 <release-notes-v0.22.3>`, plus:

General

- Optimized iterator operations such as export
- Improved plugin upload reliability
- Further improved dataset listing queries

Bugs

- Fixed clips, frames, and patches views for grouped datasets in the App
- Fixed cloud credential initialization during deployment restarts
- Fixed snapshot diff computation in large datasets with MongoDB < v6.0

.. _release-notes-v0.22.3:

FiftyOne 0.22.3
---------------
*Released November 3, 2023*

Core

- Optimized
  :meth:`sort_by_similarity() <fiftyone.core.collections.SampleCollection.sort_by_similarity>`
  `#3733 <https://github.com/voxel51/fiftyone/pull/3733>`_

App

- Fixed rendering of :class:`BooleanFields <fiftyone.core.fields.BooleanField>`
  in the sample modal
  `#3720 <https://github.com/voxel51/fiftyone/pull/3720>`_
- Optimized the :ref:`Embeddings panel <app-embeddings-panel>`
  `#3733 <https://github.com/voxel51/fiftyone/pull/3733>`_
- Fixed :ref:`media field <app-multiple-media-fields>` changes in the sample modal
  `#3735 <https://github.com/voxel51/fiftyone/pull/3735>`_
- Fixed sidebar reordering edge case
  `#3753 <https://github.com/voxel51/fiftyone/pull/3753>`_
- Fixed the :ref:`Operator browser <using-operators>` in the sample modal
  `#3764 <https://github.com/voxel51/fiftyone/pull/3764>`_
- Fixed :ref:`3D detections <app-3d-orthographic-projections>` in the grid
  `#3761 <https://github.com/voxel51/fiftyone/pull/3761>`_

Brain

- Optimized similarity backends when performing KNN queries against their
  entire indexes
- Fixed performing similarity queries on filtered views in the
  :ref:`LanceDB integration <lancedb-integration>`
- Fixed calling
  :meth:`remove_from_index() <fiftyone.brain.similarity.SimilarityIndex.remove_from_index>`
  on an index that uses the ``embeddings_field`` parameter
- Fixed
  :meth:`compute_embeddings() <fiftyone.core.collections.SampleCollection.compute_embeddings>`
  when ``skip_existing=True`` is provided

Plugins

- Fixed ``on_startup`` :ref:`Operator execution <using-operators>`
  `#3731 <https://github.com/voxel51/fiftyone/pull/3731>`_
- Fixed ``selected_labels`` in :ref:`Operator contexts <using-operators>`
  `#3740 <https://github.com/voxel51/fiftyone/pull/3740>`_
- Improved :ref:`Operator placements <using-operators>`
  `#3742 <https://github.com/voxel51/fiftyone/pull/3742>`_
- Fixed ``async`` generator results in
  :ref:`delegated operations <fiftyone-plugins>`
  `#3754 <https://github.com/voxel51/fiftyone/pull/3754>`_
- Fixed ``ctx.secrets`` in
  :meth:`resolve_input() <fiftyone.operators.operator.Operator.resolve_input>`
  `#3759 <https://github.com/voxel51/fiftyone/pull/3759>`_

CLI

- Added :ref:`fiftyone delegated fail <cli-fiftyone-delegated-fail>` and
  :ref:`fiftyone delegated delete <cli-fiftyone-delegated-delete>` commands
  `#3721 <https://github.com/voxel51/fiftyone/pull/3721>`_

.. _release-notes-enterprise-v1.4.3:

.. _fiftyone-enterprise-1-4-3:

Voxel51 1.4.3
-------------
*Released October 20, 2023*

Includes all updates from :ref:`FiftyOne 0.22.2 <release-notes-v0.22.2>`, plus:

General

- Improved dataset listing queries
- Improved error handling when listing datasets
- Fixed issues with offline access and auth errors requiring cookies to be
  cleared manually
- Reduced max export size of datasets to 100MB
- Users will now only *see an operator* if their role meets the required role

.. _release-notes-v0.22.2:

FiftyOne 0.22.2
---------------
*Released October 20, 2023*

Core

- Added a `fiftyone_max_thread_pool_workers` option to the
  :ref:`FiftyOne config <configuring-fiftyone>`
  `#3654 <https://github.com/voxel51/fiftyone/pull/3654>`_
- Added a `fiftyone_max_process_pool_workers` option to the
  :ref:`FiftyOne config <configuring-fiftyone>`
  `#3654 <https://github.com/voxel51/fiftyone/pull/3654>`_
- Added support for directly calling
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>` on
  :ref:`patches views <object-patches-views>` to export image patches
  `#3651 <https://github.com/voxel51/fiftyone/pull/3651>`_
- Fixed an `issue <https://github.com/voxel51/fiftyone/issues/3688>`_ where
  CVAT import fails when ``insert_new`` is ``False``
  `#3691 <https://github.com/voxel51/fiftyone/pull/3691>`_

App

- Fixed dataset recreation across processes
  `#3655 <https://github.com/voxel51/fiftyone/pull/3655>`_
- Fixed the :attr:`Session.url <fiftyone.core.session.session.Session>`
  property in Colab
  `#3645 <https://github.com/voxel51/fiftyone/pull/3645>`_
- Fixed converting to patches in :ref:`grouped datasets <groups>` when sidebar
  filters are present
  `#3666 <https://github.com/voxel51/fiftyone/pull/3666>`_
- Fixed browser cache issues when upgrading
  `#3683 <https://github.com/voxel51/fiftyone/pull/3683>`_

Plugins

- Use a fallback icon when an operator cannot be executed
  `#3661 <https://github.com/voxel51/fiftyone/pull/3661>`_
- :class:`FileView <fiftyone.operators.types.FileView>` now captures content as
  well as filename and type of the
  :class:`UploadedFile <fiftyone.operators.types.UploadedFile>`
  `#3679 <https://github.com/voxel51/fiftyone/pull/3679>`_
- Fixed issue where the ``fiftyone delegated launch`` CLI command would print
  confusing errors
  `#3694 <https://github.com/voxel51/fiftyone/pull/3694>`_
- Added a :func:`list_operators() <fiftyone.operators.list_operators>` utility
  for listing operators
  `#3694 <https://github.com/voxel51/fiftyone/pull/3694>`_
- Added a :func:`operator_exists() <fiftyone.operators.operator_exists>`
  utility for checking if an operator exists
  `#3694 <https://github.com/voxel51/fiftyone/pull/3694>`_
- :class:`Number <fiftyone.operators.types.Number>` properties now support
  ``min`` and ``max`` options in various views and validation
  `#3684 <https://github.com/voxel51/fiftyone/pull/3684>`_
- Improved validation of primitive types in operators
  `#3685 <https://github.com/voxel51/fiftyone/pull/3685>`_
- Fixed issue where non-required property validated as required
  `#3701 <https://github.com/voxel51/fiftyone/pull/3701>`_
- Fixed an issue where plugin cache was not cleared when a plugin was deleted
  `#3700 <https://github.com/voxel51/fiftyone/pull/3700>`_
- :class:`File <fiftyone.operators.types.File>` now uses
  :class:`FileExplorerView <fiftyone.operators.types.FileExplorerView>` by
  default
  `#3656 <https://github.com/voxel51/fiftyone/pull/3656>`_

Zoo

- Fixed issue preventing :ref:`DINOv2 <dinov2-example>` models from being
  loaded
  `#3660 <https://github.com/voxel51/fiftyone/pull/3690>`_

.. _release-notes-enterprise-v1.4.2:

.. _fiftyone-enterprise-1-4-2:

Voxel51 1.4.2
-------------
*Released October 6, 2023*

Includes all updates from :ref:`FiftyOne 0.22.1 <release-notes-v0.22.1>`, plus:

General

- Error messages now clearly indicate when attempting to use a duplicate
  key on datasets a user does not have access to
- Fixed issue with setting default access permissions for new datasets
- Deleting a dataset now deletes all dataset-related references
- Default fields now populate properly when creating a new dataset regardless
  of client
- Improved complex/multi collection aggregations in the api client
- Fixed issue where users could not list other users within their own org
- Snapshots now properly include all run results
- Fixed issue where reverting a snapshot behaved incorrectly in some cases
- Fixed Python 3.7 support in the fiftyone-teams SDK

App

- Searching users has been improved
- Resolved issue with recent views not displaying properly

.. _release-notes-v0.22.1:

FiftyOne 0.22.1
---------------
*Released October 6, 2023*

App

- Fixed empty detection instance masks
  `#3559 <https://github.com/voxel51/fiftyone/pull/3559>`_
- Fixed a visual issue with scrollbars
  `#3605 <https://github.com/voxel51/fiftyone/pull/3605>`_
- Fixed a bug with color by index for videos
  `#3606 <https://github.com/voxel51/fiftyone/pull/3606>`_
- Fixed an issue where |Detections| (and other label types) subfields were
  properly handling primitive types
  `#3577 <https://github.com/voxel51/fiftyone/pull/3577>`_
- Fixed an issue launching the App in Databrick notebooks
  `#3609 <https://github.com/voxel51/fiftyone/pull/3609>`_

Core

- Resolved groups aggregation issue resulting in unstable ordering of documents
  `#3641 <https://github.com/voxel51/fiftyone/pull/3614>`_
- Fixed an issue where group indexes were not created against the correct `id`
  property
  `#3627 <https://github.com/voxel51/fiftyone/pull/3627>`_
- Fixed issue with empty segmentation mask conversion in COCO-formatted datasets
  `#3595 <https://github.com/voxel51/fiftyone/pull/3595/commits/ad0607aeabbd5d6dcbcfccc622ee5caf1f71f930>`_

Plugins

- Added a new :mod:`fiftyone.plugins.utils` module that provides common
  utilities for plugin development
  `#3612 <https://github.com/voxel51/fiftyone/pull/3612>`_
- Re-enabled text-only placement support when icon is not available
  `#3593 <https://github.com/voxel51/fiftyone/pull/3593>`_
- Added read-only support for
  :class:`FileExplorerView <fiftyone.operators.types.FileExplorerView>`
  `#3639 <https://github.com/voxel51/fiftyone/pull/3597>`_
- The ``fiftyone delegated launch`` CLI command will now only run one operation
  at a time
  `#3615 <https://github.com/voxel51/fiftyone/pull/3615>`_
- Fixed an issue where custom component props were not supported
  `#3595 <https://github.com/voxel51/fiftyone/pull/3549>`_
- Fixed issue where ``selected_labels`` were missing from the
  :class:`ExecutionContext <fiftyone.operators.executor.ExecutionContext>`
  during
  :meth:`resolve_input() <fiftyone.operators.operator.Operator.resolve_input>`
  and
  :meth:`resolve_output() <fiftyone.operators.operator.Operator.resolve_output>`
  `#3575 <https://github.com/voxel51/fiftyone/pull/3574>`_

.. _release-notes-enterprise-v1.4.1:

.. _fiftyone-enterprise-1-4-1:

Voxel51 1.4.1
-------------
*Released September 21, 2023*

Bugs

- Patched a regression that prevented the Enterprise App from working behind proxies

.. _release-notes-enterprise-v1.4.0:

.. _fiftyone-enterprise-1-4-0:

Voxel51 1.4.0
-------------
*Released September 20, 2023*

Includes all updates from :ref:`FiftyOne 0.22.0 <release-notes-v0.22.0>`, plus:

News

- Added support for :ref:`dataset versioning <dataset_versioning>`!
- Added support for scheduling
  :ref:`delegated operations <enterprise-delegated-operations>` via the App

App

- Admins can now :ref:`upload secrets <enterprise-secrets>` via the UI which are
  made available to all plugins and delegated operations at runtime
- Optimized page load times when accessing the Team Settings page
- Optimized page load times when opening a dataset for the first time in a new
  web session

.. _release-notes-v0.22.0:

FiftyOne 0.22.0
---------------
*Released September 20, 2023*

News

- Added a native
  :ref:`Ultralytics integration <ultralytics-integration>`!
  `#3451 <https://github.com/voxel51/fiftyone/pull/3451>`_
- Added support for scheduling :ref:`delegated operations <fiftyone-plugins>`
  from within the App!
  `#3312 <https://github.com/voxel51/fiftyone/pull/3312>`_

App

- Updated the :ref:`Histograms panel <app-histograms-panel>` to only render one
  field at a time to improve performance
  `#3419 <https://github.com/voxel51/fiftyone/pull/3419>`_
- Gracefully fallback to `filepath` if a dataset's
  :attr:`app_config <fiftyone.core.dataset.Dataset.app_config>` has a custom
  grid media field that has been excluded from the current view
  `#3498 <https://github.com/voxel51/fiftyone/pull/3498>`_
- Improved rendering of 2D polylines
  `#3476 <https://github.com/voxel51/fiftyone/pull/3476>`_
- Prevented unnecessary page reloads when clearing selections in the
  :ref:`Embeddings panel <app-embeddings-panel>`
  `#3507 <https://github.com/voxel51/fiftyone/pull/3507>`_
- Removed unnecessary page reloads when resetting field visibility filters
  `#3441 <https://github.com/voxel51/fiftyone/pull/3441>`_
- Fixed an off-by-one bug when paging in the sample grid
  `#3416 <https://github.com/voxel51/fiftyone/pull/3416>`_
- Fixed a bug when applying field visibility filters to fields of type
  |DateField| and |DateTimeField|
  `#3418 <https://github.com/voxel51/fiftyone/pull/3418>`_
- Fixed a bug when changing slices for grouped datasets in the sample modal
  when sidebar filters have been applied
  `#3545 <https://github.com/voxel51/fiftyone/pull/3545>`_
- Fixed a bug when visualizing dynamic groupings of grouped datasets with
  sparse (missing) slices
  `#3470 <https://github.com/voxel51/fiftyone/pull/3470>`_
- Fixed a bug that prevented the group media visibility dropdown from opening
  `#3480 <https://github.com/voxel51/fiftyone/pull/3480>`_
- Fixed a bug where attributes of grouped samples were missing in the modal
  `#3436 <https://github.com/voxel51/fiftyone/pull/3436>`_

Core

- Added support for grouping by compound keys using
  :meth:`group_by() <fiftyone.core.collections.SampleCollection.group_by>`
  `#3515 <https://github.com/voxel51/fiftyone/pull/3515>`_
- Added `create_index=False` options to
  :meth:`sort_by() <fiftyone.core.collections.SampleCollection.sort_by>` and
  :meth:`group_by() <fiftyone.core.collections.SampleCollection.group_by>`
  `#3515 <https://github.com/voxel51/fiftyone/pull/3515>`_
- Added a new `tags` filter option to
  :func:`list_datasets() <fiftyone.core.dataset.list_datasets>`
  `#3492 <https://github.com/voxel51/fiftyone/pull/3492>`_
- Added a :mod:`fiftyone.core.storage` module that provides a common interface
  for filesystem I/O
  `#3406 <https://github.com/voxel51/fiftyone/pull/3406>`_
- Added dataset tag and label filters when exporting datasets
  :ref:`via the CLI <cli-fiftyone-datasets-export>`
  `#3412 <https://github.com/voxel51/fiftyone/pull/3412>`_
- Added support for running FiftyOne in podman containers
  `#3483 <https://github.com/voxel51/fiftyone/pull/3483>`_
- Optimized the
  :func:`list_datasets(info=True) <fiftyone.core.dataset.list_datasets>`
  implementation
  `#3528 <https://github.com/voxel51/fiftyone/pull/3528>`_
- Added support for providing frame sizes when constructing
  :ref:`rotated boxes <rotated-bounding-boxes>` and :ref:`cuboids <cuboids>`
  `#3409 <https://github.com/voxel51/fiftyone/pull/3409>`_
- Fixed a bug with automatic non-persistent dataset cleanup when running
  MongoDB v4.4 and later
  `#3486 <https://github.com/voxel51/fiftyone/pull/3486>`_
- Fixed a bug where default indexes for grouped datasets were not created via
  :meth:`clone() <fiftyone.core.dataset.Dataset.clone>` and
  :meth:`merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>`
  `#3515 <https://github.com/voxel51/fiftyone/pull/3515>`_
- Fixed a bug where NaNs were causing orthographic projection computations to
  crash
  `#3427 <https://github.com/voxel51/fiftyone/pull/3427>`_
- Fixed a bug with the :ref:`OpenLABEL importer <OpenLABELImageDataset-import>`
  when given incomplete keypoint skeletons
  `#3429 <https://github.com/voxel51/fiftyone/pull/3429>`_

Plugins

- Added a new
  :class:`FileExplorerView <fiftyone.operators.types.FileExplorerView>` type
  that allows for browsing file systems and selecting files or directories
  `#3459 <https://github.com/voxel51/fiftyone/pull/3459>`_
- Added `ctx.secrets` to plugins
  `#3453 <https://github.com/voxel51/fiftyone/pull/3453>`_
- Added a builtin `set_progress` operator
  `#3516 <https://github.com/voxel51/fiftyone/pull/3516>`_
- Fixed broken wiring of the
  :class:`MarkdownView <fiftyone.operators.types.MarkdownView>`,
  :class:`SwitchView <fiftyone.operators.types.SwitchView>`, and
  :class:`Placement <fiftyone.operators.types.Placement>` components
  `#3537 <https://github.com/voxel51/fiftyone/pull/3537>`_

Zoo

- Graceful handling of empty prompts when using
  :ref:`Segment Anything <model-zoo-segment-anything-vitb-torch>` models
  `#3505 <https://github.com/voxel51/fiftyone/pull/3505>`_
- Fixed bugs where
  :ref:`Segment Anything <model-zoo-segment-anything-vitb-torch>` model weights
  were not loaded and auto-inference would only return one set of masks
  `#3465 <https://github.com/voxel51/fiftyone/pull/3465>`_

.. _release-notes-enterprise-v1.3.6:

.. _fiftyone-enterprise-1-3-6:

Voxel51 1.3.6
-------------
*Released August 8, 2023*

Includes all updates from :ref:`FiftyOne 0.21.6 <release-notes-v0.21.6>`.

.. _release-notes-v0.21.6:

FiftyOne 0.21.6
---------------
*Released August 8, 2023*

App

- Fixed the Embeddings panel
  `#3401 <https://github.com/voxel51/fiftyone/pull/3401>`_
- Fixed a bug when using the sidebar to filter views that have selected fields
  `#3405 <https://github.com/voxel51/fiftyone/pull/3405>`_

.. _release-notes-enterprise-v1.3.5:

.. _fiftyone-enterprise-1-3-5:

Voxel51 1.3.5
-------------
*Released August 7, 2023*

Includes all updates from :ref:`FiftyOne 0.21.5 <release-notes-v0.21.5>`, plus:

App

- Fixed a bug with :ref:`dataset search <enterprise-homepage>` where suggestions may
  not appear when matches across multiple types collide
- Upgraded the :ref:`Plugin configuration UI <enterprise-plugins>` to better explain
  the available Operator permission configuration options

SDK

- Significant performance optimizations by introducing cursor batching for
  relevant API endpoints

.. _release-notes-v0.21.5:

FiftyOne 0.21.5
---------------
*Released August 7, 2023*

News

- Added `Segment Anything <https://segment-anything.com>`_ to the
  :ref:`Model Zoo <model-zoo>`!
  `#3330 <https://github.com/voxel51/fiftyone/pull/3330>`_
- Added `DINOv2 <https://github.com/facebookresearch/dinov2>`_ to the
  :ref:`Model Zoo <model-zoo>`!
  `#2951 <https://github.com/voxel51/fiftyone/pull/2951>`_
- Added support for loading models from
  :ref:`PyTorch Hub <pytorch-hub-integration>`!
  `#2949 <https://github.com/voxel51/fiftyone/pull/2949>`_

App

- Added support for controlling field visibility in the grid independent of
  filtering `#3248 <https://github.com/voxel51/fiftyone/pull/3248>`_
- Added support for filtering by label tags in individual label fields
  `#3287 <https://github.com/voxel51/fiftyone/pull/3287>`_
- Added support for specifying :ref:`custom colors <app-color-schemes-app>` for
  list fields `#3319 <https://github.com/voxel51/fiftyone/pull/3319>`_
- Added support for opening the :ref:`color panel <app-color-schemes-app>` when
  the sample modal is open
  `#3355 <https://github.com/voxel51/fiftyone/pull/3355>`_
- Added helper text explaining custom color options
  `#3383 <https://github.com/voxel51/fiftyone/pull/3383>`_
- Added support for viewing slices of grouped datasets in the
  :ref:`Embeddings panel <app-embeddings-panel>`
  `#3351 <https://github.com/voxel51/fiftyone/pull/3351>`_
- Added support for coloring embeddings plots by list fields
  `#3326 <https://github.com/voxel51/fiftyone/pull/3326>`_
- Improved overflow when the actions row contains many icons
  `#3296 <https://github.com/voxel51/fiftyone/pull/3296>`_
- Added support for tagging all visible PCD slices
  `#3384 <https://github.com/voxel51/fiftyone/pull/3384>`_
- Improved handling of group datasets whose groups may contain missing samples
  for certain slices
  `#3333 <https://github.com/voxel51/fiftyone/pull/3333>`_
- Fixed various issues when visualizing grouped datasets
  `#3353 <https://github.com/voxel51/fiftyone/pull/3353>`_,
  `#3322 <https://github.com/voxel51/fiftyone/pull/3322>`_,
  `#3318 <https://github.com/voxel51/fiftyone/pull/3318>`_,
  `#3379 <https://github.com/voxel51/fiftyone/pull/3379>`_,
  `#3318 <https://github.com/voxel51/fiftyone/pull/3318>`_
- Added bazel support
  `#3338 <https://github.com/voxel51/fiftyone/pull/3338>`_
- Removed the maximum ``starlette`` version requirement
  `#3297 <https://github.com/voxel51/fiftyone/pull/3297>`_

Plugins

- Added support for accessing the currently selected labels in the App within
  plugin execution contexts
  `#3295 <https://github.com/voxel51/fiftyone/pull/3295>`_
- Added support for configuring custom
  :ref:`Operator icons <using-operators>`
  `#3299 <https://github.com/voxel51/fiftyone/pull/3299>`_
- Improved Operator form validation debounce behavior
  `#3291 <https://github.com/voxel51/fiftyone/pull/3291>`_
- Fixed some bugs that prevented customer visualizer plugins from being
  recognized
  `#3357 <https://github.com/voxel51/fiftyone/pull/3357>`_

Core

- Improved robustness of concurrent schema updates
  `#3308 <https://github.com/voxel51/fiftyone/pull/3308>`_
- Schema changes are now maintained by the
  :meth:`select_group_slices() <fiftyone.core.collections.SampleCollection.select_group_slices>`
  stage
  `#3336 <https://github.com/voxel51/fiftyone/pull/3336>`_
- Added support for exporting keypoints with nan-valued coordinates in
  :ref:`COCO format <COCODetectionDataset-export>`
  `#3316 <https://github.com/voxel51/fiftyone/pull/3316>`_
- Updated :ref:`YOLOv5 exports <YOLOv5Dataset-export>` to use dict-style class
  names
  `#3393 <https://github.com/voxel51/fiftyone/pull/3393>`_
- Fixed a bug when passing an RGB hex string to
  :meth:`to_segmentation() <fiftyone.core.labels.Detection.to_segmentation>`
  `#3293 <https://github.com/voxel51/fiftyone/pull/3293>`_
- Fixed a bug where
  :meth:`has_field() <fiftyone.core.document.Document.has_field>` would not
  recognize dynamic fields
  `#3349 <https://github.com/voxel51/fiftyone/pull/3349>`_
- Fixed a bug when applying
  :meth:`merge_sample() <fiftyone.core.dataset.Dataset.merge_sample>` to
  grouped datasets
  `#3327 <https://github.com/voxel51/fiftyone/pull/3327>`_

Zoo

- Use ``weights`` parameter instead of deprecated ``pretrained`` parameter for
  torchvision models
  `#3348 <https://github.com/voxel51/fiftyone/pull/3348>`_
- Added support for running zoo models with the MPS backend
  `#2843 <https://github.com/voxel51/fiftyone/pull/2843>`_
- Fixed YouTube video downloading for zoo datasets like
  :ref:`ActivityNet <dataset-zoo-activitynet-200>` and
  :ref:`Kinetics <dataset-zoo-kinetics-700-2020>`
  `#3382 <https://github.com/voxel51/fiftyone/pull/3382>`_

Annotation

- Upgraded the :ref:`Labelbox integration <labelbox-integration>` to support
  the latest Labelbox API version
  `#3323 <https://github.com/voxel51/fiftyone/pull/3323>`_
- Fixed text and checkbox attribute usage when using CVAT 2.5
  `#3373 <https://github.com/voxel51/fiftyone/pull/3373>`_

Brain

- Added support for :ref:`gRPC connections <qdrant-setup>` when using the
  Qdrant similarity backend
  `#3296 <https://github.com/voxel51/fiftyone/pull/3296>`_
- Improved support for
  :ref:`creating similarity indexes <brain-similarity-api>` with embeddings
  stored in dataset fields
- Resolved bugs with similarity queries using the sklearn backend
  `#3304 <https://github.com/voxel51/fiftyone/issues/3304>`_,
  `#3305 <https://github.com/voxel51/fiftyone/issues/3305>`_

Docs

- Fixed some documentation typos
  `#3283 <https://github.com/voxel51/fiftyone/issues/3283>`_,
  `#3289 <https://github.com/voxel51/fiftyone/issues/3289>`_,
  `#3290 <https://github.com/voxel51/fiftyone/issues/3290>`_

.. _release-notes-v0.21.4:

FiftyOne 0.21.4
---------------
*Released July 14, 2023*

- Fixed :class:`Session <fiftyone.core.session.Session>` event emission
  `#3301 <https://github.com/voxel51/fiftyone/pull/3301>`_

.. _release-notes-enterprise-v1.3.3:

.. _fiftyone-enterprise-1-3-3:

Voxel51 1.3.3
-------------
*Released July 12, 2023*

Includes all updates from :ref:`FiftyOne 0.21.3 <release-notes-v0.21.3>`, plus:

SDK

- Added a `cache=True` option to the
  :ref:`upload_media() <enterprise-cloud-api-reference>` utility that allows for
  automatically adding any uploaded files to your local cache
- Fixed a bug when launching the App locally via API connections

.. _release-notes-v0.21.3:

FiftyOne 0.21.3
---------------
*Released July 12, 2023*

News

- Released a :ref:`Milvus integration <milvus-integration>` for native text and
  image searches on FiftyOne datasets!
- Released a :ref:`LanceDB integration <lancedb-integration>` for native text
  and image searches on FiftyOne datasets!

App

- Added support for embedded keypoint fields in
  :meth:`filter_keypoints() <fiftyone.core.collections.SampleCollection.filter_keypoints>`
  `#3279 <https://github.com/voxel51/fiftyone/pull/3279>`_
- Fixed keypoint filtering
  `#3270 <https://github.com/voxel51/fiftyone/pull/3280>`_
- Fixed a bug that caused non-matching samples to remain in the grid when
  applying multiple sidebar filters
  `#3270 <https://github.com/voxel51/fiftyone/pull/3270>`_
- Fixed a bug when filtering by IDs in the sidebar
  `#3270 <https://github.com/voxel51/fiftyone/pull/3270>`_
- Fixed label tags grid bubbles for filterless views
  `#3257 <https://github.com/voxel51/fiftyone/pull/3267>`_

Core

- Added a :meth:`merge_sample() <fiftyone.core.dataset.Dataset.merge_sample>`
  method for merging individual samples into existing datasets
  `#3274 <https://github.com/voxel51/fiftyone/pull/3274>`_
- Fixed a bug when passing dict-valued `points` to
  :func:`compute_visualization() <fiftyone.brain.compute_visualization>`
  `#3268 <https://github.com/voxel51/fiftyone/pull/3268>`_
- Fixed a bug when filtering keypoints stored in embedded documents
  `#3279 <https://github.com/voxel51/fiftyone/pull/3279>`_

.. _release-notes-enterprise-v1.3.2:

.. _fiftyone-enterprise-1-3-2:

Voxel51 1.3.2
-------------
*Released July 5, 2023*

Includes all updates from :ref:`FiftyOne 0.21.2 <release-notes-v0.21.2>`.

.. _release-notes-v0.21.2:

FiftyOne 0.21.2
---------------
*Released July 3, 2023*

App

- Fixes grid pagination results after applying sidebar filters
  `#3249 <https://github.com/voxel51/fiftyone/pull/3249>`_
- Fixes redundant sidebar groups for custom schemas
  `#3250 <https://github.com/voxel51/fiftyone/pull/3250>`_

.. _release-notes-enterprise-v1.3.1:

.. _fiftyone-enterprise-1-3-1:

Voxel51 1.3.1
-------------
*Released June 30, 2023*

Includes all features from :ref:`FiftyOne 0.21.1 <release-notes-v0.21.1>`,
plus:

General

- App containers no longer need to be restarted in order for Azure/MinIO
  credentials uploaded via the Enterprise UI to be properly recognized
- Fixed an intermittent bug when computing metadata for remote filepaths
- Reverted a change from Enterprise 1.3.0 so that the SDK again supports the
  declared minimum version requirement of `pymongo==3.12`

SDK

- Updated the order of precedence for SDK connections so that
  :ref:`API connections <enterprise-api-connection>` take precedence over
  :ref:`direct database connections <configuring-mongodb-connection>`
- Fixed a bug when connecting to Enterprise deployments with non-standard database
  names via API connections
- Fixed a bug when saving run results using API connections
- Fixed a bug when deleting datasets using API connections

Management SDK

- Added support for
  :ref:`deleting user invitations <enterprise-sdk-user-management>` by email in
  addition to invitation ID
- Added support for
  :ref:`configuring permissions <enterprise-sdk-dataset-permissions>` for invited
  users that have not yet logged in

.. _release-notes-v0.21.1:

FiftyOne 0.21.1
---------------
*Released June 30, 2023*

App

- Sidebar filters can now
  :ref:`leverage indexes <app-optimizing-query-performance>` for improved
  performance! `#3137 <https://github.com/voxel51/fiftyone/pull/3137>`_
- Optimized the App grid's loading performance, especially for datasets with
  large samples `#3137 <https://github.com/voxel51/fiftyone/pull/3137>`_
- Improved the usability of the
  :ref:`field visibility modal <app-field-visibility>`
  `#3154 <https://github.com/voxel51/fiftyone/pull/3154>`_
- Added support for visualizing Label fields stored within dynamic embedded
  documents `#3141 <https://github.com/voxel51/fiftyone/pull/3141>`_
- Added support for coloring embeddings plots by list fields
  `#3230 <https://github.com/voxel51/fiftyone/pull/3230>`_
- Added a `proxy_url` setting to the
  :ref:`App config <configuring-fiftyone-app>` that allows for overriding the
  server URL `#3222 <https://github.com/voxel51/fiftyone/pull/3222>`_
- Added support for configuring :ref:`custom colors <app-color-schemes>` for
  sample tags `#3171 <https://github.com/voxel51/fiftyone/pull/3171>`_
- Fixed a bug that caused the point cloud selector from disappearing
  `#3200 <https://github.com/voxel51/fiftyone/pull/3200>`_
- Fixed various minor bugs when viewing
  :ref:`dynamic groups <app-dynamic-groups>` in the App
  `#3172 <https://github.com/voxel51/fiftyone/pull/3172>`_

Core

- Methods like
  :meth:`tag_labels() <fiftyone.core.collections.SampleCollection.tag_labels>`,
  :meth:`select_labels() <fiftyone.core.collections.SampleCollection.select_labels>`,
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>`, and
  :meth:`draw_labels() <fiftyone.core.collections.SampleCollection.draw_labels>`
  now automatically detect and properly handle label fields stored within
  embedded documents
  `#3152 <https://github.com/voxel51/fiftyone/pull/3152>`_
- All |Document| objects now support ``doc["nested.field"]`` key access
  `#3152 <https://github.com/voxel51/fiftyone/pull/3152>`_
- Dynamic field detection now automatically detects dynamic attributes of list
  fields with inhomogeneous values
  `#3152 <https://github.com/voxel51/fiftyone/pull/3152>`_
- Fixed a bug that would cause dynamic field schema methods to erroneously
  declare subfields of |Polyline| points
  `#3152 <https://github.com/voxel51/fiftyone/pull/3152>`_
- Fixed a bug when applying
  :meth:`merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>` to
  video dataset views
  `#3159 <https://github.com/voxel51/fiftyone/pull/3159>`_

Plugins

- Added support for rendering markdown-style tables using the Operator table
  view type `#3162 <https://github.com/voxel51/fiftyone/pull/3162>`_
- Added support for multiselect to the Operator string type
  `#3192 <https://github.com/voxel51/fiftyone/pull/3192>`_
- Added `--all` flags to plugin CLI methods
  `#3177 <https://github.com/voxel51/fiftyone/pull/3177>`_
- Placements and on-startup hooks are now omitted for disabled Operators
  `#3175 <https://github.com/voxel51/fiftyone/pull/3175>`_
- Fixed a bug with `read_only=True` mode for certain Operator view types
  `#3225 <https://github.com/voxel51/fiftyone/pull/3225>`_

Annotation

- Added support for CVAT's `frame_start`, `frame_stop`, and `frame_step`
  options when creating annotation tasks
  `#3181 <https://github.com/voxel51/fiftyone/pull/3181>`_

.. _release-notes-enterprise-v1.3.0:

.. _fiftyone-enterprise-1-3-0:

Voxel51 1.3.0
-------------
*Released May 31, 2023*

Includes all features from :ref:`FiftyOne 0.21.0 <release-notes-v0.21.0>`,
plus:

General

- Added a :ref:`Management SDK <enterprise-management-sdk>` subpackage for
  programmatically configuring user roles, dataset permissions, plugins, and
  more
- Added support for authenticated :ref:`API connections <enterprise-api-connection>`
  when using the Python SDK that respect user roles, dataset permissions, etc
- Logins now automatically redirect back to the page you were trying to access
- Improved non-persistent dataset cleanup behavior
- Fixed a bug that could cause the media cache to erroneously garbage collect
  large files while they are downloading
- Fixed a bug when cloning views into new datasets via the Enterprise UI

Admin

- Added support for :ref:`uploading and managing plugins <enterprise-plugins>` via
  the Enterprise UI
- Added support for cross account IAM roles when configuring cloud storage
  credentials
- Fixed a bug that prevented Azure/MinIO credentials uploaded via the Enterprise UI
  from being properly recognized by the App

.. _release-notes-v0.21.0:

FiftyOne 0.21.0
---------------
*Released May 31, 2023*

App

- Added support for viewing and executing operators in the App!
  `#2679 <https://github.com/voxel51/fiftyone/pull/2679>`_
- Added support for creating :ref:`dynamic groups <app-dynamic-groups>` in the
  App `#2934 <https://github.com/voxel51/fiftyone/pull/2934>`_
- Added support for overlaying multiple point cloud slices in Looker3D
  `#2912 <https://github.com/voxel51/fiftyone/pull/2912>`_
- Added support for customizing the App :ref:`color scheme <app-color-schemes>`
  via a new color scheme modal
  `#2824 <https://github.com/voxel51/fiftyone/pull/2824>`_
- Added support for configuring :ref:`field visibility <app-field-visibility>`
  in the App's sidebar
  `#2924 <https://github.com/voxel51/fiftyone/pull/2924>`_,
  `#3024 <https://github.com/voxel51/fiftyone/pull/3024>`_
- Added support for visualizing |Label| fields stored within top-level embedded
  document fields `#2885 <https://github.com/voxel51/fiftyone/pull/2885>`_
- Optimized App loading for datasets with large sample documents
  `#3139 <https://github.com/voxel51/fiftyone/pull/3139>`_
- Optimized App routes that involve synchronous computations
  `#3066 <https://github.com/voxel51/fiftyone/pull/3066>`_
- Fixed a URL filepath bug that could cause orthographic projections to fail to
  render `#3122 <https://github.com/voxel51/fiftyone/pull/3122>`_
- Fixed a layout bug when working with long brain keys in the Embeddings panel
  `#3026 <https://github.com/voxel51/fiftyone/pull/3026>`_
- Added a welcome message that displays when the App is launched for the first
  time with a new FiftyOne version
  `#3092 <https://github.com/voxel51/fiftyone/pull/3092>`_

Core

- Added support for creating :ref:`dynamic grouped views <view-groups>`
  `#2475 <https://github.com/voxel51/fiftyone/pull/2475>`_
- Added support for storing
  :ref:`default color schemes <dataset-app-config-color-scheme>` for datasets
  `#2824 <https://github.com/voxel51/fiftyone/pull/2824>`_
- Added support for selecting/excluding fields via dynamically defined filters
  via
  :meth:`select_fields() <fiftyone.core.collections.SampleCollection.select_fields>`
  and
  :meth:`exclude_fields() <fiftyone.core.collections.SampleCollection.exclude_fields>`
  `#2898 <https://github.com/voxel51/fiftyone/pull/2898>`_
- Added support for :ref:`evaluating keypoints <evaluating-detections>`
  `#2776 <https://github.com/voxel51/fiftyone/pull/2776>`_,
  `#2928 <https://github.com/voxel51/fiftyone/pull/2928>`_
- Added support for computing DICE score when evaluating segmentations
  `#2777 <https://github.com/voxel51/fiftyone/pull/2777>`_,
  `#2901 <https://github.com/voxel51/fiftyone/pull/2901>`_
- Added a new
  :meth:`list_schema() <fiftyone.core.collections.SampleCollection.list_schema>`
  aggregation for inferring the contents of nested list fields
  `#2882 <https://github.com/voxel51/fiftyone/pull/2882>`_
- Added support for declaring dynamic nested list fields
  `#2882 <https://github.com/voxel51/fiftyone/pull/2882>`_
- Handling missing label fields when deleting labels
  `#2918 <https://github.com/voxel51/fiftyone/pull/2918>`_
- Only match .txt files when reading YOLO labels
  `#3127 <https://github.com/voxel51/fiftyone/pull/3127>`_
- Improved behavior of
  :func:`transform_images() <fiftyone.utils.image.transform_images>` and
  :func:`transform_videos() <fiftyone.utils.video.transform_videos>` utilities
  when processing media in-place
  `#2931 <https://github.com/voxel51/fiftyone/pull/2931>`_
- Added utils and helpful warnings that advise how to patch broken saved views
  and runs `#2970 <https://github.com/voxel51/fiftyone/pull/2970>`_,
  `#2971 <https://github.com/voxel51/fiftyone/pull/2971>`_
- Replaced `pkg_resources` with `importlib.metadata`
  `#2930 <https://github.com/voxel51/fiftyone/pull/2930>`_

Plugins

- Added :ref:`Operators <using-operators>` to the plugin framework
  `#2679 <https://github.com/voxel51/fiftyone/pull/2679>`_
- Added CLI methods for :ref:`plugins <cli-fiftyone-plugins>` and
  :ref:`operators <cli-fiftyone-operators>`
  `#3025 <https://github.com/voxel51/fiftyone/pull/3025>`_,
  `#3038 <https://github.com/voxel51/fiftyone/pull/3038>`_

Annotation

- Added support for CVAT 2.4
  `#2959 <https://github.com/voxel51/fiftyone/pull/2959>`_
- Added support for importing/exporting instances when using the Label Studio
  integration `#2706 <https://github.com/voxel51/fiftyone/pull/2706>`_,
  `#2917 <https://github.com/voxel51/fiftyone/pull/2917>`_
- Added support for importing multiclass classifications from Scale
  `#3117 <https://github.com/voxel51/fiftyone/pull/3117>`_
- Updated Scale integration to assume that imported line annotations are not
  closed shapes `#3123 <https://github.com/voxel51/fiftyone/pull/3123>`_
- Fixed broken Scale docs links and unlabeled annotation task support
  `#2916 <https://github.com/voxel51/fiftyone/pull/2916>`_

Zoo

- Added the :ref:`Sama-COCO dataset <dataset-zoo-sama-coco>` to the zoo!
  `#2904 <https://github.com/voxel51/fiftyone/pull/2904>`_

Tutorials

- Updated detection mistakes tutorial to avoid unnecessarily resetting the App
  `#3034 <https://github.com/voxel51/fiftyone/pull/3034>`_

.. _release-notes-enterprise-v1.2.1:

.. _fiftyone-enterprise-1-2-1:

Voxel51 1.2.1
-------------
*Released April 5, 2023*

Includes all features from :ref:`FiftyOne 0.20.1 <release-notes-v0.20.1>`,
plus:

General

- When your session expires, you are now automatically logged out rather than
  being presented with a cryptic server error
- Improved the accuracy of size estimates when exporting filepaths and/or tags
  from the Enterprise UI

Admin

- Added support for uploading Azure storage credentials for your deployment via
  the `Settings > Cloud storage` page

SDK

- Added support for working with media in Azure cloud storage. Refer to
  :ref:`this section <enterprise-azure>` to see how to provide your storage
  credentials

Deployment

- Added support for deploying into Microsoft Azure environments
- Fixed a bug that prevented the dataset page from loading for deployments
  running MongoDB 4.4

.. _release-notes-v0.20.1:

FiftyOne 0.20.1
---------------
*Released April 5, 2023*

App

- Added support for storing datetimes as field metadata and viewing them in the
  App's field tooltip
  `#2861 <https://github.com/voxel51/fiftyone/pull/2861>`_
- Fixed a bug when pulling color-by data for sample embeddings plots when
  viewing patches in the sample grid
  `#2846 <https://github.com/voxel51/fiftyone/pull/2846>`_
- Fixed a bug that prevented the sample grid from refreshing when composing
  multiple sidebar filters
  `#2849 <https://github.com/voxel51/fiftyone/pull/2849>`_
- Fixed a bug that prevented field-specific mask targets from being recognized
  when rendering segmentations in the App
  `#2879 <https://github.com/voxel51/fiftyone/pull/2879>`_
- Fixed a bug when rendering heatmaps stored as images on disk
  `#2872 <https://github.com/voxel51/fiftyone/pull/2872>`_,
  `#2880 <https://github.com/voxel51/fiftyone/pull/2880>`_

Core

- Added support for dynamically inferring fields on embedded lists and
  documents
  `#2863 <https://github.com/voxel51/fiftyone/pull/2863>`_,
  `#2882 <https://github.com/voxel51/fiftyone/pull/2882>`_
- Added support for listing datasets matching a glob pattern
  `#2868 <https://github.com/voxel51/fiftyone/pull/2868>`_
- Improved the robustness of
  :meth:`merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>` when
  cleaning up after a failed merge
  `#2844 <https://github.com/voxel51/fiftyone/pull/2844>`_
- Using new libraries for ndjson and archive extraction
  `#2864 <https://github.com/voxel51/fiftyone/pull/2864>`_
- Fixed a bug that prevented
  :ref:`text similarity searches <brain-similarity-text>` from succeeding when
  GPU is available
  `#2853 <https://github.com/voxel51/fiftyone/pull/2853>`_
- Fixed a bug where
  :meth:`stats() <fiftyone.core.collections.SampleCollection.stats>` would
  report the wrong size for dataset views that select/exclude fields on MongoDB
  5.2 or later
  `#2840 <https://github.com/voxel51/fiftyone/pull/2840>`_
- Fixed a bug with dynamic schema expansion of list fields
  `#2855 <https://github.com/voxel51/fiftyone/pull/2855>`_
- Fixed a bug when merging video samples into a grouped dataset that did not
  previously contain videos
  `#2851 <https://github.com/voxel51/fiftyone/pull/2851>`_
- Fixed a validation bug when importing COCO datasets whose description is not
  a string `#2848 <https://github.com/voxel51/fiftyone/pull/2848>`_

Documentation

- Updated the source URLs for the :ref:`Caltech-101 <dataset-zoo-caltech101>`
  and :ref:`Caltech-256 <dataset-zoo-caltech256>` datasets
  `#2841 <https://github.com/voxel51/fiftyone/pull/2841>`_
- Fixed a typo in the :ref:`Caltech-256 <dataset-zoo-caltech256>` dataset
  documentation `#2842 <https://github.com/voxel51/fiftyone/pull/2842>`_

.. _release-notes-enterprise-v1.2:

.. _fiftyone-enterprise-1-2:

Voxel51 1.2
-----------
*Released March 22, 2023*

Includes all features from :ref:`FiftyOne 0.20.0 <release-notes-v0.20.0>`,
plus:

Admin settings

- Admins who use SSO to authorize new users to auto-join their Voxel51
  deployment can now configure the :ref:`default role <enterprise-roles>` for those
  users
- Admins can now configure the
  :ref:`default access level <enterprise-default-access>` that Members receive on
  newly created datasets Dataset page

Dataset page

- Added support for viewing :ref:`Segmentation <semantic-segmentation>` and
  :ref:`Heatmap <heatmaps>` data stored as images in the cloud in the App
- Added support for exporting one or more fields of a dataset in CSV format
  through the Enterprise UI
- Stack traces for unhandled errors are now presented directly in the App so
  that users can self-diagnose issues

Deployment

- Added support for sharded databases

.. _release-notes-v0.20.0:

FiftyOne 0.20.0
---------------
*Released March 22, 2023*

News

- Added support for querying by
  :ref:`arbitrary text prompts <brain-similarity-text>` in the App!
  `#2633 <https://github.com/voxel51/fiftyone/pull/2633>`_
- Released a :ref:`Qdrant integration <qdrant-integration>` for native text and
  image searches on FiftyOne datasets!
- Released a :ref:`Pinecone integration <pinecone-integration>` for native text
  and image searches on FiftyOne datasets!

App

- Switched the default :ref:`sidebar mode <app-sidebar-mode>` to ``fast``
  `#2714 <https://github.com/voxel51/fiftyone/pull/2714>`_
- Refactored sample/label tags in the App so that they are treated the same as
  any other list field `#2557 <https://github.com/voxel51/fiftyone/pull/2557>`_
- Added support for visualizing
  :ref:`orthographic projection images <orthographic-projection-images>` for
  point cloud datasets/slices
  `#2660 <https://github.com/voxel51/fiftyone/pull/2660>`_
- Added a filter/selection indicator to the title of all Panels that can be
  clicked to clear the Panel's current state
  `#2652 <https://github.com/voxel51/fiftyone/pull/2652>`_
- Any selection state associated with a Panel is now automatically cleared when
  the Panel is closed
  `#2652 <https://github.com/voxel51/fiftyone/pull/2652>`_
- Added a button to the saved view selector for clearing the current view
  `#2661 <https://github.com/voxel51/fiftyone/pull/2661>`_
- Added support for maximizing/hiding individual panels of the grouped modal
  `#2688 <https://github.com/voxel51/fiftyone/pull/2688>`_
- Added support for switching between multiple point cloud slices
  `#2675 <https://github.com/voxel51/fiftyone/pull/2675>`_
- Added keyboard shortcuts for opening Panels directly in split mode
  `#2663 <https://github.com/voxel51/fiftyone/pull/2663>`_
- Upgraded Looker3D controls
  `#2753 <https://github.com/voxel51/fiftyone/pull/2753>`_
- Upgraded the modal's JSON viewer
  `#2677 <https://github.com/voxel51/fiftyone/pull/2677>`_
- Selected labels are not reset after applying a
  :ref:`similarity search <app-similarity>`
  `#2820 <https://github.com/voxel51/fiftyone/pull/2820>`_
- Stack traces for unhandled errors are now presented directly in the App so
  that users can self-diagnose issues
  `#2795 <https://github.com/voxel51/fiftyone/pull/2795>`_,
  `#2797 <https://github.com/voxel51/fiftyone/pull/2797>`_
- Improved error handling when loading invalid/missing brain results in the
  :ref:`Embeddings panel <app-embeddings-panel>`
  `#2651 <https://github.com/voxel51/fiftyone/pull/2651>`_,
  `#2790 <https://github.com/voxel51/fiftyone/pull/2790>`_
- More intuitive behavior when combining Embedding panel selections and sidebar
  filters `#2741 <https://github.com/voxel51/fiftyone/pull/2741>`_
- Ensure that URL is updated when loading saved views via a Python session
  `#2740 <https://github.com/voxel51/fiftyone/pull/2740>`_
- Switched to wildcard-based string matching in the sidebar
  `#2736 <https://github.com/voxel51/fiftyone/pull/2736>`_
- Plugins can now load components and utilities from runtime instead of
  compiling their own `#2680 <https://github.com/voxel51/fiftyone/pull/2680>`_
- Stability improvements when loading and handling errors in plugins
  `#2758 <https://github.com/voxel51/fiftyone/pull/2758>`_
- Informative error messages are now displayed when visualization results fail
  to load in the Embeddings panel
  `#2751 <https://github.com/voxel51/fiftyone/pull/2751>`_
- Resolved some edge cases when loading views with different schemas via Python
  sessions `#2730 <https://github.com/voxel51/fiftyone/pull/2730>`_
- Fixed a bug that would cause saving views to intermittently fail
  `#2667 <https://github.com/voxel51/fiftyone/pull/2667>`_
- Fixed a bug when using saved views with Python <3.9 in the App
  `#2676 <https://github.com/voxel51/fiftyone/pull/2676>`_,
  `#2728 <https://github.com/voxel51/fiftyone/pull/2728>`_
- Fixed a bug that could cause App crashes when loading
  :class:`SelectGroupSlices <fiftyone.core.stages.SelectGroupSlices>` stages in
  the view bar
  `#2669 <https://github.com/voxel51/fiftyone/pull/2669>`_,
  `#2743 <https://github.com/voxel51/fiftyone/pull/2743>`_
- Fixed a bug that could cause App crashes when filtering keypoints
  `#2774 <https://github.com/voxel51/fiftyone/pull/2774>`_,
  `#2779 <https://github.com/voxel51/fiftyone/pull/2779>`_
- Fixed a bug when lassoing patch embeddings with the Map panel open
  `#2754 <https://github.com/voxel51/fiftyone/pull/2754>`_
- Fixed inconsistencies with selection, tagging, active slices, and sidebar
  stats in the modal for grouped datasets
  `#2785 <https://github.com/voxel51/fiftyone/pull/2785>`_,
  `#2782 <https://github.com/voxel51/fiftyone/pull/2782>`_,
  `#2769 <https://github.com/voxel51/fiftyone/pull/2769>`_,
  `#2759 <https://github.com/voxel51/fiftyone/pull/2759>`_,
  `#2749 <https://github.com/voxel51/fiftyone/pull/2749>`_,
  `#2731 <https://github.com/voxel51/fiftyone/pull/2731>`_
- Fixed a bug when pressing enter twice in a label tag popover
  `#2757 <https://github.com/voxel51/fiftyone/pull/2757>`_
- Fixed a bug where keyboard listeners in the modal would interfere with other
  input interactions
  `#2786 <https://github.com/voxel51/fiftyone/pull/2786>`_
- Fixed a bug where some users would see erroneous scrollbars
  `#2794 <https://github.com/voxel51/fiftyone/pull/2794>`_
- Fixed bugs when tagging labels in the grouped modal
  `#2820 <https://github.com/voxel51/fiftyone/pull/2820>`_
- Fixed a bug when retrieving values for filter dropdowns in the grouped modal
  `#2817 <https://github.com/voxel51/fiftyone/pull/2817>`_
- Fixed a bug that would raise an App error after deleting certain saved views
  `#2801 <https://github.com/voxel51/fiftyone/pull/2801>`_
- Fixed the formatting of the ``support`` field in the modal sidebar for clip
  views
  `#2800 <https://github.com/voxel51/fiftyone/pull/2800>`_
- Fixed a bug with URL rendering in the sidebar
  `#2735 <https://github.com/voxel51/fiftyone/pull/2735>`_
- Fixed a bug when streaming filtered frame labels
  `#2682 <https://github.com/voxel51/fiftyone/pull/2682>`_,
  `#2733 <https://github.com/voxel51/fiftyone/pull/2733>`_
- Fixed a bug when adding new tags to a selected sample or label
  `#2703 <https://github.com/voxel51/fiftyone/pull/2703>`_
- Fixed a bug when matching by tags that contain spaces
  `#2658 <https://github.com/voxel51/fiftyone/pull/2658>`_

Core

- Added support for querying by vectors and text prompts
  `#2569 <https://github.com/voxel51/fiftyone/pull/2569>`_
- Upgraded the :ref:`similarity index interface <brain-similarity>`, including
  :ref:`Qdrant <qdrant-integration>` and :ref:`Pinecone <pinecone-integration>`
  support, and the ability to add/remove embeddings to an existing index
  `#2792 <https://github.com/voxel51/fiftyone/pull/2792>`_
- Added support for storing and visualizing cuboids and rotated bounding boxes
  in the App `#2296 <https://github.com/voxel51/fiftyone/pull/2296>`_
- Added support for :ref:`evaluating <evaluating-detections>` 3D object
  detections `#2486 <https://github.com/voxel51/fiftyone/pull/2486>`_
- Added a
  :meth:`to_trajectories() <fiftyone.core.collections.SampleCollection.to_trajectories>`
  view stage `#1300 <https://github.com/voxel51/fiftyone/pull/1300>`_
- Added support for generating
  :ref:`orthographic projection images <orthographic-projection-images>` for
  point cloud datasets/slices
  `#2656 <https://github.com/voxel51/fiftyone/pull/2656>`_
- Added validation to :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  `#2770 <https://github.com/voxel51/fiftyone/pull/2770>`_
- Frame collections are now lazily created only when necessary
  `#2727 <https://github.com/voxel51/fiftyone/pull/2727>`_
- Upgraded the document save implementation to only use upsert operations when
  explicitly required
  `#2727 <https://github.com/voxel51/fiftyone/pull/2727>`_
- Added ``_dataset_id`` to all sample/frame documents in datasets
  `#2711 <https://github.com/voxel51/fiftyone/pull/2711>`_
- Added a :meth:`save() <fiftyone.core.runs.RunResults.save>` and
  :meth:`save_config() <fiftyone.core.runs.RunResults.save_config>` methods to
  :class:`RunResults <fiftyone.core.runs.RunResults>`
  `#2696 <https://github.com/voxel51/fiftyone/pull/2696>`_,
  `#2772 <https://github.com/voxel51/fiftyone/pull/2772>`_
- Added support for renaming existing runs via new
  :meth:`rename_annotation_run() <fiftyone.core.collections.SampleCollection.rename_annotation_run>`,
  :meth:`rename_brain_run() <fiftyone.core.collections.SampleCollection.rename_brain_run>`, and
  :meth:`rename_evaluation() <fiftyone.core.collections.SampleCollection.rename_evaluation>`
  methods `#2696 <https://github.com/voxel51/fiftyone/pull/2696>`_
- Added support for filtering by run type and config parameters when using
  :meth:`list_annotation_runs() <fiftyone.core.collections.SampleCollection.list_annotation_runs>`,
  :meth:`list_brain_runs() <fiftyone.core.collections.SampleCollection.list_brain_runs>`, and
  :meth:`list_evaluations() <fiftyone.core.collections.SampleCollection.list_evaluations>`
  `#2696 <https://github.com/voxel51/fiftyone/pull/2696>`_,
  `#2772 <https://github.com/voxel51/fiftyone/pull/2772>`_
- Added an :meth:`add_group_slice() <fiftyone.core.dataset.Dataset.add_group_slice>`
  method to declare new slices on grouped datasets
  `#2727 <https://github.com/voxel51/fiftyone/pull/2727>`_
- Added support for controlling whether saved views and runs are
  imported/exported in :ref:`FiftyOneDataset format <FiftyOneDataset-import>`
  `#2806 <https://github.com/voxel51/fiftyone/pull/2806>`_
- Added support for negative integer mask targets
  `#2686 <https://github.com/voxel51/fiftyone/pull/2686>`_
- Downward migrations for future-but-compatible versions of FiftyOne are now
  skipped rather than raising an error
  `#2683 <https://github.com/voxel51/fiftyone/pull/2683>`_
- Fixed a bug when cloning datasets with run results
  `#2772 <https://github.com/voxel51/fiftyone/pull/2772>`_
- Fixed a bug with the `dynamic=True` syntax for declaring dynamic fields on
  list documents
  `#2767 <https://github.com/voxel51/fiftyone/pull/2767>`_
- Fixed a bug in deferred saves where filtered list updates were not being
  applied `#2727 <https://github.com/voxel51/fiftyone/pull/2727>`_

Annotation

- Added support for passing CVAT organization to annotation jobs
  `#2716 <https://github.com/voxel51/fiftyone/pull/2716>`_

Docs

- Added :ref:`documentation <point-cloud-datasets>` for working with point
  cloud-only datasets
  `#2724 <https://github.com/voxel51/fiftyone/pull/2724>`_
- Added :ref:`documentation <custom-embedded-documents>` for on-the-fly custom
  embedded document creation
  `#2687 <https://github.com/voxel51/fiftyone/pull/2687>`_
- Fixed broken torchvision dataset links in the docs
  `#2771 <https://github.com/voxel51/fiftyone/pull/2771>`_

Zoo

- Added a ``tensorflow-macos`` option when loading TF models from the
  :ref:`Model Zoo <model-zoo>`
  `#2685 <https://github.com/voxel51/fiftyone/pull/2685>`_

Tutorials

- Added a :doc:`Point-E tutorial </tutorials/pointe>` showcasing the 3D
  Visualizer's capabilities in the context of building a 3D self-driving
  dataset `#2818 <https://github.com/voxel51/fiftyone/pull/2818>`_
- Added a :doc:`YOLOv8 tutorial </tutorials/yolov8>`
  `#2755 <https://github.com/voxel51/fiftyone/pull/2755>`_
- Updated the media in the :doc:`Open Images tutorial </tutorials/open_images>`
  `#2665 <https://github.com/voxel51/fiftyone/pull/2665>`_

.. _release-notes-enterprise-v1.1.1:

.. _fiftyone-enterprise-1-1-1:

Voxel51 1.1.1
-------------
*Released February 14, 2023*

Includes all features from :ref:`FiftyOne 0.19.1 <release-notes-v0.19.1>`,
plus:

Plugins

- Resolved a bug that prevented Enterprise deployments from recognizing installed
  plugins

.. _release-notes-v0.19.1:

FiftyOne 0.19.1
---------------
*Released February 14, 2023*

App

- Fixed a bug when launching the App in Python 3.8 or earlier
  `#2647 <https://github.com/voxel51/fiftyone/pull/2647>`_
- Fixed a bug that prevented launching the App in Databricks notebooks
  `#2647 <https://github.com/voxel51/fiftyone/pull/2647>`_

Core

- Fixed a bug in certain environments that prevented progress bars from
  rendering correctly
  `#2647 <https://github.com/voxel51/fiftyone/pull/2647>`_

.. _release-notes-enterprise-v1.1:

.. _fiftyone-enterprise-1-1:

Voxel51 1.1
-----------
*Released February 9, 2023*

Includes all features from :ref:`FiftyOne 0.19.0 <release-notes-v0.19.0>`,
plus:

User roles

- Renamed the existing Guest role to
  `Collaborator <https://docs.voxel51.com/enterprise/roles_and_permissions.html#collaborator>`_
- Added a new
  `Guest <https://docs.voxel51.com/enterprise/roles_and_permissions.html#guest>`_
  role

Homepage

- Added a Recent views widget to the homepage that shows the most recent saved
  views that you have viewed in the Enterprise UI

Dataset page

- Added support for cloning the current view (including any filters,
  selections, etc) into a new dataset from the UI
- Added support for exporting the current view to local disk or a cloud bucket
  in various formats (filepaths only, filepaths and tags, media only, labels
  only, media and labels)

Deployment

- Added support for deploying Enterprise into environments with proxy networks

.. _release-notes-v0.19.0:

FiftyOne 0.19.0
---------------
*Released February 9, 2023*

News

- :ref:`Voxel51 <fiftyone-enterprise>` documentation is now publicly
  available! `#2388 <https://github.com/voxel51/fiftyone/pull/2388>`_

App

- Added the :ref:`Spaces framework <app-spaces>`
  `#2524 <https://github.com/voxel51/fiftyone/pull/2524>`_
- Added native support for
  :ref:`visualizing embeddings <app-embeddings-panel>`
  `#2524 <https://github.com/voxel51/fiftyone/pull/2524>`_
- Refactored the map tab into a dedicated :ref:`map panel <app-map-panel>`
  `#2524 <https://github.com/voxel51/fiftyone/pull/2524>`_
- Refactored the histograms tab into a dedicated
  :ref:`histograms panel <app-histograms-panel>`
  `#2524 <https://github.com/voxel51/fiftyone/pull/2524>`_
- Added support for :ref:`loading and saving views <app-saving-views>`
  `#2461 <https://github.com/voxel51/fiftyone/pull/2461>`_
- Added support for visualizing |Segmentation| and |Heatmap| masks stored on
  disk `#2358 <https://github.com/voxel51/fiftyone/pull/2358>`_
- Added support for visualizing RGB segmentations
  `#2483 <https://github.com/voxel51/fiftyone/pull/2483>`_
- Added retries for all network requests to improve stability
  `#2406 <https://github.com/voxel51/fiftyone/pull/2406>`_
- Optimized the tagging menu
  `#2368 <https://github.com/voxel51/fiftyone/pull/2368>`_
- Optimized sample tagging on video datasets
  `#2440 <https://github.com/voxel51/fiftyone/pull/2440>`_
- Don't refresh the background grid when applying tags in the modal
  `#2594 <https://github.com/voxel51/fiftyone/pull/2594>`_
- Only show supported keys in the evaluations dropdown
  `#2427 <https://github.com/voxel51/fiftyone/pull/2427>`_
- Fixed handling of None values when filtering numeric/list fields
  `#2422 <https://github.com/voxel51/fiftyone/pull/2422>`_,
  `#2412 <https://github.com/voxel51/fiftyone/pull/2412>`_,
  `#2403 <https://github.com/voxel51/fiftyone/pull/2403>`_
- Never show expanded filter list for ID fields
  `#2408 <https://github.com/voxel51/fiftyone/pull/2408>`_
- Ensure that the bookmark icon displays when extended selections exist
  `#2366 <https://github.com/voxel51/fiftyone/pull/2366>`_
- Automatically clear sample selection after
  :ref:`sorting by similarity <app-similarity>`
  `#2595 <https://github.com/voxel51/fiftyone/pull/2595>`_
- Use consistent loading dots throughout the App
  `#2321 <https://github.com/voxel51/fiftyone/pull/2321>`_
- Fixed a bug when filtering by custom embedded list fields
  `#2407 <https://github.com/voxel51/fiftyone/pull/2407>`_
- Fixed bugs when screenshotting the App in notebook contexts
  `#2398 <https://github.com/voxel51/fiftyone/pull/2398>`_
- Fixed bugs when launching the App in Databricks notebooks
  `#2397 <https://github.com/voxel51/fiftyone/pull/2397>`_
- Show metadata for frame-level fields in the fields tooltip
  `#2386 <https://github.com/voxel51/fiftyone/pull/2386>`_
- Fixed bugs when configuring plugin settings and modal media fields
  `#2383 <https://github.com/voxel51/fiftyone/pull/2383>`_
- Fixed bugs with multiple media fields when loading views that exclude fields
  `#2378 <https://github.com/voxel51/fiftyone/pull/2378>`_,
  `#2303 <https://github.com/voxel51/fiftyone/pull/2303>`_

Core

- Added support for programmatically
  :ref:`configuring space layouts <app-spaces-python>`
  `#2524 <https://github.com/voxel51/fiftyone/pull/2524>`_
- Added support for :ref:`loading and saving views <saving-views>`
  `#2461 <https://github.com/voxel51/fiftyone/pull/2461>`_
- Added support for storing |Segmentation| and |Heatmap| masks on disk
  `#2301 <https://github.com/voxel51/fiftyone/pull/2301>`_
- Added support for RGB segmentations in
  :meth:`evaluate_segmentations() <fiftyone.core.collections.SampleCollection.evaluate_segmentations>`
  `#2483 <https://github.com/voxel51/fiftyone/pull/2483>`_
- Added a new
  :func:`transform_segmentations() <fiftyone.utils.labels.transform_segmentations>`
  utility `#2483 <https://github.com/voxel51/fiftyone/pull/2483>`_
- Added support for declaring dynamic fields on generated views via
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  `#2513 <https://github.com/voxel51/fiftyone/pull/2513>`_
- Added support for :ref:`importing <CSVDataset-import>` and
  :ref:`exporting <CSVDataset-export>` datasets in CSV format
  `#2616 <https://github.com/voxel51/fiftyone/pull/2616>`_,
  `#2450 <https://github.com/voxel51/fiftyone/pull/2450>`_
- Added support for :ref:`importing <MediaDirectory-import>` and
  :ref:`exporting <MediaDirectory-export>` directories of arbitrary media files
  `#2605 <https://github.com/voxel51/fiftyone/pull/2605>`_
- Added a dedicated
  :meth:`clear_cache() <fiftyone.core.dataset.Dataset.clear_cache>` method for
  clearing a dataset's run cache
  `#2471 <https://github.com/voxel51/fiftyone/pull/2471>`_
- Updated all plotting methods, eg
  :meth:`scatterplot() <fiftyone.core.plots.base.scatterplot>` to always rely
  on sample/label IDs when pulling data for plots
  `#2614 <https://github.com/voxel51/fiftyone/pull/2614>`_
- Updated
  :meth:`compute_patch_embeddings() <fiftyone.core.collections.SampleCollection.compute_patch_embeddings>`
  to store patch embeddings directly on |Label| objects when the
  ``embeddings_field`` argument is provided
  `#2626 <https://github.com/voxel51/fiftyone/pull/2626>`_
- Added support for passing frame-level fields directly to
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>`
  `#2418 <https://github.com/voxel51/fiftyone/pull/2418>`_
- Added an optional `dynamic=True` flag to
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  `#2372 <https://github.com/voxel51/fiftyone/pull/2372>`_
- Added support for declaring custom |Label| attributes via
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  `#2372 <https://github.com/voxel51/fiftyone/pull/2372>`_
- Adds a new
  :meth:`set_label_values() <fiftyone.core.collections.SampleCollection.set_label_values>`
  utility for setting attributes on |Label| instances by their IDs
  `#2372 <https://github.com/voxel51/fiftyone/pull/2372>`_
- Always update dataset's `last_loaded_at` property when they are loaded
  `#2375 <https://github.com/voxel51/fiftyone/pull/2375>`_
- Migrated runs to a separate database collection, for efficiency
  `#2189 <https://github.com/voxel51/fiftyone/pull/2189>`_
- Added an :func:`exact_frame_count() <fiftyone.utils.video.exact_frame_count>`
  utility for computing exact video frame counts
  `#2373 <https://github.com/voxel51/fiftyone/pull/2373>`_
- Updated the :ref:`3D visualizer <3d-detections>` to use true centroid (not
  bottom-center) coordinates for 3D detections
  `#2474 <https://github.com/voxel51/fiftyone/pull/2474>`_
- Added support for loading specific group slice(s) when using
  :meth:`iter_groups() <fiftyone.core.collections.SampleCollection.iter_groups>`
  and
  :meth:`get_group() <fiftyone.core.collections.SampleCollection.get_group>`
  `#2528 <https://github.com/voxel51/fiftyone/pull/2528>`_
- Added an
  :meth:`exclude_groups() <fiftyone.core.collections.SampleCollection.exclude_groups>`
  view stage `#2451 <https://github.com/voxel51/fiftyone/pull/2451>`_
- Added support for importing annotations directly on grouped datasets
  `#2349 <https://github.com/voxel51/fiftyone/pull/2349>`_
- Added a :func:`group_collections() <fiftyone.utils.groups.group_collections>`
  utility for merging multiple collections into a grouped dataset
  `#2332 <https://github.com/voxel51/fiftyone/pull/2332>`_
- Added support for converting an existing dataset into a grouped dataset via
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  `#2332 <https://github.com/voxel51/fiftyone/pull/2332>`_
- Added support for deleting grouped fields when the dataset contains only one
  media type `#2332 <https://github.com/voxel51/fiftyone/pull/2332>`_
- Updated :meth:`Dataset.stats() <fiftyone.core.dataset.Dataset.stats>` to
  include media from all slices of grouped datasets
  `#2635 <https://github.com/voxel51/fiftyone/pull/2635>`_
- Fixed a bug when calling
  :meth:`to_frames() <fiftyone.core.collections.SampleCollection.to_frames>` on
  a view that filters the frames of the input dataset
  `#2361 <https://github.com/voxel51/fiftyone/pull/2361>`_
- Fixed some bugs when passing multiple aggregations with the same field name
  and type to
  :meth:`aggregate() <fiftyone.core.collections.SampleCollection.aggregate>`
  `#2617 <https://github.com/voxel51/fiftyone/pull/2617>`_
- Fixed a bug when manually unwinding list fields in aggregations
  `#2608 <https://github.com/voxel51/fiftyone/pull/2608>`_
- Fixed a bug when loading datasets with CVAT attributes stored in
  :ref:`VOC format <VOCDetectionDataset-import>`
  `#2359 <https://github.com/voxel51/fiftyone/pull/2359>`_
- Fixed a bug in default sidebar group expansion
  `#2441 <https://github.com/voxel51/fiftyone/pull/2441>`_

Annotation

- Added support for CVAT 2.4
  `#2597 <https://github.com/voxel51/fiftyone/pull/2597>`_
- Added support for providing custom task names for CVAT tasks
  `#2353 <https://github.com/voxel51/fiftyone/pull/2353>`_
- Fixed a bug when checking if CVAT projects exist
  `#2491 <https://github.com/voxel51/fiftyone/pull/2491>`_
- Fixed a bug when checking if CVAT tasks exist
  `#2070 <https://github.com/voxel51/fiftyone/pull/2070>`_

Zoo

- Added :ref:`Open Images V7 <dataset-zoo-open-images-v7>` to the zoo
  `#2446 <https://github.com/voxel51/fiftyone/pull/2446>`_
- Updated the :ref:`KITTI multiview <dataset-zoo-kitti-multiview>` and
  :ref:`quickstart-groups <dataset-zoo-quickstart-groups>` datasets to not use
  legacy 3D visualizer settings
  `#2474 <https://github.com/voxel51/fiftyone/pull/2474>`_
- Added support for filtering datasets when using
  :func:`list_zoo_datasets() <fiftyone.zoo.datasets.list_zoo_datasets>`
  `#2448 <https://github.com/voxel51/fiftyone/pull/2448>`_

Docs

- Added detailed :ref:`plugin documentation <fiftyone-plugins>`
  `#2442 <https://github.com/voxel51/fiftyone/pull/2442>`_
- Added :ref:`documentation <label-conversions>` for converting between common
  label formats `#2498 <https://github.com/voxel51/fiftyone/pull/2498>`_
- Added a :doc:`pandas vs FiftyOne </tutorials/pandas_comparison>` tutorial
  `#2310 <https://github.com/voxel51/fiftyone/pull/2310>`_
- Added a :ref:`pandas vs FiftyOne <pandas-cheat-sheet>` cheat sheet
  `#2329 <https://github.com/voxel51/fiftyone/pull/2329>`_
- Added a :ref:`FiftyOne terminology <terminology-cheat-sheet>` cheat sheet
  `#2484 <https://github.com/voxel51/fiftyone/pull/2484>`_
- Added a :ref:`view stage <views-cheat-sheet>` cheat sheet
  `#2452 <https://github.com/voxel51/fiftyone/pull/2452>`_
- Added a :ref:`filtering <filtering-cheat-sheet>` cheat sheet
  `#2447 <https://github.com/voxel51/fiftyone/pull/2447>`_

.. _release-notes-enterprise-v1.0:

.. _fiftyone-enterprise-1-0:

Voxel51 1.0
-----------
*Released November 8, 2022*

Includes all features from :ref:`FiftyOne 0.18.0 <release-notes-v0.18.0>`,
plus:

News

- Voxel51 is now generally available,
  :ref:`read more here <fiftyone-enterprise>`!

.. _release-notes-v0.18.0:

FiftyOne 0.18.0
---------------
*Released November 8, 2022*

App

- Significantly optimized the performance of the sidebar by lazily computing
  statistics only for currently visible fields
  `#2191 <https://github.com/voxel51/fiftyone/pull/2191>`_
- Added new :ref:`sidebar modes <app-sidebar-mode>` with updated default
  behavior that further optimizes the performance of the App for large datasets
  `#2191 <https://github.com/voxel51/fiftyone/pull/2191>`_
- Added support for configuring the :ref:`sidebar mode <app-sidebar-mode>`
  dynamically in the App and programmatically on a per-dataset basis
  `#2191 <https://github.com/voxel51/fiftyone/pull/2191>`_
- Added support for programmatically configuring
  :ref:`sidebar groups <app-sidebar-groups>` and default expansion states on a
  per-dataset basis `#2190 <https://github.com/voxel51/fiftyone/pull/2190>`_
- Added support for viewing field-level descriptions via a new
  :ref:`field tooltip <app-fields-sidebar>`
  `#2216 <https://github.com/voxel51/fiftyone/pull/2216>`_
- Added support for filtering by and viewing stats for custom embedded document
  attributes `#1825 <https://github.com/voxel51/fiftyone/pull/1825>`_
- Added a new light mode option!
  `#2156 <https://github.com/voxel51/fiftyone/pull/2156>`_
- Improved responsiveness of the sidebar when toggling fields on and off
  `#2247 <https://github.com/voxel51/fiftyone/pull/2247>`_
- Improved responsiveness and state management of the view bar
  `#2230 <https://github.com/voxel51/fiftyone/pull/2230>`_
- Restored the ability to shift-select multiple samples in the grid view
  `#2110 <https://github.com/voxel51/fiftyone/issues/2110>`_
- Fixed an issue that could cause unselected label fields to be inadvertently
  tagged when using the label tagging UI
  `#2121 <https://github.com/voxel51/fiftyone/issues/2121>`_
- Fixed an issue that would prevent label tags applied on patch views in the
  tagging UI from persisting to the underlying dataset
  `#2113 <https://github.com/voxel51/fiftyone/issues/2113>`_
- Fixed an issue that could arise when loading a group dataset with sparse
  alternate media fields
  `#2164 <https://github.com/voxel51/fiftyone/issues/2164>`_
- Fixed some issues with datetime rendering and timezone handling
  `#2111 <https://github.com/voxel51/fiftyone/issues/2111>`_,
  `#2112 <https://github.com/voxel51/fiftyone/issues/2112>`_

Core

- Added support for declaring
  :ref:`custom dynamic attributes <dynamic-attributes>` on datasets!
  `#1825 <https://github.com/voxel51/fiftyone/pull/1825>`_
- Added support for storing
  :ref:`field-level metadata <storing-field-metadata>` on datasets
  `#2216 <https://github.com/voxel51/fiftyone/pull/2216>`_
- Added native support for installing on Apple Silicon with MongoDB 6
  `#2165 <https://github.com/voxel51/fiftyone/pull/2165>`_
- Dataset creation using default naming is now multiprocess-safe
  `#2097 <https://github.com/voxel51/fiftyone/pull/2097>`_
- Optimized the implementation of tagging samples and labels
  `#2203 <https://github.com/voxel51/fiftyone/pull/2203>`_,
  `#2208 <https://github.com/voxel51/fiftyone/pull/2208>`_
- Optimized the implementation of
  :meth:`select() <fiftyone.core.collections.SampleCollection.select>`,
  :meth:`select_by() <fiftyone.core.collections.SampleCollection.select_by>`,
  and
  :meth:`select_groups() <fiftyone.core.collections.SampleCollection.select_groups>`
  when performing ordered selections
  `#2227 <https://github.com/voxel51/fiftyone/pull/2227>`_
- Updated the logic of
  :meth:`exists() <fiftyone.core.collections.SampleCollection.exists>` to be
  more intuitive for frame fields
  `#2209 <https://github.com/voxel51/fiftyone/pull/2209>`_
- Upgraded server and MongoDB requirements to `pymongo>=3.11`, `motor>=2.3` and
  newer pinned versions of `mongoengine`, `starlette`, and `strawberry-graphql`
  `#2215 <https://github.com/voxel51/fiftyone/pull/2215>`_
- Added support for modifying the filepaths of a frame view
  `#2193 <https://github.com/voxel51/fiftyone/pull/2193>`_
- Improved the implementation of
  :meth:`merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>` and
  related methods to safely cleanup in case of failed merges
  `#2135 <https://github.com/voxel51/fiftyone/pull/2135>`_
- Fixed some bugs that could occur when creating frame views into grouped
  collections `#2144 <https://github.com/voxel51/fiftyone/pull/2144>`_
- Fixed a bug when using
  :meth:`select_by() <fiftyone.core.collections.SampleCollection.select_by>`
  with `ObjectId` fields
  `#2140 <https://github.com/voxel51/fiftyone/pull/2140>`_
- Added an option to import annotation IDs when loading data stored in
  :ref:`COCO format <COCODetectionDataset-import>`
  `#2122 <https://github.com/voxel51/fiftyone/pull/2122>`_
- Added support for including the export directory in the `dataset.yaml` file
  generated by :ref:`YOLOv5 exports <YOLOv5Dataset-export>`
  `#2114 <https://github.com/voxel51/fiftyone/pull/2114>`_

Annotation

- Updated the default CVAT endpoint to https://app.cvat.ai
  `#2228 <https://github.com/voxel51/fiftyone/pull/2228>`_
- Fixed a bug that would cause annotation runs involving unlabeled samples to
  crash when using the Label Studio backend
  `#2145 <https://github.com/voxel51/fiftyone/pull/2145>`_

Zoo

- Added support for using CUDA devices when running the
  :ref:`CLIP model <model-zoo-clip-vit-base32-torch>` from the zoo
  `#2201 <https://github.com/voxel51/fiftyone/pull/2201>`_

.. _release-notes-v0.17.2:

FiftyOne 0.17.2
---------------
*Released September 20, 2022*

App

- Fixed a backward compatibility bug when connecting to older database versions
  `#2103 <https://github.com/voxel51/fiftyone/pull/2103>`_

.. _release-notes-v0.17.1:

FiftyOne 0.17.1
---------------
*Released September 20, 2022*

Core

- Removed `TypedDict` usage introduced in v0.17.0 that is not supported in
  Python 3.7 `#2100 <https://github.com/voxel51/fiftyone/pull/2100>`_

.. _release-notes-v0.17.0:

FiftyOne 0.17.0
---------------
*Released September 19, 2022*

App

- Added support for :ref:`visualizing grouped datasets <groups-app>` in the
  App `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_
- Added support for :ref:`visualizing point cloud samples <app-3d-visualizer>`
  in the modal `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_
- Added support for visualizing and interacting with |GeoLocation| data in a
  new :ref:`Map panel <app-map-panel>`
  `#1976 <https://github.com/voxel51/fiftyone/pull/1976>`_
- Added initial support for :ref:`custom App plugins <fiftyone-plugins>`
  `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_
- Added support for configuring
  :ref:`multiple media fields <app-multiple-media-fields>`
  `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_
- Fixed Google Colab screenshotting and cell updates
  `#2069 <https://github.com/voxel51/fiftyone/pull/2069>`_

Core

- Added support for :ref:`grouped datasets <groups>`, e.g., multiple camera
  view scenes `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_
- Added support for point cloud samples in grouped datasets
  `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_
- Added an :attr:`app_config <fiftyone.core.dataset.Dataset.app_config>`
  property to datasets for :ref:`configuring App behavior <dataset-app-config>`
  on a per-dataset basis
  `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_
- Added an optional `rel_dir` parameter to
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>`
  and
  :meth:`draw_labels() <fiftyone.core.collections.SampleCollection.draw_labels>`
  `#2060 <https://github.com/voxel51/fiftyone/pull/2060>`_
- Added an optional `abs_paths=True` option to
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>`
  `#2060 <https://github.com/voxel51/fiftyone/pull/2060>`_
- Added an optional ``use_dirs=True`` parameter to
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>`
  that causes metadata to be exported in per-sample/frame JSON files
  `#2028 <https://github.com/voxel51/fiftyone/pull/2028>`_
- Updated the :ref:`COCO importer <COCODetectionDataset-import>` to load all
  available label types by default
  `#1869 <https://github.com/voxel51/fiftyone/pull/1869>`_
- Fixed a bug when passing `ordered=True` to
  :meth:`select_by() <fiftyone.core.collections.SampleCollection.select_by>`
  `#2059 <https://github.com/voxel51/fiftyone/pull/2059>`_
- Fixed an error that would occur when storing
  :ref:`custom embedded documents <custom-embedded-documents>` on dynamic
  label attributes `#2051 <https://github.com/voxel51/fiftyone/pull/2051>`_
- Fixed a
  :meth:`match_frames() <fiftyone.core.collections.SampleCollection.match_frames>`
  bug that caused all frames to be included, even if the view filters the
  frames `#2029 <https://github.com/voxel51/fiftyone/pull/2029>`_

Docs

- Added a :doc:`tutorial </tutorials/detectron2>` showing how to integrate
  FiftyOne into a Detectron2 model training pipeline
  `#2054 <https://github.com/voxel51/fiftyone/pull/2054>`_

Annotation

- Fixed a bug that occurred when checking if tasks exist on CVAT v2 servers
  `#2070 <https://github.com/voxel51/fiftyone/pull/2070>`_
- Fixed an error that occurred when deserializing Label Studio annotation
  results `#2074 <https://github.com/voxel51/fiftyone/pull/2074>`_

Zoo

- Added :ref:`clip-vit-base32-torch <model-zoo-clip-vit-base32-torch>` to the
  model zoo! `#2072 <https://github.com/voxel51/fiftyone/pull/2072>`_
- Added the :ref:`Quickstart Groups dataset <dataset-zoo-quickstart-groups>`
  to the dataset zoo! `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_
- Added the :ref:`KITTI Multiview dataset <dataset-zoo-kitti-multiview>` to the
  dataset zoo! `#1765 <https://github.com/voxel51/fiftyone/pull/1765>`_

.. _release-notes-v0.16.6:

FiftyOne 0.16.6
---------------
*Released August 25, 2022*

App

- Fixed a bug that caused the App to break when sample tags contained `.`
  `#1924 <https://github.com/voxel51/fiftyone/pull/1924>`_
- Fixed search results alignment
  `#1930 <https://github.com/voxel51/fiftyone/pull/1930>`_
- Fixed App refreshes after view changes had occurred from the view bar
  `#1931 <https://github.com/voxel51/fiftyone/pull/1931>`_
- Fixed mask targets rendering in the tooltip
  `#1943 <https://github.com/voxel51/fiftyone/pull/1943>`_
  `#1949 <https://github.com/voxel51/fiftyone/pull/1949>`_
- Fixed classification confusion matrix connections
  `#1967 <https://github.com/voxel51/fiftyone/pull/1967>`_

Core

- Added :ref:`save contexts <save-contexts>`, which enable efficient batch
  edits of datasets and views
  `#1727 <https://github.com/voxel51/fiftyone/pull/1727>`_
- Added Plotly v5 support
  `#1981 <https://github.com/voxel51/fiftyone/pull/1981>`_
- Added a :ref:`quantiles aggregation <aggregations-quantiles>`
  `#1937 <https://github.com/voxel51/fiftyone/pull/1937>`_
- Added support for writing transformed images/videos to new locations in the
  :func:`transform_images() <fiftyone.utils.image.transform_images>` and
  :func:`transform_videos() <fiftyone.utils.video.transform_videos>` functions
  `#2007 <https://github.com/voxel51/fiftyone/pull/2007>`_
- Added support for configuring the
  :ref:`package-wide logging level <configuring-fiftyone>`
  `#2009 <https://github.com/voxel51/fiftyone/pull/2009>`_
- Added more full-featured support for serializing and deserializing datasets,
  views, and samples via `to_dict()` and `from_dict()`
  `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- Added support for dynamic attributes when performing coerced exports
  `#1993 <https://github.com/voxel51/fiftyone/pull/1993>`_
- Introduced the notion of client compatibility versions
  `#2017 <https://github.com/voxel51/fiftyone/pull/2017>`_
- Extended :meth:`stats() <fiftyone.core.collections.SampleCollection>` to all
  sample collections `#1940 <https://github.com/voxel51/fiftyone/pull/1940>`_
- Added support for serializing aggregations
  `#1911 <https://github.com/voxel51/fiftyone/pull/1911>`_
- Added :func:`weighted_sample() <fiftyone.utils.random.weighted_sample>`
  and :func:`balanced_sample() <fiftyone.utils.random.balanced_sample>`
  utility methods `#1925 <https://github.com/voxel51/fiftyone/pull/1925>`_
- Added an optional ``new_ids=True`` option to
  :meth:`Dataset.add_collection() <fiftyone.core.dataset.Dataset.add_collection>`
  that generates new sample/frame IDs when adding the samples
  `#1927 <https://github.com/voxel51/fiftyone/pull/1927>`_
- Added support for the `path` variable in `dataset.yaml` of
  :ref:`YOLOv5 datasets <YOLOv5Dataset-import>`
  `#1903 <https://github.com/voxel51/fiftyone/issues/1903>`_
- Fixed a bug that prevented using
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  to set frame-level label fields
  `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- Fixed automatic declaration of frame fields when computing embeddings on a
  frame view `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- Fixed a regression that caused label ID fields to be returned as
  `ObjectID` `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- Fixed a bug that allowed default frame fields to be excluded
  `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- :class:`ClipsView <fiftyone.core.clips.ClipsView>` instances will now report
  their `metadata` type as |VideoMetadata|
  `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- Fixed
  :meth:`load_evaluation_view() <fiftyone.core.dataset.Dataset.load_evaluation_view>`
  when ``select_fields`` is ``True``
  `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- Fixed boolean field parsing when declaring fields
  `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- Fixed a bug that caused nested embedded documents to corrupt datasets
  `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_
- Fixed a bug that prevented assignment of array-valued dynamic attributes
  to labels `#1922 <https://github.com/voxel51/fiftyone/pull/1922>`_

Annotation

- Added a new :ref:`Label Studio integration! <label-studio-integration>`
  `#1848 <https://github.com/voxel51/fiftyone/pull/1848>`_
- Optimized loading CVAT annotations and performing operations on
  :class:`CVATAnnotationResults <fiftyone.utils.cvat.CVATAnnotationResults>`
  `#1944 <https://github.com/voxel51/fiftyone/pull/1944>`_
- Upgraded the :class:`AnnotationAPI <fiftyone.utils.annotations.AnnotationAPI>`
  interface `#1997 <https://github.com/voxel51/fiftyone/pull/1997>`_
- Fixed loading group IDs in CVAT video tasks
  `#1917 <https://github.com/voxel51/fiftyone/pull/1917>`_
- Fixed uploading to a CVAT project when no label schema is provided
  `#1926 <https://github.com/voxel51/fiftyone/pull/1926>`_

.. _release-notes-v0.16.5:

FiftyOne 0.16.5
---------------
*Released June 24, 2022*

App

- Fixed dataset selection searches
  `#1907 <https://github.com/voxel51/fiftyone/pull/1907>`_
- Fixed dataset results for long dataset names
  `#1907 <https://github.com/voxel51/fiftyone/pull/1907>`_

.. _release-notes-v0.16.4:

FiftyOne 0.16.4
---------------
*Released June 21, 2022*

App

- Fixed frame fields omission in the sidebar
  `#1899 <https://github.com/voxel51/fiftyone/pull/1899>`_

.. _release-notes-v0.16.3:

FiftyOne 0.16.3
---------------
*Released June 20, 2022*

App

- Added hotkey to hide overlays while pressed
  `#1779 <https://github.com/voxel51/fiftyone/pull/1779>`_
- Changed expanded view ESC sequence to reset zoom before frame scrubbing
  `#1810 <https://github.com/voxel51/fiftyone/pull/1810>`_
- Fixed the expanded view tooltip when a keypoint has ``nan`` point(s)
  `#1828 <https://github.com/voxel51/fiftyone/pull/1828>`_
- Fixed initial loading of keypoint skeletons
  `#1828 <https://github.com/voxel51/fiftyone/pull/1828>`_
- Fixed |Classifications| rendering in the grid
  `#1828 <https://github.com/voxel51/fiftyone/pull/1828>`_
- Fixed App loads for environments with old (``<=v0.14.0``) datasets that have
  yet to be migrated `#1829 <https://github.com/voxel51/fiftyone/pull/1829>`_
- Fixed spurious loading states from tagging in the expanded view
  `#1834 <https://github.com/voxel51/fiftyone/pull/1834>`_
- Fixed a bug that caused frame classifications to be incorrectly rendered in
  the grid `#1877 <https://github.com/voxel51/fiftyone/pull/1877>`_
- Fixed active (checked) field persistence in the grid when changing views
  `#1878 <https://github.com/voxel51/fiftyone/pull/1878>`_
- Fixed views and actions that contain ``BSON``
  `#1879 <https://github.com/voxel51/fiftyone/pull/1879>`_
- Fixed ``JSON`` rendering in the expanded view for nested data
  `#1880 <https://github.com/voxel51/fiftyone/pull/1880>`_
- Fixed selection and expansion for bad media files
  `#1882 <https://github.com/voxel51/fiftyone/pull/1882>`_
- Fixed ``Other`` plot tab ``date`` and ``datetime`` fields with ``None``
  values `#1817 <https://github.com/voxel51/fiftyone/pull/1817>`_
- Increased results from 10 to 200 for search selectors
  `#1875 <https://github.com/voxel51/fiftyone/pull/1875>`_
- Fixed App issues related to dataset deletion and dataset schema changes
  `#1875 <https://github.com/voxel51/fiftyone/pull/1875>`_

Core

- Added ``skeleton`` and ``skeleton_key`` to the OpenLABEL
  :ref:`image <OpenLABELImageDataset-import>` and
  :ref:`video <OpenLABELVideoDataset-import>` importers
  `#1812 <https://github.com/voxel51/fiftyone/pull/1812>`_
- Fixed a database field issue in
  :meth:`clone_frame_field() <fiftyone.core.dataset.Dataset.clone_frame_field>`
  and
  :meth:`clone_sample_field() <fiftyone.core.dataset.Dataset.clone_sample_field>`,
  `#1824 <https://github.com/voxel51/fiftyone/pull/1824>`_
- Fixed using zoo models with the newest version of Torchvision
  `#1838 <https://github.com/voxel51/fiftyone/pull/1838>`_
- Added
  :func:`classifications_to_detections() <fiftyone.utils.labels.classifications_to_detections>`
  for converting classifications to detections
  `#1842 <https://github.com/voxel51/fiftyone/pull/1842>`_
- Set forking as the default for macOS multiprocessing
  `#1844 <https://github.com/voxel51/fiftyone/pull/1844>`_
- Added :attr:`dataset.tags <fiftyone.core.dataset.Dataset.tags>`
  for organizing datasets
  `#1845 <https://github.com/voxel51/fiftyone/pull/1845>`_
- Added functionality to explicitly define classes for evaluation methods
  `#1858 <https://github.com/voxel51/fiftyone/pull/1858>`_
- Fixed ``tfrecord`` shard enumeration, i.e. zero indexing
  `#1859 <https://github.com/voxel51/fiftyone/pull/1859>`_
- Added support for label field dicts when importing labeled datasets
  `#1864 <https://github.com/voxel51/fiftyone/pull/1864>`_
- Removed non-XML or non-TXT files from CVAT, KITTI, CVATVideo
  `#1884 <https://github.com/voxel51/fiftyone/pull/1884>`_

Annotation

- Updated CVAT task and project processing
  `#1839 <https://github.com/voxel51/fiftyone/pull/1839>`_
- Added the ability to upload and download group ids from CVAT
  `#1876 <https://github.com/voxel51/fiftyone/pull/1876>`_

.. _release-notes-v0.16.2:

FiftyOne 0.16.2
---------------
*Released June 2, 2022*

App

- Added explicit error handling when ``FFmpeg`` is installed so it is made
  clear to the user that it must be installed to use video datasets in the App
  `#1801 <https://github.com/voxel51/fiftyone/pull/1801>`_
- Fixed range requests for media files, e.g. mp4s, on the server
  `#1786 <https://github.com/voxel51/fiftyone/pull/1786>`_
- Fixed tag rendering in the grid
  `#1808 <https://github.com/voxel51/fiftyone/pull/1808>`_
- Fixed tagging selected labels in the expanded view
  `#1808 <https://github.com/voxel51/fiftyone/pull/1808>`_
- Fixed ``session.view = None``
  `#1808 <https://github.com/voxel51/fiftyone/pull/1808>`_
- Fixed issues with patches views
  `#1808 <https://github.com/voxel51/fiftyone/pull/1808>`_

Core

- Fixed errors related to session-attached plots
  `#1808 <https://github.com/voxel51/fiftyone/pull/1808>`_

.. _release-notes-v0.16.1:

FiftyOne 0.16.1
---------------
*Released May 26, 2022*

App

- Fixed a bug that caused label rendering to be delayed until statistics
  were loaded `#1776 <https://github.com/voxel51/fiftyone/pull/1776>`_
- Fixed the ``v0.16.0`` migration that prevents label lists, e.g. |Detections|
  from showing their label filters when expanded in the sidebar
  `#1785 <https://github.com/voxel51/fiftyone/pull/1785>`_
- Fixed expanded samples in clips views which appeared to be empty
  `#1790 <https://github.com/voxel51/fiftyone/pull/1790>`_
- Fixed "Sort by similarity" with a `dist_field`
  `#1790 <https://github.com/voxel51/fiftyone/pull/1790>`_
- Fixed "Color by" for simple values (classifications, tags, etc.)
  `#1790 <https://github.com/voxel51/fiftyone/pull/1790>`_
- Fixed changing datasets when sort by similarity is set
  `#1790 <https://github.com/voxel51/fiftyone/pull/1790>`_
- Fixed mask and map coloring
  `#1790 <https://github.com/voxel51/fiftyone/pull/1790>`_
- Fixed fortran array handling for masks and maps
  `#1790 <https://github.com/voxel51/fiftyone/pull/1790>`_

Core

- Fixed a formatting issue when raising an exception because unsupported
  plotting backend was requested
  `#1794 <https://github.com/voxel51/fiftyone/pull/1794>`_

.. _release-notes-v0.16.0:

FiftyOne 0.16.0
---------------
*Released May 24, 2022*

App

- Added routing, e.g. `/datasets/:dataset-name`
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Redesigned the sidebar to support custom grouping and sorting of fields and
  tags `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Added graceful handling of deleted datasets in the App
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Fixed epoch rendering
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Fixed empty heatmap rendering
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Added stack traces to the new error page
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Fixed ``ESC`` when viewing single frame clips
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Fixed handling of unsupported videos
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Added support for opening the expanded view while sample(s) are selected
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_
- Fixed keypoint skeleton rendering for named skeletons of frame fields
  `#1713 <https://github.com/voxel51/fiftyone/pull/1713>`_

Core

- Fixed edge cases in
  :meth:`clone_frame_field() <fiftyone.core.dataset.Dataset.clone_frame_field>`,
  :meth:`merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>`,
  and
  :meth:`rename_frame_field() <fiftyone.core.dataset.Dataset.rename_frame_field>`
  `#1749 <https://github.com/voxel51/fiftyone/pull/1749>`_
- Fixed a bug that would cause non-persistent datasets to be prematurely
  deleted `#1747 <https://github.com/voxel51/fiftyone/pull/1747>`_
- Fixed loading relative paths in :ref:`YOLOv5 <YOLOv5Dataset-import>` format
  `#1721 <https://github.com/voxel51/fiftyone/pull/1721>`_
- Fixed image lists for the `image_path` parameter when importing
  :ref:`GeoTIFF datasets <GeoTIFFDataset-import>`
  `#1728 <https://github.com/voxel51/fiftyone/pull/1728>`_
- Added a :func:`find_duplicates() <fiftyone.utils.iou.find_duplicates>`
  utility to automatically find duplicate objects based on IoU
  `#1714 <https://github.com/voxel51/fiftyone/pull/1714>`_

.. _release-notes-v0.15.1:

FiftyOne 0.15.1
---------------
*Released April 26, 2022*

App

- Added support for rendering keypoint skeletons
  `#1601 <https://github.com/voxel51/fiftyone/pull/1601>`_
- Added support for rendering per-point confidences and other custom per-point
  attributes on |Keypoint| objects
  `#1601 <https://github.com/voxel51/fiftyone/pull/1601>`_
- Added support for rendering Fortan-ordered arrays
  `#1660 <https://github.com/voxel51/fiftyone/pull/1660>`_

Core

- Added support for
  :ref:`storing keypoint skeletons <storing-keypoint-skeletons>` on datasets
  `#1601 <https://github.com/voxel51/fiftyone/pull/1601>`_
- Added a
  :meth:`filter_keypoints() <fiftyone.core.collections.SampleCollection.filter_keypoints>`
  stage that applies per-`point` filters to |Keypoint| objects
  `#1601 <https://github.com/voxel51/fiftyone/pull/1601>`_
- Added support for rendering keypoints skeletons and missing keypoints to
  :meth:`draw_labels() <fiftyone.core.collections.SampleCollection.draw_labels>`
  `#1601 <https://github.com/voxel51/fiftyone/pull/1601>`_
- Added support for per-point confidences and other custom per-point attributes
  on |Keypoint| objects. See :ref:`this section <keypoints>` for details
  `#1601 <https://github.com/voxel51/fiftyone/pull/1601>`_
- Added a :meth:`concat() <fiftyone.core.collections.SampleCollection.concat>`
  view stage that allows for concatenating one collection onto another
  `#1662 <https://github.com/voxel51/fiftyone/pull/1662>`_
- Non-persistent datasets are now automatically deleted when using a custom
  `database_uri` `#1697 <https://github.com/voxel51/fiftyone/pull/1697>`_
- Added a `database_admin` config setting that can control whether database
  migrations are allowed. See :ref:`this page <database-migrations>` for
  details `#1692 <https://github.com/voxel51/fiftyone/pull/1692>`_
- Added a `database_name` config setting that allows for customizing the
  MongoDB database name `#1692 <https://github.com/voxel51/fiftyone/pull/1692>`_
- |Classification| attributes are now exported as tag attributes when exporting
  in :ref:`CVATImageDataset format <CVATImageDataset-export>`
  `#1686 <https://github.com/voxel51/fiftyone/pull/1686>`_
- The `iscrowd` attribute is now always populated when exporting in
  :ref:`COCO format <COCODetectionDataset-export>`
  `#1664 <https://github.com/voxel51/fiftyone/pull/1664>`_
- Fixed a `KeyError` bug when loading dataset with relative paths on Windows
  `#1675 <https://github.com/voxel51/fiftyone/pull/1675>`_

Brain

- Added `fiftyone-brain` wheels for Python 3.10
- Added support for installing `fiftyone-brain` on Apple Silicon

Annotation

- Fixed a `CSRF Failed` error when connecting to some CVAT servers
  `#1668 <https://github.com/voxel51/fiftyone/pull/1668>`_

Integrations

- Updated the :ref:`Lightning Flash integration <lightning-flash>` to support
  Flash versions 0.7.0 or later
  `#1671 <https://github.com/voxel51/fiftyone/pull/1671>`_

Zoo

- Added the :ref:`Families in the Wild dataset <dataset-zoo-fiw>` to the
  FiftyOne Dataset Zoo!
  `#1663 <https://github.com/voxel51/fiftyone/pull/1663>`_

.. _release-notes-v0.15.0:

FiftyOne 0.15.0
---------------
*Released March 23, 2022*

App

- Fixed :class:`Regression <fiftyone.core.labels.Regression>` rendering in the
  visualizer `#1604 <https://github.com/voxel51/fiftyone/pull/1604>`_

Core

- Added a :meth:`Dataset.delete_frames() <fiftyone.core.dataset.Dataset.delete_frames>`
  method that allows for deleting frames by ID
  `#1650 <https://github.com/voxel51/fiftyone/pull/1650>`_
- Added a :meth:`keep_fields() <fiftyone.core.view.DatasetView.keep_fields>`
  method to |DatasetView| and its subclasses
  `#1616 <https://github.com/voxel51/fiftyone/pull/1616>`_
- Added a :func:`lines() <fiftyone.core.plots.base.lines>` method that allows
  for plotting lines whose scatter points can be interactively selected via the
  typical `interactive plotting workflows <https://voxel51.com/docs/fiftyone/user_guide/plots.html>`_
  `#1614 <https://github.com/voxel51/fiftyone/pull/1614>`_
- Added an optional `force_rgb=True` syntax when importing/exporting/creating
  TF records using all relevant methods in :mod:`fiftyone.utils.tf`
  `#1612 <https://github.com/voxel51/fiftyone/pull/1612>`_
- Added support for passing additional kwargs to the `fiftyone convert` CLI
  command
  `#1612 <https://github.com/voxel51/fiftyone/pull/1612>`_
- Added support for annotating video-level labels when using
  :func:`draw_labeled_videos() <fiftyone.utils.annotations.draw_labeled_videos>`
  `#1619 <https://github.com/voxel51/fiftyone/pull/1619>`_
- Added the ability to slice using a |ViewField|
  `#1630 <https://github.com/voxel51/fiftyone/pull/1630>`_
- Fixed bug in :func:`from_images_dir() <fiftyone.utils.tf.from_images_dir>`
  where attempting to load 4-channel images errored even if `force_rgb=True`
  `#1632 <https://github.com/voxel51/fiftyone/pull/1632>`_
- Fixed a bug that prevented frames from being attached to video collections
  when aggregating expressions that involve both |Sample|-level and
  |Frame|-level fields
  `#1644 <https://github.com/voxel51/fiftyone/pull/1644>`_
- Added support for importing :ref:`image <OpenLABELImageDataset-import>` and
  :ref:`video <OpenLABELVideoDataset-import>` datasets in
  `OpenLABEL format <https://www.asam.net/index.php?eID=dumpFile&t=f&f=3876&token=413e8c85031ae64cc35cf42d0768627514868b2f#_introduction>`_
  `#1609 <https://github.com/voxel51/fiftyone/pull/1609>`_

Annotation

- Added support for CVATv2 servers when using the CVAT backend
  `#1638 <https://github.com/voxel51/fiftyone/pull/1638>`_
- Added an `issue_tracker` argument to
  :meth:`annotate() <fiftyone.core.collections.SampleCollection.annotate>`
  when using the CVAT backend
  `#1625 <https://github.com/voxel51/fiftyone/pull/1625>`_
- Added a `dest_field` argument to
  :func:`load_annotations() <fiftyone.utils.annotations.load_annotations>`
  which allows you to specify the name of the field to which to load annotations
  `#1642 <https://github.com/voxel51/fiftyone/pull/1642>`_
- Added a property to annotation backends that decides whether to allow
  annotation of video-level labels
  `#1655 <https://github.com/voxel51/fiftyone/pull/1655>`_
- Fixed a bug where views that dynamically modify label strings would result in
  labels not being uploaded to the annotation backend
  `#1647 <https://github.com/voxel51/fiftyone/pull/1647>`_

Docs

- Added :ref:`documentation <custom-embedded-documents>` for defining custom
  |EmbeddedDocument| and |DynamicEmbeddedDocument| classes
  `#1617 <https://github.com/voxel51/fiftyone/pull/1617>`_
- Added :ref:`documentation <view-slicing>` about boolean view indexing to the
  user guide `#1617 <https://github.com/voxel51/fiftyone/pull/1617>`_
- Added a :doc:`recipe </recipes/creating_views>` for creating views and view
  expressions `#1641 <https://github.com/voxel51/fiftyone/pull/1641>`_

.. _release-notes-v0.14.4:

FiftyOne 0.14.4
---------------
*Released February 7, 2022*

News

- With support from the `ActivityNet team <http://activity-net.org/download.html>`_,
  FiftyOne is now a recommended tool for downloading, visualizing, and
  evaluating on the Activitynet dataset! Check out
  :ref:`this guide <activitynet>` for more details

App

- Fixed encoding of sample media URLs so image and video filepaths with special
  characters are supported
- Fixed an error that would occur when rendering empty |Keypoint| instances

Core

- Added an official
  `Dockerfile <https://github.com/voxel51/fiftyone/blob/main/Dockerfile>`_
- Changed the default implementation of
  :meth:`to_frames() <fiftyone.core.collections.SampleCollection.to_frames>` to
  assume that the user has already sampled the frames offline and stored their
  locations in a `filepath` field of each |Frame| in their video dataset. See
  :ref:`this section <frame-views>` for more details
- Updated :meth:`DatasetView.save() <fiftyone.core.view.DatasetView.save>` to
  save changes to (only) the samples in the view to the underlying dataset
- Added a new :meth:`DatasetView.keep() <fiftyone.core.view.DatasetView.keep>`
  method that deletes any samples that are not in the view from the underlying
  dataset
- Added
  :meth:`InteractivePlot.save() <fiftyone.core.plots.base.InteractivePlot.save>`
  and
  :meth:`ViewPlot.save() <fiftyone.core.plots.base.ViewPlot>` methods that can
  be used to save plots as static images
- Added support for populating query distances on a dataset when using
  :meth:`sort_by_similarity() <fiftyone.core.collections.SampleCollection.sort_by_similarity>`
  to query by similarity
- Added a
  :func:`instances_to_polylines() <fiftyone.utils.labels.instances_to_polylines>`
  utility that converts instance segmentations to |Polylines| format
- Added support for frame labels to all conversion methods in the
  :mod:`fiftyone.utils.labels` module
- Updated the implementation of
  :meth:`Detection.to_polyline() <fiftyone.core.labels.Detection.to_polyline>`
  so that all attributes are included rather than just ETA-supported ones
- Added support for including empty labels via an `include_missing`
  keyword argument in
  :func:`add_yolo_labels() <fiftyone.utils.yolo.add_yolo_labels>`
- Added a
  :func:`download_youtube_videos() <fiftyone.utils.youtube.download_youtube_videos>`
  utility for efficiently and robustly downloading videos or specific segments
  from YouTube
- Added a `skip_failures` flag to
  :func:`transform_images() <fiftyone.utils.image.transform_images>` and
  :func:`transform_videos() <fiftyone.utils.video.transform_videos>`
- Added `shuffle` and `seed` parameters to
  :class:`FiftyOneImageLabelsDatasetImporter <fiftyone.utils.data.importers.FiftyOneImageLabelsDatasetImporter>`
  and
  :class:`FiftyOneVideoLabelsDatasetImporter <fiftyone.utils.data.importers.FiftyOneVideoLabelsDatasetImporter>`
- Added an `include_all_data` parameter to
  :class:`YOLOv5DatasetImporter <fiftyone.utils.yolo.YOLOv5DatasetImporter>`
- Resolved a bug that would previously cause an error when writing aggregations
  on video datasets that involve applying expressions directly to `"frames"`

Annotation

- Added support for :ref:`importing <CVATImageDataset-import>` and
  :ref:`exporting <CVATImageDataset-export>` sample-level tags in CVAT format
- Fixed a bug that prevented existing label fields such as |Detections| that
  can contain multiple annotation types (boxes or instances) from being
  specified in calls to
  :meth:`annotate() <fiftyone.core.collections.SampleCollection.annotate>`
- CVAT login credentials are no longer included in exception messages

Zoo

- Added :ref:`ActivityNet 100 <dataset-zoo-activitynet-100>` to the dataset
  zoo!
- Added :ref:`ActivityNet 200 <dataset-zoo-activitynet-200>` to the dataset
  zoo!
- Added :ref:`Kinetics 400 <dataset-zoo-kinetics-400>` to the dataset zoo!
- Added :ref:`Kinetics 600 <dataset-zoo-kinetics-600>` to the dataset zoo!
- Added :ref:`Kinetics 700 <dataset-zoo-kinetics-700>` to the dataset zoo!
- Added :ref:`Kinetics 700-2020 <dataset-zoo-kinetics-700-2020>` to the dataset
  zoo!

.. _release-notes-v0.14.3:

FiftyOne 0.14.3
---------------
*Released January 13, 2022*

Core

- Added hollow support for 32-bit systems (a
  :ref:`database_uri <configuring-mongodb-connection>` must be used in such
  cases)
- Added support for indexing into datasets using boolean arrays or view
  expressions via new `dataset[bool_array]` and `dataset[bool_expr]` syntaxes
- Added support for registering custom |EmbeddedDocument| classes that can be
  used to populate fields and embedded fields of datasets
- Added support for importing and exporting `confidence` in YOLO formats
- Added support for directly passing a `filename -> filepath` mapping dict to
  the `data_path` parameter to
  :ref:`dataset importers <importing-datasets>`
- Added graceful casting of `int`-like and `float`-like values like
  `np.float(1.0)` to their respective Python primitives for storage in the
  database
- Changed the default to `num_workers=0` when using methods like
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`
  to apply Torch models on Windows, which avoids multiprocessing issues
- Fixed a bug when calling
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`
  with both the `classes` and `compute_mAP=True` arguments provided
- Fixed a bug that could arise when importing segmentation data from a COCO
  JSON that contains objects with `[]` segmentation data
- Fixed a bug in expressions containing near-epoch dates
- Added support for setting frame-level fields by passing frame number dicts to
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
- Fixes a bug that prevented
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
  from working as expected when `key_field="id"` argument is used
- Fixed a bug that occurred when computing patch embeddings defined by
  :ref:`polylines <polylines>`
- Added decision thresholds to the tooltips of PR/ROC curves plotted via the following methods:
    - :meth:`BinaryClassificationResults.plot_pr_curve() <fiftyone.utils.eval.classification.BinaryClassificationResults.plot_pr_curve>`
    - :meth:`BinaryClassificationResults.plot_roc_curve() <fiftyone.utils.eval.classification.BinaryClassificationResults.plot_roc_curve>`
    - :meth:`COCODetectionResults.plot_pr_curves() <fiftyone.utils.eval.coco.COCODetectionResults.plot_pr_curves>`
    - :meth:`OpenImagesDetectionResults.plot_pr_curves() <fiftyone.utils.eval.openimages.OpenImagesDetectionResults.plot_pr_curves>`

Brain

- Graceful handling of missing/uncomputable embeddings in
  :func:`compute_uniqueness() <fiftyone.brain.compute_uniqueness>`
- Graceful handling of edge cases like `fraction <= 0` in
  :meth:`find_duplicates() <fiftyone.brain.similarity.DuplicatesMixin.find_duplicates>`,
- Removed a spurious warning message that was previously logged when computing
  patch embeddings for a collection containing samples with no patches

Annotation

- Added a new :ref:`Labelbox integration <labelbox-integration>`!
- Added an :func:`import_annotations() <fiftyone.utils.cvat.import_annotations>`
  method for importing existing CVAT projects or task(s) into FiftyOne
- Added support for :ref:`configuring the size of CVAT tasks <cvat-large-runs>`
  via a new `task_size` parameter
- Added graceful handling of deleted tasks when importing annotations from CVAT
  via
  :meth:`load_annotations() <fiftyone.core.dataset.Dataset.load_annotations>`
- Added an `unexpected` parameter that provides
  :ref:`a variety of options <cvat-unexpected-annotations>` for handling
  unexpected annotations returned by the CVAT API
- Added support for passing request headers to the CVAT API
- Fixed a bug that occurred when importing single frame track segments from CVAT

Zoo

- Fixed a regression in `fiftyone==0.14.1` that prevented
  :ref:`zoo datasets <dataset-zoo>` that use the Torch backend from being
  downloaded
- Added the following TF2 models to the Model Zoo!
    - :ref:`centernet-hg104-1024-coco-tf2 <model-zoo-centernet-hg104-1024-coco-tf2>`
    - :ref:`centernet-resnet101-v1-fpn-512-coco-tf2 <model-zoo-centernet-resnet101-v1-fpn-512-coco-tf2>`
    - :ref:`centernet-resnet50-v2-512-coco-tf2 <model-zoo-centernet-resnet50-v2-512-coco-tf2>`
    - :ref:`centernet-mobilenet-v2-fpn-512-coco-tf2 <model-zoo-centernet-mobilenet-v2-fpn-512-coco-tf2>`
    - :ref:`efficientdet-d0-512-coco-tf2 <model-zoo-efficientdet-d0-512-coco-tf2>`
    - :ref:`efficientdet-d1-640-coco-tf2 <model-zoo-efficientdet-d1-640-coco-tf2>`
    - :ref:`efficientdet-d2-768-coco-tf2 <model-zoo-efficientdet-d2-768-coco-tf2>`
    - :ref:`efficientdet-d3-896-coco-tf2 <model-zoo-efficientdet-d3-896-coco-tf2>`
    - :ref:`efficientdet-d4-1024-coco-tf2 <model-zoo-efficientdet-d4-1024-coco-tf2>`
    - :ref:`efficientdet-d5-1280-coco-tf2 <model-zoo-efficientdet-d5-1280-coco-tf2>`
    - :ref:`efficientdet-d6-1280-coco-tf2 <model-zoo-efficientdet-d6-1280-coco-tf2>`
    - :ref:`efficientdet-d7-1536-coco-tf2 <model-zoo-efficientdet-d7-1536-coco-tf2>`
    - :ref:`ssd-mobilenet-v2-320-coco17 <model-zoo-ssd-mobilenet-v2-320-coco17>`
    - :ref:`ssd-mobilenet-v1-fpn-640-coco17 <model-zoo-ssd-mobilenet-v1-fpn-640-coco17>`

.. _release-notes-v0.14.2:

FiftyOne 0.14.2
---------------
*Released November 24, 2021*

App

- Improved mask loading times for |Segmentation|, |Heatmap|, and |Detection|
  labels with instance masks

Core

- Optimized image metadata calculation to read only the bare minimum byte
  content of each image
- Improved handling of relative paths and user paths in config settings and
  environment variables
- Optimized database I/O and improved the helpfulness of warnings/errors that
  are generated when applying models via
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`,
  :meth:`compute_embeddings() <fiftyone.core.collections.SampleCollection.compute_embeddings>`,
  and
  :meth:`compute_patch_embeddings() <fiftyone.core.collections.SampleCollection.compute_patch_embeddings>`
- Resolved a `memory leak <https://github.com/voxel51/fiftyone/issues/1442>`_
  that could occur when computing predictions/embeddings for very large
  datasets with Torch models

Brain

- Added the `points` keyword argument to
  :func:`compute_visualization() <fiftyone.brain.compute_visualization>` for
  providing your own manually computed low-dimensional representation for use
  with interactive embeddings plots
- Graceful handling of missing/uncomputable embeddings in
  :func:`compute_visualization() <fiftyone.brain.compute_visualization>` and
  :func:`compute_similarity() <fiftyone.brain.compute_similarity>`
- Added checks that occur at the start of all methods to ensure that any
  required dependencies are installed prior to performing any expensive
  computations

Annotation

- Changed CVAT uploads to retain original filenames
- A helpful error is now raised when the `"frames."` prefix is omitted from
  label fields when requesting spatial annotations on video datasets

Zoo

- Patched an issue that prevented downloading the
  :ref:`VOC-2007 <dataset-zoo-voc-2007>` and
  :ref:`VOC-2012 <dataset-zoo-voc-2012>` datasets from the zoo

.. _release-notes-v0.14.1:

FiftyOne 0.14.1
---------------
*Released November 15, 2021*

App

- Optimized grid loading for collections that do not have metadata computed
- Fixed filtering by label for Colab notebooks
- Fixed a bug where the App would crash if an image or video MIME type could not
  be inferred from the filepath, e.g. without an extension
- Fixed first pixel coloring for segmentations
- Added graceful handling of nonfinites (`-inf`, `inf`, and `nan`)

Core

- Fixed :meth:`clone() <fiftyone.core.view.DatasetView>` for views with a
  parent dataset that has brain runs
- Fixed sampling frames when using
  :meth:`to_frames() <fiftyone.core.collections.SampleCollection.to_frames>`
- Fixed importing of :class:`FiftyOneDataset <fiftyone.types.FiftyOneDataset>`
  with run results
- Added a :class:`Regression <fiftyone.core.labels.Regression>` label type
- Added a :func:`random_split() <fiftyone.utils.random.random_split>` method
- Added support for negating
  :meth:`match_labels() <fiftyone.core.collections.SampleCollection.match_labels()>`
  queries
- Added a :class:`MaxResize <fiftyone.utils.torch.MaxResize>` transform
- Added `image_max_size` and `image_max_dim` parameters to
  :class:`TorchImageModelConfig <fiftyone.utils.torch.TorchImageModelConfig>`
- Added support for non-sequential updates in
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
- Added a
  :meth:`compute_max_ious() <fiftyone.utils.eval.detection.compute_max_ious>`
  utility
- Added support for labels-only exports when working with
  :class:`YOLOv4Dataset <fiftyone.types.YOLOv4Dataset>` and
  :class:`YOLOv5Dataset <fiftyone.types.YOLOv5Dataset>` formats
- Added :mod:`fiftyone.utils.beam` for parallel import, merge, and export
  operations with `Apache Beam <https://beam.apache.org>`_
- Added an  :func:`add_yolo_labels() <fiftyone.utils.yolo.add_yolo_labels>`
  utility that provides support for adding YOLO-formatted model predictions to
  an existing dataset
- Added support for importing/exporting multilabel classifications when using
  :ref:`FiftyOneImageClassificationDataset format <FiftyOneImageClassificationDataset-import>`
- Fixed the `force_reencode` flag for
  :func:`reencode_videos() <fiftyone.utils.video.reencode_videos>`
- Converted COCO and Open Images dataset downloads to use multithreading
  rather than multiprocessing
- Updated evaluation confusion matrices to always include rows and columns for
  missing/other

Annotation

- Added support for annotating multiple label fields in one CVAT task
- Added an `allow_index_edits` parameter to
  :meth:`annotate() <fiftyone.core.collections.SampleCollection.annotate>`
  for disallowing video track index changes
- Improved label ID tracking in CVAT by leveraging CVAT's server IDs in
  addition to `label_id` attributes
- Fixed a bug when annotating videos in CVAT with `None` label fields
- Fixed a bug when annotating new fields in CVAT
- Fixed a bug when annotating non-continuous tracks in CVAT
- Fixed a bug when annotating a track in CVAT that is present on the last frame
  of a video
- Fixed a bug when annotating with `allow_additions=False`

Docs

- Added a section on :ref:`adding model predictions <adding-model-predictions>`
  to existing datasets to the user guide
- Added explicit examples of labels-only
  :ref:`imports <importing-datasets>` and
  :ref:`exports <exporting-datasets>` for all relevant datasets to the docs
- Documented how class lists are computed when exporting in formats like YOLO
  and COCO that require explicit class lists
- Documented the supported label types for all exporters

.. _release-notes-v0.14.0:

FiftyOne 0.14.0
---------------
*Released October 15, 2021*

App

- Added support for visualizing :ref:`heatmaps <heatmaps>` using either
  transparency or a customizable colorscale
- Added a label opacity slider in both the sample grid and the expanded sample
  view
- Added support for visualizing :ref:`clips views <app-video-clips>`
- Added support for rendering and filtering |DateField| and |DateTimeField|
  data
- Improved error handling in the grid and when streaming frames
- Fixed a bug that caused incorrect label rendering for sparse frame labels
  in the video visualizer
- Added a `default_app_address` setting to the FiftyOne config for restricting
  sessions to a hostname. See :ref:`this page <restricting-app-address>` for
  more details

Core

- Added a :ref:`Heatmap label type <heatmaps>`
- Added support for adding
  :ref:`date and datetime fields <dates-and-datetimes>` to FiftyOne datasets
- Added the
  :meth:`to_clips() <fiftyone.core.collections.SampleCollection.to_clips>`
  method for creating clips views into video datasets
- Added clip views sections to the :ref:`App user guide page <app-video-clips>`
  and :ref:`dataset views user guide page <clip-views>`
- Added support for :ref:`exporting video clips <export-label-coercion>` in
  labeled video formats
- Added a `trajectories=True` flag to
  :meth:`filter_labels() <fiftyone.core.collections.SampleCollection.filter_labels>`
  that allows for matching entire object trajectories for which a given filter
  matches the object in at least one frame of the video
- Added set operations
  :meth:`is_subset() <fiftyone.core.expressions.ViewExpression.is_subset>`,
  :meth:`set_equals() <fiftyone.core.expressions.ViewExpression.set_equals>`,
  :meth:`unique() <fiftyone.core.expressions.ViewExpression.unique>`,
  :meth:`union() <fiftyone.core.expressions.ViewExpression.union>`,
  :meth:`intersection() <fiftyone.core.expressions.ViewExpression.intersection>`,
  :meth:`difference() <fiftyone.core.expressions.ViewExpression.difference>`, and
  :meth:`contains(all=True) <fiftyone.core.expressions.ViewExpression.contains>`
  to the view expression API
- Added date operations
  :meth:`to_date() <fiftyone.core.expressions.ViewExpression.to_date>`,
  :meth:`millisecond() <fiftyone.core.expressions.ViewExpression.millisecond>`,
  :meth:`second() <fiftyone.core.expressions.ViewExpression.second>`,
  :meth:`minute() <fiftyone.core.expressions.ViewExpression.minute>`,
  :meth:`hour() <fiftyone.core.expressions.ViewExpression.hour>`,
  :meth:`day_of_week() <fiftyone.core.expressions.ViewExpression.day_of_week>`,
  :meth:`day_of_month() <fiftyone.core.expressions.ViewExpression.day_of_month>`,
  :meth:`day_of_year() <fiftyone.core.expressions.ViewExpression.day_of_year>`,
  :meth:`month() <fiftyone.core.expressions.ViewExpression.month>`, and
  :meth:`year() <fiftyone.core.expressions.ViewExpression.year>`
  to the view expression API
- Missing ground truth/predictions are now included by default when viewing
  :ref:`confusion matrices <confusion-matrix-plots>` for detection tasks

Annotation

- Added support for specifying per-class attributes when
  :ref:`defining a label schema <annotation-label-schema>` for an annotation
  task
- Added support for specifying whether labels can be added, deleted or moved
  and whether certain label attributes are read-only when
  :ref:`configuring an annotation task <annotation-restricting-edits>`
- Added support for respecting keyframe information when adding or editing
  :ref:`video annotations <annotation-labeling-videos>`
- Fixed a 0-based versus 1-based frame numbering bug when
  :ref:`importing <CVATVideoDataset-import>` and
  :ref:`exporting <CVATVideoDataset-export>` labels in CVAT video format
- Added support for adding/editing bounding box shapes (not tracks) if desired
  when annotating video frames using the :ref:`CVAT backend <cvat-integration>`
- Fixed a bug that prevented importing of video annotations from the CVAT
  backend that involved the splitting or merging of object tracks
- Added a `project_name` parameter that allows for
  :ref:`creating annotation tasks <cvat-requesting-annotations>` within a new
  project when using the CVAT backend
- Added support for specifying a list of task assignees when creating video
  annotation tasks (which generate one task per video) using the CVAT backend
- Fixed a bug when adding/editing boolean attributes in an annotation task
  using the CVAT backend
- Added a new `occluded` attribute type option that links an attribute to the
  builtin occlusion icon when
  :ref:`annotating label attributes <cvat-label-attributes>` using the CVAT
  backend

.. _release-notes-v0.13.3:

FiftyOne 0.13.3
---------------
*Released September 22, 2021*

App

- Improved the efficiency of loading label graphs for fields with many distinct
  values
- Fixed some audio-related bugs when viewing video samples with audio channels
- Fixed a bug that prevented boolean App filters from working properly

Core

- Added support for importing/exporting segmentation masks with greater than
  256 classes when working with the
  :ref:`ImageSegmentationDirectory <ImageSegmentationDirectory-export>` format
- Added support for importing GeoTIFF images via a new
  :ref:`GeoTIFFDataset <GeoTIFFDataset-import>` format
- Added new
  :meth:`split_labels() <fiftyone.core.collections.SampleCollection.split_labels>`
  and :meth:`merge_labels() <fiftyone.core.collections.SampleCollection.merge_labels>`
  methods that provide convenient syntaxes for moving labels between new and
  existing label fields of a dataset
- Added :meth:`ensure_frames() <fiftyone.core.dataset.Dataset.ensure_frames>`
  and :meth:`clear_frames() <fiftyone.core.dataset.Dataset.clear_frames>`
  methods that can be used to conveniently initialize and clear the frames of
  video datasets, respectively
- Added support for using a MongoDB dataset whose version is
  :ref:`not explicitly supported <configuring-mongodb-connection>`
- Removed the `opencv-python-headless` maximum version requirement
- Fixed a race condition that could prevent callbacks on
  :ref:`interactive plots <interactive-plots>` from working properly on
  sufficiently large datasets

Annotation

- Added support for annotating semantic segmentations and instance
  segmentations using the :ref:`CVAT backend <cvat-requesting-annotations>`
- Added support for annotating polylines using the CVAT backend
- Added support for immutable attributes when annotating object tracks for
  video datasets using the CVAT backend
- Exposed the `use_cache`, `use_zip_chunks`, and `chunk_size` parameters when
  uploading annotations via the CVAT backend
- Fixed a bug that prevented multiple imports of the same annotation run from
  working as expected when a label is deleted but then later re-added
- Fixed a bug that prevented annotations for new label fields of video datasets
  from being imported properly
- Fixed a bug that would cause unsuppoted shapes such as polygons with less
  than 3 vertices to be deleted when editing existing labels with the CVAT
  backend

.. _release-notes-v0.13.2:

FiftyOne 0.13.2
---------------
*Released September 3, 2021*

App

- Improved aggregation queries resulting in ~10x faster statistics load times
  and time-to-interaction in the Fields Sidebar!
- Optimized in-App tagging actions
- Fixed count inconsistencies for large sets of
  :class:`StringField <fiftyone.core.fields.StringField>` results in the
  Fields Sidebar

Core

- Added support for providing compound sort criteria when using the
  :meth:`sort_by() <fiftyone.core.collections.SampleCollection.sort_by>` stage
- Added support for configuring the wait time when using
  :meth:`Session.wait() <fiftyone.core.session.Session.wait>` to block
  execution until the App is closed, including support for serving forever
- Fixed errors experienced by Windows users when running FiftyOne APIs that
  involved multiprocessing
- Resolved errors that could occur when importing CVAT XML files with
  empty-valued attributes in their schema and/or individual labels
- Added support for importing CVAT-style attributes when loading labels in
  COCO and VOC formats

.. _release-notes-v0.13.1:

FiftyOne 0.13.1
---------------
*Released August 25, 2021*

App

- Fixed `id` rendering in the grid when the `id` checkbox is active

Annotation

- Fixed a bug that could cause mismatches between media and their pre-existing
  labels when uploading data to CVAT for annotation whose source media lives in
  multiple directories

.. _release-notes-v0.13.0:

FiftyOne 0.13.0
---------------
*Released August 24, 2021*

App

- Added support for visualizing and filtering list fields
- Added support for visualizing segmentation masks of any integer type (uint8,
  uint16, etc.)
- Improved handling of falsey field values in the fields sidebar and image
  vizualizer
- Improved the JSON display format available from the expanded sample modal
- Resolved an issue that caused some users to see duplicate App screenshots
  when calling :meth:`Session.freeze() <fiftyone.core.session.Session.freeze>`
  in Jupyter notebooks
- Fixed a bug that prevented users from being able to click left/right arrows
  to navigate between samples in the expanded sample modal when working in
  Jupyter notebooks
- Fixed a bug where pressing the `ESC` key had no effect in the expanded sample
  modal when working with datasets with no label fields
- Fixed a bug that prevented the desktop App from launching when using source
  builds

Brain

- Added new
  :meth:`find_unique() <fiftyone.brain.similarity.DuplicatesMixin.find_unique>`,
  :meth:`unique_view() <fiftyone.brain.similarity.DuplicatesMixin.unique_view>`, and
  :meth:`visualize_unique() <fiftyone.brain.similarity.DuplicatesMixin.visualize_unique>`
  methods to the |SimilarityIndex| object returned by
  :meth:`compute_similarity() <fiftyone.brain.compute_similarity>` that enable
  you to identify a maximally unique set of images or objects in a dataset
- Added new
  :meth:`find_duplicates() <fiftyone.brain.similarity.DuplicatesMixin.find_duplicates>`,
  :meth:`duplicates_view() <fiftyone.brain.similarity.DuplicatesMixin.duplicates_view>`, and
  :meth:`visualize_duplicates() <fiftyone.brain.similarity.DuplicatesMixin.visualize_duplicates>`
  methods to the |SimilarityIndex| object returned by
  :meth:`compute_similarity() <fiftyone.brain.compute_similarity>` that enable
  you to identify near-duplicate images or objects in a dataset
- Added a new
  :meth:`compute_exact_duplicates() <fiftyone.brain.compute_exact_duplicates>`
  method that can identify exactly duplicate media in a dataset

Core

- Added support for pip-installing FiftyOne on Apple Silicon Macs. Note that
  MongoDB must be :ref:`self-installed <configuring-mongodb-connection>` in
  this case
- Added support for using a
  :ref:`self-installed MongoDB database <configuring-mongodb-connection>`
- Added a :meth:`group_by() <fiftyone.core.collections.SampleCollection.group_by>`
  view stage that allows for reorganizing the samples in a collection so that
  they are grouped by a specified field or expression
- Added a
  :meth:`selection_mode <fiftyone.core.plots.base.InteractivePlot.selection_mode>`
  property that enables users to change the behavior of App updates when
  selections are made in an interactive plot linked to labels. See
  :ref:`this page <plot-selection-modes>` for details
- Added support for :ref:`YOLOv5 YAML files <YOLOv5Dataset-import>` with
  multiple directories per dataset split
- Added support for importing/exporting confidences via the `score` field when
  working with :ref:`BDD format <BDDDataset-import>`
- Fixed some Windows-style path bugs

Annotation

- Added a powerful :ref:`annotation API <fiftyone-annotation>` that makes it
  easy to add or edit labels on your FiftyOne datasets or specific views into
  them
- Added a native :ref:`CVAT integration <cvat-integration>` that enables you
  to use the annotation API with
  `CVAT <https://github.com/opencv/cvat>`_

Docs

- Added a :doc:`CVAT annotation tutorial </tutorials/cvat_annotation>`
- Added a :ref:`new example <brain-near-duplicates>` to the brain user guide
  that demonstrates unique and near-duplicate image workflows
- Added an object embeddings example to the
  :ref:`embeddings visualization section <brain-embeddings-visualization>` of
  the brain user guide
- Added a :ref:`new section <plot-selection-modes>` to the plots user guide
  page explaining how to control the selection mode of interactive plots linked
  to labels

.. _release-notes-v0.12.0:

FiftyOne 0.12.0
---------------
*Released August 10, 2021*

App

- Resolved performance issues with scrolling via grid virtualization. Toggling
  fields or selecting samples is no longer impacted by the amount of samples
  that have been loaded
- Added the `Show label` option in the expanded sample view to toggle the label
  text above detections boxes
- Added support for zooming and panning in the expanded sample view
- Added support for cropping and zooming to content in the expanded sample view
- Added support for visualizing multiple segmentation frame fields
  simultaneously
- Added label streaming to the video visualizer
- Added volume and playback rate settings to the video visualizer
- Added the `Crop to content` option in patches or evaluation patches views
  which crops samples to only show the labels that make up the patch. Defaults
  to `True`
- Added count and filtered count values to categorical filters
  (:class:`BooleanField <fiftyone.core.fields.BooleanField>` and
  :class:`StringField <fiftyone.core.fields.StringField>` fields)

Core

- Added support for importing :ref:`DICOM datasets <DICOMDataset-import>`
- Added better default behavior for the `label_field` parameter when importing
  datasets using methods like
  :meth:`from_dir() <fiftyone.core.dataset.Dataset.from_dir>` and exporting
  datasets using
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>`
- When adding samples to datasets, `None`-valued sample fields are now
  gracefully ignored when expanding dataset schemas

Docs

- Added :ref:`Using the image visualizer <app-image-visualizer>` and
  :ref:`Using the video visualizer <app-video-visualizer>` sections to the
  App user guide
- Added sections covering :ref:`merging datasets <merging-datasets>` and
  :ref:`batch updates <batch-updates>` to the dataset user guide page

Zoo

- Patched an Open Images issue where `classes` or `attrs` requirements were
  being ignored when loading a dataset with no `max_samples` requirement

.. _release-notes-v0.11.2.1:

FiftyOne 0.11.2.1
-----------------
*Released July 31, 2021*

Zoo

- Patched an Open Images issue where label files were not being downloaded
  when running a :meth:`load_zoo_dataset() <fiftyone.zoo.load_zoo_dataset>`
  call that does not include `classes` or `attrs` options in an environment
  where Open Images has never been downloaded
- Patched loading of Cityscapes datasets
- Patched loading of COCO datasets

.. _release-notes-v0.11.2:

FiftyOne 0.11.2
---------------
*Released July 27, 2021*

App

- Added support for calling
  :meth:`Session.open_tab() <fiftyone.core.session.Session.open_tab>` from
  :ref:`remote Jupyter notebooks <remote-notebooks>`
- Fixed a bug that could cause
  :meth:`Session.wait() <fiftyone.core.session.Session.wait>` to exit when the
  App's tab is refreshed in the browser

Core

- Added a ``plotly<5`` requirement, which prevents an issue that may cause
  callbacks for selection events in
  :ref:`interactive plots <interactive-plots>` to not trigger as expected when
  using Plotly V5
- Added support for evaluating polygons and instance segmentations to
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`.
  See :ref:`this page <evaluation-detection-types>` for usage details
- Added support for creating :ref:`patch views <frame-patches-views>` and
  :ref:`evaluation patch views <evaluating-videos>` into the frames of video
  datasets
- Greatly improved the efficiency of creating
  :ref:`evaluation patch views <evaluation-patches>`
- Added support for recursively listing data directories when loading datasets
  :ref:`from disk <importing-datasets>`
- Added support for controlling whether/which object attributes are
  imported/exported in formats like :ref:`COCO <COCODetectionDataset-import>`
  that support arbitrary object attributes
- Updated all dataset import/export routines to support/prefer custom object
  attributes stored directly on |Label| instances as dynamic fields rather
  than in the `attributes` dict
- The :ref:`ImageSegmentationDirectory <ImageSegmentationDirectory-export>`
  format now supports exporting segmentations defined by |Detections| with
  instance masks and |Polylines|
- Added an
  :meth:`objects_to_segmentations() <fiftyone.utils.labels.objects_to_segmentations>`
  utility for converting |Detections| with instance fields and |Polylines| to
  |Segmentation| format
- Added graceful handling of edges cases like empty views and missing labels to
  all :ref:`evaluation routines <evaluating-models>`
- Added improved support for
  :meth:`creating <fiftyone.core.collections.SampleCollection.create_index>`,
  :meth:`viewing <fiftyone.core.collections.SampleCollection.get_index_information>`,
  and :meth:`dropping <fiftyone.core.collections.SampleCollection.drop_index>`
  dropping sample- and frame-level indexes on datasets
- Added additional indexes on patch and frames views to enable efficient
  ID-based queries
- Added support for gracefully loading and deleting evaluations and brain
  methods executed in future versions of FiftyOne (e.g., after
  :ref:`downgrading <downgrading-fiftyone>` your FiftyOne package version)
- Added an optional ``progress`` flag to
  :meth:`iter_samples() <fiftyone.core.collections.SampleCollection.iter_samples>`
  that renders a progress bar tracking the progress of the iteration
- Added support for installing FiftyOne on RHEL7 (Red Hat Enterprise Linux)
- A helpful error message is now raised when a user tries to load a dataset
  from a future version of FiftyOne without following the
  :ref:`downgrade instructions <downgrading-fiftyone>`
- Fixed a bug that prevented FiftyOne from being imported on read-only
  filesystems
- Fixed a bug that prevented the proper loading of the
  :ref:`Open Images V6 <dataset-zoo-open-images-v6>` dataset after partial
  downloads involving only a subset of the available label types

Zoo

- Added support for importing license data when loading the
  :ref:`COCO-2014 <dataset-zoo-coco-2014>` and
  :ref:`COCO-2017 <dataset-zoo-coco-2017>` datasets from the zoo
- The inapplicable ``classes`` flag will now be ignored when loading the
  unlabeled test split of :ref:`COCO-2014 <dataset-zoo-coco-2014>` and
  :ref:`COCO-2017 <dataset-zoo-coco-2017>`
- Improved the partial download behavior of the
  :ref:`Open Images V6 <dataset-zoo-open-images-v6>` dataset when the optional
  ``classes`` and ``attrs`` parameters are provided
- Fixed a bug that prevented Windows users from downloading the
  :ref:`Open Images V6 <dataset-zoo-open-images-v6>` dataset

.. _release-notes-v0.11.1:

FiftyOne 0.11.1
---------------
*Released June 29, 2021*

App

- Updated the expired `Slack community link <https://slack.voxel51.com>`_ in
  the App menu bar

.. _release-notes-v0.11.0:

FiftyOne 0.11.0
---------------
*Released June 29, 2021*

News

- With support from the `COCO team <https://cocodataset.org/#download>`_,
  FiftyOne is now a recommended tool for downloading, visualizing, and
  evaluating on the COCO dataset! Check out :ref:`this guide <coco>` for more
  details

App

- Fixed a bug that prevented ``sample_id`` fields from appearing in the App
  when working with frames and patches views

Core

- Added various new parameters to methods like
  :meth:`Dataset.from_dir() <fiftyone.core.dataset.Dataset.from_dir>` and
  :meth:`SampleCollection.export() <fiftyone.core.collections.SampleCollection.export>`,
  including ``data_path``, ``labels_path``, and ``export_media`` that allow for
  customizing the import and export of datasets. For example, you can now
  perform labels-only imports and exports
- Added new
  :meth:`Dataset.merge_dir() <fiftyone.core.dataset.Dataset.merge_dir>` and
  :meth:`Dataset.merge_importer() <fiftyone.core.dataset.Dataset.merge_importer>`
  methods for merging datasets from disk into existing FiftyOne datasets
- Added support for :ref:`importing <YOLOv5Dataset-import>` and
  :ref:`exporting <YOLOv5Dataset-export>` datasets in
  `YOLOv5 format <https://github.com/ultralytics/yolov5>`_
- Updated the :class:`GeoJSONDataset <fiftyone.types.GeoJSONDataset>` dataset
  type to support both image and video datasets
- Added support for :class:`importing <fiftyone.utils.coco.COCODetectionDatasetImporter>`
  and :class:`exporting <fiftyone.utils.coco.COCODetectionDatasetExporter>` extra
  attributes in COCO format via a new ``extra_attrs`` parameter

Zoo

- Added support for partial downloads and loading segmentations to the
  :ref:`COCO-2014 <dataset-zoo-coco-2014>` and
  :ref:`COCO-2017 <dataset-zoo-coco-2017>` datasets
- When performing partial downloads on the
  :ref:`Open Images v6 Dataset <dataset-zoo-open-images-v6>` involving a subset
  of the available classes, all labels for matching samples will now be loaded
  by default

Docs

- Added a :ref:`new page <coco>` demonstrating how to use FiftyOne to download,
  visualize, and evaluate on the COCO dataset
- Added a :ref:`new page <open-images>` demonstrating how to use FiftyOne to
  download, visualize, and evaluate on the Open Images dataset

.. _release-notes-v0.10.0:

FiftyOne 0.10.0
---------------
*Released June 21, 2021*

News

- We've collaborated with the
  `PyTorch Lightning <https://github.com/PyTorchLightning/pytorch-lightning>`_
  team to make it easy to train
  `Lightning Flash <https://github.com/PyTorchLightning/lightning-flash>`_
  tasks on your FiftyOne datasets. Check out
  :ref:`this guide <lightning-flash>` for more details

Core

- Updated the
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>` and
  :meth:`compute_embeddings() <fiftyone.core.collections.SampleCollection.compute_embeddings>`
  methods to natively support applying
  `Lightning Flash <https://github.com/PyTorchLightning/lightning-flash>`_
  models to FiftyOne datasets!

Docs

- Added a :ref:`new page <lightning-flash>` demonstrating how to use the
  Lightning Flash integration

.. _release-notes-v0.9.4:

FiftyOne 0.9.4
--------------
*Released June 15, 2021*

App

- Added support for matching samples by ID in the Filters Sidebar
- Fixed a bug that caused the App to crash when selecting samples with the
  ``Color by value`` setting active
- Fixed a bug that caused the App to crash on some Windows machines by ensuring
  the correct MIME type is set for JavaScript files

Core

- Improved the performance of importing data into FiftyOne by 2x or more!
- Added a
  :meth:`to_frames() <fiftyone.core.collections.SampleCollection.to_frames>` view
  stage that enables on-the-fly conversion of video datasets into frames views
- Added :meth:`last() <fiftyone.core.frame.Frames.last>`,
  :meth:`head() <fiftyone.core.frame.Frames.head>`, and
  :meth:`tail() <fiftyone.core.frame.Frames.tail>` methods to the
  :class:`Frames <fiftyone.core.frame.Frames>` class
- Added new
  :meth:`exclude_fields() <fiftyone.core.collections.SampleCollection.exclude_fields>`,
  :meth:`select_frames() <fiftyone.core.collections.SampleCollection.select_frames>`, and
  :meth:`match_frames() <fiftyone.core.collections.SampleCollection.match_frames>`
  view stages that enable selecting specific frames of video collections via
  IDs or filter expressions, respectively
- Added a new
  :meth:`match_labels() <fiftyone.core.collections.SampleCollection.match_labels>`
  view stage that enables matching samples that have specific labels without
  actually filtering the non-matching labels
- Added support for exporting image patches using
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>` by
  specifying an image classification dataset type and including a spatial
  ``label_field`` that defines the image patches to extract
- Added support for automatically coercing single label fields like |Detection|
  into the corresponding multiple label field type |Detections| when using
  :meth:`export() <fiftyone.core.collections.SampleCollection.export>` to
  export in dataset formats that expect list-type fields
- Added support for executing an aggregation on multiple fields via the
  abbreviated syntax
  ``ids, filepaths = dataset.values(["id", "filepath"])``
- Exposed the ``id`` field of all samples and frames in dataset schemas
- Added support for merging the elements of list fields via
  :meth:`Dataset.merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>` and
  :meth:`Document.merge() <fiftyone.core.document.Document.merge>`
- Added a number of useful options to
  :meth:`Dataset.merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>`,
  including ``fields``, ``omit_fields``, and ``merge_lists``
- Improved the efficiency of
  :meth:`Dataset.merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>`
  when the ``overwrite=False`` option is provided
- Added an optional ``bool`` flag to the
  :meth:`match_tags() <fiftyone.core.collections.SampleCollection.match_tags>`
  view stage that allows for optionally matching samples without the specified
  tags
- Added support for computing filehashes via the ``hashlib`` module to
  :meth:`compute_filehash() <fiftyone.core.utils.compute_filehash>`
- Updated the :meth:`import_from_labelbox() <fiftyone.utils.labelbox.import_from_labelbox>`
  method to use the correct label ID ("DataRow ID", not "ID")
- Added an optional ``edges`` argument to
  :meth:`scatterplot() <fiftyone.core.plots.plotly.scatterplot>` and
  :meth:`location_scatterplot() <fiftyone.core.plots.plotly.scatterplot>` that
  enables drawing undirected edges between scatterpoints
- Fixed a bug in
  :meth:`limit_labels() <fiftyone.core.collections.SampleCollection.limit_labels>`
  that would cause views to contain empty label lists if the source dataset
  contains None-valued fields
- Fixed a bug that prevented
  :meth:`ViewExpression.contains() <fiftyone.core.expressions.ViewExpression.contains>`
  from accepting |ViewExpression| instances as arguments

Zoo

- Fixed a string encoding issue that prevented some Windows users from loading
  the :ref:`Open Images V6 <dataset-zoo-open-images-v6>` dataset
- Updated the :ref:`vgg16-imagenet-tf1 <model-zoo-vgg16-imagenet-tf1>` model
  (formerly named `vgg16-imagenet-tf`) to reflect the fact that it only
  supports TensorFlow 1.X

Docs

- Added example usages of
  :meth:`to_frames() <fiftyone.core.collections.SampleCollection.to_frames>`
  to the :ref:`user guide <frame-views>`

.. _release-notes-v0.9.3:

FiftyOne 0.9.3
--------------
*Released May 18, 2021*

App

- Fixed an issue that prevented some datasets and views that contain vector or
  array data (e.g., logits) from properly loading in the App
- Fixed a bug that prevented loading video datasets in the App in Google Colab
  environments

.. _release-notes-v0.9.2:

FiftyOne 0.9.2
--------------
*Released May 16, 2021*

Zoo

- Fixed a multiprocessing bug that prevented Mac users running Python 3.8 or
  later from loading the :ref:`Open Images V6 <dataset-zoo-open-images-v6>`
  dataset

.. _release-notes-v0.9.1:

FiftyOne 0.9.1
--------------
*Released May 12, 2021*

App

- Fixed a bug that caused the App to crash when choosing to ``Color by value``

.. _release-notes-v0.9.0:

FiftyOne 0.9.0
--------------
*Released May 12, 2021*

News

- We've collaborated with the
  `Open Images Team at Google <https://storage.googleapis.com/openimages/web/download.html>`_
  to make FiftyOne a recommended tool for downloading, visualizing, and
  evaluating on the Open Images Dataset! Check out
  :ref:`this guide <open-images>` for more details

App

- Added a `Patches` action for easy switching to object/evaluation patches
  views. See :ref:`this page <app-object-patches>` for usage details
- Added a `Sort by similarity` action that enables sorting by similarity to the
  selected samples/patches. See :ref:`this page <app-similarity>` for usage
  details
- Added a zoom slider in the top right of the sample grid that adjusts the tile
  size of the sample grid
- Added the ability to clear filters for entire field groups, e.g. `Labels` and
  `Scalars`, in the Filters Sidebar
- Added `filepath` to the `Scalars` group in the Filters Sidebar
- Added a `Label tags` graphs tab
- Refreshed numeric, string, and boolean filter styles with improved
  functionality and interaction
- Added support for :meth:`Session.wait() <fiftyone.core.session.Session.wait>`
  in browser contexts

Brain

- Added a :meth:`compute_similarity() <fiftyone.brain.compute_similarity>`
  method for indexing samples and object patches by similarity. See
  :ref:`this page <brain-similarity>` for usage details

Core

- Added support for Open Images-style detection evaluation when using
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`.
  See :ref:`this page <evaluating-detections-open-images>` for usage details
- Added the
  :meth:`to_patches() <fiftyone.core.collections.SampleCollection.to_patches>`
  and
  :meth:`to_evaluation_patches() <fiftyone.core.collections.SampleCollection.to_evaluation_patches>`
  view stages for transforming collections into flattened views with respect to
  labels and evaluations, respectively.
  See :ref:`this page <object-patches-views>` for usage details
- Added support for applying image models to the frames of video datasets
  when using
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`,
  :meth:`compute_embeddings() <fiftyone.core.collections.SampleCollection.compute_embeddings>`, and
  :meth:`compute_patch_embeddings() <fiftyone.core.collections.SampleCollection.compute_patch_embeddings>`
- Added full support for embedded documents (e.g. labels) in
  :meth:`values() <fiftyone.core.collections.SampleCollection.values>` and
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
- Added support for passing expressions directly to
  :ref:`aggregations <using-aggregations>`
- Added an optional `omit_empty` flag to
  :meth:`select_labels() <fiftyone.core.collections.SampleCollection.select_labels>`
  and
  :meth:`exclude_labels() <fiftyone.core.collections.SampleCollection.exclude_labels>`
  that controls whether samples with no labels are omitted when filtering
- Added a
  :meth:`Dataset.delete_labels() <fiftyone.core.dataset.Dataset.delete_labels>`
  method for efficiently deleting labels via a variety of natural syntaxes
- Deprecated
  :meth:`Dataset.remove_sample() <fiftyone.core.dataset.Dataset.remove_sample>`
  and
  :meth:`Dataset.remove_samples() <fiftyone.core.dataset.Dataset.remove_samples>`
  in favor of a single
  :meth:`Dataset.delete_samples() <fiftyone.core.dataset.Dataset.delete_samples>`
  method
- Brain results and evaluation results that are loaded via
  :meth:`load_evaluation_results() <fiftyone.core.collections.SampleCollection.load_evaluation_results>`
  :meth:`load_brain_results() <fiftyone.core.collections.SampleCollection.load_brain_results>`
  are now cached on the |Dataset| object in-memory so that subsequent
  retrievals of the results in the same session will be instant

Zoo

- Added :ref:`Open Images V6 <dataset-zoo-open-images-v6>` to the dataset zoo!

Docs

- Added a new :doc:`Open Images tutorial </tutorials/open_images>`
- Added :ref:`object patches <app-object-patches>` and
  :ref:`evaluation patches <app-evaluation-patches>` sections to the
  :ref:`App guide <fiftyone-app>`
- Added a :ref:`similarity <brain-similarity>` section to the
  :ref:`Brain guide <fiftyone-brain>`
- Added :ref:`Open Images evaluation <evaluating-detections-open-images>` and
  :ref:`evaluation patches <evaluation-patches>` sections to the
  :ref:`evaluation guide <evaluating-models>`
- Added :ref:`object patches <object-patches-views>` and
  :ref:`evaluation patches <eval-patches-views>` sections to the
  :ref:`views guide <using-views>`
- Added example uses of
  :meth:`to_patches() <fiftyone.core.collections.SampleCollection.to_patches>`
  and
  :meth:`to_evaluation_patches() <fiftyone.core.collections.SampleCollection.to_evaluation_patches>`
  to the :doc:`object detection tutorial </tutorials/evaluate_detections>`
- Added example use of
  :meth:`to_patches() <fiftyone.core.collections.SampleCollection.to_patches>`
  to the :doc:`detection mistakes tutorial </tutorials/detection_mistakes>`
- Added example use of
  :meth:`to_patches() <fiftyone.core.collections.SampleCollection.to_patches>`
  to the :doc:`adding detections recipe </recipes/adding_detections>`

.. _release-notes-v0.8.0:

FiftyOne 0.8.0
--------------
*Released April 5, 2021*

App

- Added the ability to tag samples and labels directly from the App in both
  the sample grid (macro) and expanded sample view (micro) with respect to and
  filters or currently selected samples/labels
- Added a `LABEL TAGS` section to the Filters Sidebar to coincide with the
  introduction of label tags
- Added label tooltips that display on hover in the expanded sample view
- Expanded actions to list of button groups in the sample grid and expanded
  sample view
- Added support for rendering semantic labels in the new tooltip in the expanded
  sample view for :class:`Segmentation <fiftyone.core.labels.Segmentation>`
  mask values (pixel values) using the new
  :attr:`Dataset.mask_targets <fiftyone.core.dataset.Dataset.mask_targets>`
  and
  :attr:`Dataset.default_mask_targets <fiftyone.core.dataset.Dataset.default_mask_targets>`
  fields
- Fixed hiding, clearing, and only showing selected samples in the samples grid

Brain

- Added a :meth:`compute_visualization() <fiftyone.brain.compute_visualization>` method that uses embeddings and dimensionality reduction methods to generate interactive visualizations of the samples and/or labels in a dataset. Check out :ref:`this page <brain-embeddings-visualization>` for details. Features include:
    - Provide your own embeddings, or choose a model from the
      :ref:`Model Zoo <model-zoo>`, or use the provided default model
    - Supported dimensionality reduction methods include
      `UMAP <https://github.com/lmcinnes/umap>`_,
      `t-SNE <https://lvdmaaten.github.io/tsne>`_, and
      `PCA <https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.PCA.html>`_
    - Use this capability in a Jupyter notebook and you can interact with the
      plots to select samples/labels of interest in a connected |Session|
- Added support for saving brain method results on datasets. Previous brain
  results can now be loaded at any time via
  :meth:`Dataset.load_brain_results() <fiftyone.core.dataset.Dataset.load_brain_results>`
- Added support for providing a custom |Model| or model from the
  :ref:`Model Zoo <model-zoo>` to
  :meth:`compute_uniqueness() <fiftyone.brain.compute_uniqueness>`

Core

- Added a :mod:`fiftyone.core.plots` module that provides a powerful API for visualizing datasets, including interactive plots when used in Jupyter notebooks. See :ref:`this page <interactive-plots>` for more information. Highlights include:
    - :meth:`plot_confusion_matrix() <fiftyone.core.plots.base.plot_confusion_matrix>`:
      an interactive confusion matrix that can be attached to a |Session|
      object to visually explore model predictions
    - :meth:`scatterplot() <fiftyone.core.plots.base.scatterplot>`: an
      interactive scatterplot of 2D or 3D points that can be attached to a
      |Session| to explore the samples/labels in a dataset based on their
      locations in a low-dimensional embedding space
    - :meth:`location_scatterplot() <fiftyone.core.plots.base.location_scatterplot>`:
      an interactive scatterplot of a dataset via its |GeoLocation| coordinates
    - Added |GeoLocation| and |GeoLocations| label types that can be used to store
      arbitrary GeoJSON location data on samples
    - Added the :class:`GeoJSONDataset <fiftyone.types.GeoJSONDataset>` dataset
      type for importing and exporting datasets in GeoJSON format
    - Added :meth:`SampleCollection.geo_near() <fiftyone.core.collections.SampleCollection.geo_near>`
      and
      :meth:`SampleCollection.geo_within() <fiftyone.core.collections.SampleCollection.geo_within>`
      view stages for querying datasets with location data
- Upgraded the implementation of the
  :ref:`FiftyOneDataset <FiftyOneDataset-export>` format, which is now 10-100x
  faster at importing/exporting datasets
- Added support for generating zip/tar/etc archives to
  :meth:`SampleCollection.export() <fiftyone.core.collections.SampleCollection.export>`
  by passing an archive path rather than a directory path
- Added :meth:`Dataset.from_archive() <fiftyone.core.dataset.Dataset.from_archive>`
  and :meth:`Dataset.add_archive() <fiftyone.core.dataset.Dataset.add_archive>`
  factory methods for importing datasets stored in archives
- Added support for saving evaluation results on a dataset. Results can now
  be loaded at any time via
  :meth:`Dataset.load_evaluation_results() <fiftyone.core.dataset.Dataset.load_evaluation_results>`
- Added a ``tags`` attribute to all |Label| types that can store a list of
  string tags for the labels (analogous to the ``tags`` attribute of |Sample|)
- Added a number of methods for working with sample and label tags:
   - :meth:`SampleCollection.tag_samples() <fiftyone.core.collections.SampleCollection.tag_samples>`
   - :meth:`SampleCollection.untag_samples() <fiftyone.core.collections.SampleCollection.untag_samples>`
   - :meth:`SampleCollection.count_sample_tags() <fiftyone.core.collections.SampleCollection.count_sample_tags>`
   - :meth:`SampleCollection.tag_labels() <fiftyone.core.collections.SampleCollection.tag_labels>`
   - :meth:`SampleCollection.untag_labels() <fiftyone.core.collections.SampleCollection.untag_labels>`
   - :meth:`SampleCollection.count_label_tags() <fiftyone.core.collections.SampleCollection.count_label_tags>`
- **BREAKING CHANGE**: Renamed all applicable API components that previously referenced "objects" to use the more widely applicable term "labels". Affected attributes, classes, and methods are:
   - :attr:`Session.selected_labels <fiftyone.core.session.Session.selected_labels>` (previously `selected_objects`)
   - :meth:`SampleCollection.select_labels() <fiftyone.core.collections.SampleCollection.select_labels>` (previously `select_labels()`)
   - :meth:`SampleCollection.select_labels() <fiftyone.core.collections.SampleCollection.exclude_labels>` (previously `exclude_labels()`)
   - :class:`SelectLabels <fiftyone.core.stages.SelectLabels>` (previously `SelectObjects`)
   - :class:`ExcludeLabels <fiftyone.core.stages.ExcludeLabels>` (previously `ExcludeObjects`)
- Added new keyword arguments ``ids``, ``tags``, and ``fields`` to
  :meth:`SampleCollection.select_labels() <fiftyone.core.collections.SampleCollection.select_labels()>`
  and
  :meth:`SampleCollection.select_labels() <fiftyone.core.collections.SampleCollection.exclude_labels()>`
  and their corresponding view stages that enable easier-to-use selection of
  labels by their IDs or tags
- Added
  :meth:`Session.select_labels() <fiftyone.core.session.Session.select_labels()>`
  for programmatically selecting labels as well a setters for
  :attr:`Session.selected <fiftyone.core.session.Session.selected>` and
  :attr:`Session.selected_labels <fiftyone.core.session.Session.selected_labels>`
- Added :attr:`Dataset.classes <fiftyone.core.dataset.Dataset.classes>`
  and
  :attr:`Dataset.default_classes <fiftyone.core.dataset.Dataset.default_classes>`
  fields that enable storing class label lists at the dataset-level that can be
  automatically used by methods like
  :meth:`Dataset.evaluate_classifications() <fiftyone.core.dataset.Dataset.evaluate_detections>`
  when knowledge of the full schema of a model is required
- Added :attr:`Dataset.mask_targets <fiftyone.core.dataset.Dataset.mask_targets>`
  and
  :attr:`Dataset.default_mask_targets <fiftyone.core.dataset.Dataset.default_mask_targets>`
  fields for providing semantic labels for
  :class:`Segmentation <fiftyone.core.labels.Segmentation>` mask values to be
  used in the App's expanded sample view
- Improved the runtime of
  :meth:`Dataset.merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>` by
  ~100x for image datasets and ~10x for video datasets
- Added an :meth:`Dataset.add_collection() <fiftyone.core.dataset.Dataset.add_collection>`
  method for adding the contents of a |SampleCollection| to another |Dataset|
- Added the trigonometric view expressions
  :meth:`cos <fiftyone.core.expressions.ViewExpression.cos>`,
  :meth:`sin <fiftyone.core.expressions.ViewExpression.sin>`,
  :meth:`tan <fiftyone.core.expressions.ViewExpression.tan>`,
  :meth:`cosh <fiftyone.core.expressions.ViewExpression.cosh>`
  :meth:`sinh <fiftyone.core.expressions.ViewExpression.sinh>`,
  :meth:`tanh <fiftyone.core.expressions.ViewExpression.tanh>`,
  :meth:`arccos <fiftyone.core.expressions.ViewExpression.arccos>`,
  :meth:`arcsin <fiftyone.core.expressions.ViewExpression.arcsin>`,
  :meth:`arcan <fiftyone.core.expressions.ViewExpression.arctan>`
  :meth:`arccosh <fiftyone.core.expressions.ViewExpression.arccosh>`,
  :meth:`arcsinh <fiftyone.core.expressions.ViewExpression.arcsinh>`, and
  :meth:`arctanh <fiftyone.core.expressions.ViewExpression.arctanh>`
- Added a :class:`randn <fiftyone.core.expressions.ViewExpression.randn>`
  expression that can generate Gaussian random numbers
- Fixed a bug that prevented
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`
  from being able to process video datasets
- Added support for applying intensive view stages such as sorting to datasets
  whose database representation exceeds 100MB
- Fixed schema errors in |DatasetView| instances that contain selected or
  excluded fields
- Fixed copying of |DatasetView| instances where
  :class:`ViewField <fiftyone.core.expressions.ViewField>` is used

Zoo

- Added the :ref:`quickstart-geo <dataset-zoo-quickstart-geo>` dataset to
  enable quick exploration of location-based datasets

CLI

- Removed the `--desktop` flag from the
  :ref:`fiftyone app connect <cli-fiftyone-app-connect>` command

Docs

- Added :doc:`a tutorial </tutorials/image_embeddings>` demonstrating how to
  use :meth:`compute_visualization() <fiftyone.brain.compute_visualization>`
  on image datasets
- Added an :ref:`interactive plots <interactive-plots>` page to the user guide
- Added a :ref:`Tags and tagging <app-tagging>` section to the App user guide
- Added a :ref:`visualizing embedding <brain-embeddings-visualization>` section
  to the Brain user guide

.. _release-notes-v0.7.4:

FiftyOne 0.7.4
--------------
*Released March 2, 2021*

App

- Fixed a bug that prevented |Session| updates from triggering App updates
- Fixed hiding labels in the expanded sample view

Brain

- Added support for tracking and cleaning up brain runs similar to how
  evaluations are tracked. See
  :meth:`get_brain_info() <fiftyone.core.collections.SampleCollection.get_brain_info>`,
  :meth:`list_brain_runs() <fiftyone.core.collections.SampleCollection.list_brain_runs>`,
  :meth:`load_brain_view() <fiftyone.core.collections.SampleCollection.load_brain_view>`,
  and
  :meth:`delete_brain_run() <fiftyone.core.collections.SampleCollection.delete_brain_run>`
  for details
- Updated :meth:`compute_mistakenness() <fiftyone.brain.compute_mistakenness>`
  to use FiftyOne's evaluation framework

Core

- Decoupled loading video |Sample| and |SampleView| and their frames so the
  samples are loaded efficiently and frames are only loaded when requested
- Add a 90 character limit to progress bars in notebook contexts to prevent
  overflow issues
- Added low-level utility methods
  :meth:`list_datasets() <fiftyone.core.odm.database.list_datasets>` and
  :meth:`delete_dataset() <fiftyone.core.odm.database.delete_dataset>` for
  managing a corrupted database
- Added automatic field generation for `labelbox_id_field` when using
  :meth:`import_from_labelbox() <fiftyone.utils.labelbox.import_from_labelbox>`

CLI

- Added a :ref:`dataset stats <cli-fiftyone-datasets-stats>` command

.. _release-notes-v0.7.3:

FiftyOne 0.7.3
--------------
*Released February 18, 2021*

App

- Added filtering widgets to the Filters Sidebar for
  :class:`StringFields <fiftyone.core.fields.StringField>` and
  :class:`BooleanFields <fiftyone.core.fields.BooleanField>`
- Added histogram plots for
  :class:`StringFields <fiftyone.core.fields.StringField>` and
  :class:`BooleanFields <fiftyone.core.fields.BooleanField>` in the `Scalars`
  tab
- Moved `None` selection for
  :class:`StringFields <fiftyone.core.fields.StringField>` to the input format
  in the Filters Sidebar
- Changed `None` options to only be present when `None` values exist for a
  supported :class:`Field <fiftyone.core.fields.Field>` in the Filters Sidebar
- Added `Color by label` support for
  :class:`Classification <fiftyone.core.labels.Classification>`,
  :class:`Classifications <fiftyone.core.labels.Classifications>`,
  :class:`BooleanField <fiftyone.core.fields.BooleanField>`, and
  :class:`StringField <fiftyone.core.fields.StringField>`
- Added support excluding selected values for a
  :class:`StringField <fiftyone.core.fields.StringField>` in the Fields
  Sidebar
- Various style and interaction improvements in the Filters Sidebar
- The App will no longer crash when samples whose source media is unsupported
  or missing are loaded

Core

- Added
  :meth:`evaluate_classifications() <fiftyone.core.collections.SampleCollection.evaluate_classifications>`,
  :meth:`evaluate_detections() <fiftyone.core.collections.SampleCollection.evaluate_detections>`, and
  :meth:`evaluate_segmentations() <fiftyone.core.collections.SampleCollection.evaluate_segmentations>`
  methods that provide support for evaluating various types of labels. See the
  new :ref:`evaluation page <evaluating-models>` of the user guide for more
  details
- Added :meth:`one() <fiftyone.core.collections.SampleCollection>` for retrieving
  one matched |Sample| from a |Dataset| or |DatasetView|
- Added support for cloning and saving views into video datasets via
  :meth:`clone() <fiftyone.core.view.DatasetView.clone>` and
  :meth:`save() <fiftyone.core.view.DatasetView.save>`
- Added support for extracting batches of frame-level and/or array fields via
  the :meth:`values() <fiftyone.core.collections.SampleCollection.values>`
  aggregation
- Added support for setting batches of frame-level and/or array fields via
  :meth:`set_values() <fiftyone.core.collections.SampleCollection.set_values>`
- Added support for accessing samples from a |Dataset| or |DatasetView| via
  the `dataset[filepath]` syntax
- Added support for passing |Sample| and any |Sample| iterable, e.g.
  |DatasetView|, to methods like
  :meth:`remove_samples() <fiftyone.core.dataset.Dataset.remove_samples>`,
  :meth:`exclude() <fiftyone.core.collections.SampleCollection.exclude>`, and
  :meth:`select() <fiftyone.core.collections.SampleCollection.select>`
- Changed the default value for `only_matches` for
  :meth:`filter_classifications() <fiftyone.core.collections.SampleCollection.filter_classifications>`,
  :meth:`filter_detections() <fiftyone.core.collections.SampleCollection.filter_detections>`,
  :meth:`filter_field() <fiftyone.core.collections.SampleCollection.filter_field>`,
  :meth:`filter_labels() <fiftyone.core.collections.SampleCollection.filter_labels>`,
  :meth:`filter_keypoints() <fiftyone.core.collections.SampleCollection.filter_keypoints>`,
  and
  :meth:`filter_polylines() <fiftyone.core.collections.SampleCollection.filter_polylines>`
  from `False` to `True`
- :meth:`compute_metadata() <fiftyone.core.collections.SampleCollection.compute_metadata>`
  will now gracefully skip samples for which media metadata cannot be computed
- Added a :meth:`stats() <fiftyone.core.dataset.Dataset.stats>` method for
  listing helpful info about the size of various entities of a dataset

Zoo

- Added support for storing logits for many :ref:`zoo models <model-zoo>` when
  using
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`
- Default confidence thresholds for :ref:`zoo models <model-zoo>` are now
  stored on a per-model basis rather than as a global default value in
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`.
  All detection models still have a default confidence threshold of 0.3, and
  all other model types have no default confidence threshold

CLI

- Added a :ref:`migration API <downgrading-fiftyone>` to provide better support
  for downgrading the version of your `fiftyone` package

Docs

- Added a new :ref:`evaluation page <evaluating-models>` to the user guide that
  explains how to evaluate various types of models with FiftyOne
- Removed legacy `--index` flags from the install instructions from the
  :ref:`troubleshooting page <troubleshooting>` which prevented a valid
  installation

.. _release-notes-v0.7.2:

FiftyOne 0.7.2
--------------
*Released January 28, 2021*

App

- Changed the Filters Sidebar label filters to only return matched samples,
  i.e., samples with at least one matching label with respect to a filter
- Fixed a bug in Colab notebooks that allowed for the `.ipynb` file to grow
  unnecessarily large
- Improved plotting of numeric fields in the `Scalars` tab, including
  `[min, max)` ranges for tooltips and integer binning when appropriate
- Fixed a bug that prevented
  :meth:`select_fields() <fiftyone.core.collections.SampleCollection.select_fields>`
  and
  :meth:`exclude_fields() <fiftyone.core.collections.SampleCollection.exclude_fields>`
  from being properly respected by the Filters Sidebar
- Fixed a bug that prevented selected samples from being cleared when modifying
  your view or choosing an option from the select samples dropdown
- Added an |AppConfig| for configuring options like the color pool to use when
  drawing |Label| fields. See :ref:`this page <configuring-fiftyone-app>` for
  more info

Core

- Added the :class:`MapLabels <fiftyone.core.stages.MapLabels>` and
  :class:`SetField <fiftyone.core.stages.SetField>` view stages
- Added the
  :class:`HistogramValues <fiftyone.core.aggregations.HistogramValues>` and
  :class:`Sum <fiftyone.core.aggregations.Sum>` aggregations
- Added over a dozen new
  |ViewExpression| methods including powerful transformations like
  :meth:`map_values() <fiftyone.core.expressions.ViewExpression.map_values>`,
  :meth:`reduce() <fiftyone.core.expressions.ViewExpression.reduce>`, and
  :meth:`sort() <fiftyone.core.expressions.ViewExpression.sort>`
- Exposed all :class:`Aggregations <fiftyone.core.aggregations.Aggregation>` as
  single execution methods on the |SampleCollection| interface, e.g.,
  :meth:`distinct() <fiftyone.core.collections.SampleCollection.distinct>`
- Added support for all |Label| types in
  :meth:`filter_labels() <fiftyone.core.collections.SampleCollection.filter_labels>`
- Added support for generalized field paths (embedded fields, lists, etc) to
  the :class:`Bounds <fiftyone.core.aggregations.Bounds>`,
  :class:`Count <fiftyone.core.aggregations.Count>`,
  :class:`CountValues <fiftyone.core.aggregations.CountValues>`, and
  :class:`Distinct <fiftyone.core.aggregations.Distinct>`
  aggregations
- Removed the deprecated
  :class:`ConfidenceBounds <fiftyone.core.aggregations.ConfidenceBounds>`,
  :class:`CountLabels <fiftyone.core.aggregations.CountLabels>`, and
  :class:`DistinctLabels <fiftyone.core.aggregations.DistinctLabels>`
  aggregations
- Removed the redundant
  :meth:`match_tag() <fiftyone.core.collections.SampleCollection.match_tag>`
  stage in favor of
  :meth:`match_tags() <fiftyone.core.collections.SampleCollection.match_tags>`
- Removed `AggregationResult` classes in favor of returning
  :class:`Aggregation <fiftyone.core.aggregations.Aggregation>` results
  directly as builtin types
- Added the optional `config` keyword argument to
  :meth:`launch_app() <fiftyone.core.session.launch_app>` and
  :class:`Session <fiftyone.core.session.Session>` for overriding the default
  :ref:`AppConfig <configuring-fiftyone-app>`.

Zoo

- Added a default confidence threshold of `0.3` when applying models from the
  :ref:`Model Zoo <model-zoo>` via
  :meth:`apply_model() <fiftyone.core.collections.SampleCollection.apply_model>`,
  which omits spurious low quality predictions from many models

CLI

- Added a :ref:`fiftyone app config <cli-fiftyone-app-config>` command for
  inspecting the default :ref:`App config <configuring-fiftyone-app>`
- Improved `ctrl + c` exit handling for CLI commands

Docs

- Added a :ref:`new section <configuring-fiftyone-app>` to the
  :ref:`Configuring FiftyOne guide <configuring-fiftyone>` explaining how to
  programmatically configure the App's behavior
- Updated the :ref:`Dataset views guide <using-views>` to provide a thorough
  overview of new functionality provided by stages like
  :class:`SetField <fiftyone.core.stages.SetField>`
- Updated the :ref:`Aggregations guide <using-aggregations>` to provide a
  thorough overview and examples of various aggregation functionality,
  including advanced usage tips
- Added an FAQ section providing instructions for working with
  :ref:`remote Jupyter notebooks <faq-remote-notebook-support>`
- Added code examples to all |ViewStage| class docstrings and their
  corresponding sample collection methods, e.g.,
  :meth:`map_labels() <fiftyone.core.collections.SampleCollection.map_labels>`
- Added code examples to all |Aggregation| class docs and their corresponding
  sample collection methods, e.g.,
  :meth:`bounds() <fiftyone.core.collections.SampleCollection.bounds>`

.. _release-notes-v0.7.1:

FiftyOne 0.7.1
--------------
*Released January 8, 2021*

App

- Added automatic screenshotting for :ref:`notebook environments <notebooks>`
- Fixed a bug where the Filters Sidebar statistics would not load for empty
  views
- Fixed style inconsistencies in Firefox

Core

- Added :meth:`Session.freeze() <fiftyone.core.session.Session.freeze>` for
  manually screenshotting the active App in a notebook environment
- Renamed ``Dataset.clone_field()`` to
  :meth:`Dataset.clone_sample_field() <fiftyone.core.dataset.Dataset.clone_sample_field>`
  for consistency with other operations
- Added a
  :meth:`Dataset.clone_frame_field() <fiftyone.core.dataset.Dataset.clone_frame_field>`
  method for cloning frame-level fields of video datasets
- Added
  :meth:`DatasetView.clone_sample_field() <fiftyone.core.view.DatasetView.clone_sample_field>`
  and
  :meth:`DatasetView.clone_frame_field() <fiftyone.core.view.DatasetView.clone_frame_field>`
  methods that allow cloning views into sample fields (e.g., after filtering
  the labels in a list field)
- Added a :meth:`DatasetView.clone() <fiftyone.core.view.DatasetView.clone>`
  method for cloning a view as a new dataset
- Added a :meth:`DatasetView.save() <fiftyone.core.view.DatasetView.save>`
  method for saving a view, overwriting the contents of the underlying dataset
- Re-implemented
  :meth:`Dataset.clone_sample_field() <fiftyone.core.dataset.Dataset.clone_sample_field>`
  and
  :meth:`Dataset.merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>`
  via efficient DB-only operations
- Added the `overwrite` keyword argument to the
  :class:`Dataset() <fiftyone.core.dataset.Dataset>` constructor
- Added a ``database_dir`` option to the
  :ref:`FiftyOne Config <configuring-fiftyone>`
- Added a ``default_app_port`` option to the
  :ref:`FiftyOne Config <configuring-fiftyone>`

Zoo

- Added a :ref:`CenterNet model <model-zoo-centernet-hg104-512-coco-tf2>` to
  the model zoo
- Upgraded the :ref:`Model Zoo <model-zoo>` so that many detection models that
  previously required TensorFlow 1.X can now be used with TensorFlow 2.X
- Added :ref:`Caltech-256 <dataset-zoo-caltech256>` to the dataset zoo
- Added :ref:`ImageNet Sample <dataset-zoo-imagenet-sample>` to the dataset zoo
- :ref:`Caltech-101 <dataset-zoo-caltech101>` is now available natively in the
  dataset zoo without the TF backend
- :ref:`KITTI <dataset-zoo-kitti>` is now available natively in the dataset zoo
  without the TF backend
- Fixed a bug that prevented :ref:`ImageNet 2012 <dataset-zoo-imagenet-2012>`
  from loading properly when using the TF backend

CLI

- Added support for controlling the error level when
  :ref:`applying zoo models <cli-fiftyone-zoo-models-apply>`

Docs

- Added a :ref:`Dataset Zoo listing <dataset-zoo>` that describes all
  datasets in the zoo
- Added a :ref:`Model Zoo listing <model-zoo>` that describes all models
  in the zoo

.. _release-notes-v0.7.0:

FiftyOne 0.7.0
--------------
*Released December 21, 2020*

App

- Added web browser support, which is now the default setting
- Added :ref:`IPython notebook support <notebooks>`, e.g. Jupyter and Google
  Colab
- The desktop App can now be installed as an
  :ref:`optional dependency <installing-fiftyone-desktop>`
- Fixed an issue where the App would freeze after filtering labels in the
  Filters Sidebar

Core

- Added a :ref:`Model Zoo <model-zoo>` containing over 70 pretrained detection,
  classification, and segmentation models that you can use to generate
  predictions and embeddings
- Moved project hosting to `pypi.org <https://pypi.org/project/fiftyone/>`_
- Added the :meth:`Session.show() <fiftyone.core.session.Session.show>` method
  for displaying the App in IPython notebook cells
- Added an in-App feedback form. We would love to hear from you!
- Added Python 3.9 support
- Removed Python 3.5 support

CLI

- Added a :ref:`fiftyone zoo models <cli-fiftyone-zoo-models>` command that
  provides access to the model zoo
- Moved the dataset zoo commands to
  :ref:`fiftyone zoo datasets <cli-fiftyone-zoo-datasets>` (previously they
  were at ``fiftyone zoo``)
- Added a ``--desktop`` flag to commands that launch the App that enables
  launching the App as a desktop App (rather than a web browser)

.. _release-notes-v0.6.6:

FiftyOne 0.6.6
--------------
*Released November 25, 2020*

App

- Added a dropdown in the header to change datasets from the App
- Added the ability to refresh the App by clicking the FiftyOne logo in the
  header
- Fixed a bug the caused numeric (scalar field) range sliders to disappear
  after changing the default value
- Fixed a bug that prevented the App state from updating appropriately after
  applying label filters

Brain

- Added support for computing mistakenness for detections when using
  :meth:`compute_mistakenness() <fiftyone.brain.compute_mistakenness>`

Core

- Fixed a bug that prevented COCO datasets from being loaded from the
  :ref:`Dataset Zoo <dataset-zoo>`

CLI

- Added support for customizing the local port when connecting to the App via
  the CLI
- Added an `--ssh-key` option to the `app connect` command

Docs

- Added :doc:`a tutorial </tutorials/detection_mistakes>` demonstrating how to
  use :meth:`compute_mistakenness() <fiftyone.brain.compute_mistakenness>` to
  detect label mistakes for detection datasets
- Added questions to the :ref:`FAQ page <faq>`:
   - :ref:`Can I launch multiple App instances on a machine? <faq-multiple-apps>`
   - :ref:`Can I connect multiple App instances to the same dataset? <faq-multiple-sessions-same-dataset>`
   - :ref:`Can I connect to multiple remote sessions? <faq-connect-to-multiple-remote-sessions>`
   - :ref:`Can I serve multiple remote sessions from a machine? <faq-serve-multiple-remote-sessions>`

.. _release-notes-v0.6.5:

FiftyOne 0.6.5
--------------
*Released November 16, 2020*

App

- Added concurrency to the server which greatly improves loading speeds and
  time-to-interaction in the Grid, View Bar, and Filters Sidebar for larger
  datasets and views
- Renamed the Display Options Sidebar to the Filters Sidebar
- Added support for coloring by `label` value in the Filters Sidebar
- Added support for filtering
  :class:`keypoint <fiftyone.core.labels.Keypoint>`,
  :class:`keypoints <fiftyone.core.labels.Keypoints>`,
  :class:`polyline <fiftyone.core.labels.Polyline>`,
  :class:`polylines <fiftyone.core.labels.Polylines>` fields by `label` value
  in the Filters Sidebar
- Moved plot tabs into an expandable window that can be resized and maximized.
  This allows for viewing distributions and the sample grid at the same time
- Fixed video loading in the grid and modal for video samples with metadata
- Fixed showing and hiding samples in the select sample menu
- Fixed a memory usage bug in the sample grid

Core

- Added `Cityscapes <https://www.cityscapes-dataset.com/>`_ and
  `LFW <http://vis-www.cs.umass.edu/lfw>`_ to the
  :ref:`Dataset Zoo <dataset-zoo>`
- Added support for renaming and deleting embedded document fields of samples
  via :meth:`Dataset.rename_sample_field() <fiftyone.core.dataset.Dataset.rename_sample_field>` and
  :meth:`Dataset.delete_sample_field() <fiftyone.core.dataset.Dataset.delete_sample_field>`
- Added support for renaming and deleting embedded document fields of frames
  of video samples via :meth:`Dataset.rename_frame_field() <fiftyone.core.dataset.Dataset.rename_frame_field>` and
  :meth:`Dataset.delete_frame_field() <fiftyone.core.dataset.Dataset.delete_frame_field>`
- Added support for deleting fields and embedded fields of individual samples
  via :meth:`Sample.clear_field() <fiftyone.core.sample.Sample.clear_field>`
  and :meth:`del sample[field_name] <fiftyone.core.sample.Sample.__delitem__>`
- Added support for deleting fields and embedded fields of frame labels via
  :meth:`Frame.clear_field() <fiftyone.core.frame.Frame.clear_field>`
  and :meth:`del frame[field_name] <fiftyone.core.frame.Frame.__delitem__>`
- Added support for reading/writing video datasets in JSON format via
  :meth:`Dataset.from_json() <fiftyone.core.dataset.Dataset.from_json>` and
  :meth:`SampleCollection.write_json() <fiftyone.core.collections.SampleCollection.write_json>`,
  respectively
- Added :mod:`a module <fiftyone.utils.scale>` for importing and exporting
  annotations from `Scale AI <https://scale.com>`_
- Added :mod:`a module <fiftyone.utils.labelbox>` for importing and exporting
  annotations from `Labelbox <https://labelbox.com>`_
- Fixed a bug that prevented
  :meth:`Dataset.add_sample() <fiftyone.core.dataset.Dataset.add_sample>` and
  :meth:`Dataset.add_samples() <fiftyone.core.dataset.Dataset.add_samples>`
  from working properly when provided samples that belong to other sample
  collections
- Fixed a bug that prevented frame labels from being properly cloned when
  calling :meth:`Dataset.clone() <fiftyone.core.dataset.Dataset.clone>` on
  video datasets

Docs

- Added an :ref:`Environments page <environments>` that outlines how
  to work with local, remote, and cloud data. Includes instructions for AWS,
  Google Cloud, and Azure
- Add an :ref:`FAQ page <faq>`

.. _release-notes-v0.6.4:

FiftyOne 0.6.4
--------------
*Released October 29, 2020*

App

- Improved page load times for video datasets
- Improved support for frame- and sample-level labels in display options for
  video datasets
- Added support for all label types in the labels distributions tab
- Added support for selecting and hiding labels in the sample modal

Brain

- Added support for computing uniqueness within regions-of-interest specified
  by a set of detections/polylines when using
  :meth:`compute_uniqueness() <fiftyone.brain.compute_uniqueness>`

Core

- Added the
  :meth:`filter_labels() <fiftyone.core.collections.SampleCollection.filter_labels>`
  view stage, which supersedes the old dedicated per-label-type filtering
  stages
- Added
  :meth:`select_labels() <fiftyone.core.collections.SampleCollection.select_labels>`
  and
  :meth:`exclude_labels() <fiftyone.core.collections.SampleCollection.exclude_labels>`
  to select or exclude labels from a dataset or view
- Added an :mod:`aggregations framework <fiftyone.core.aggregations>` for
  computing aggregate values via
  :meth:`aggregate() <fiftyone.core.collections.SampleCollection.aggregate>`
- Added the
  :attr:`selected_labels <fiftyone.core.session.Session.selected_labels>`
  session attribute, which holds the currently selected labels in the App
- Added support for
  :meth:`adding <fiftyone.core.dataset.Dataset.add_frame_field>`,
  :meth:`renaming <fiftyone.core.dataset.Dataset.rename_frame_field>`, and
  :meth:`deleting <fiftyone.core.dataset.Dataset.delete_frame_field>`
  frame-level fields of video datasets
- Added the
  :class:`TorchImagePatchesDataset <fiftyone.utils.torch.TorchImagePatchesDataset>`
  that emits tensors of patches extracted from images defined by sets of
  :class:`Detections <fiftyone.core.labels.Detections>` associated with the
  images

.. _release-notes-v0.6.3:

FiftyOne 0.6.3
--------------
*Released October 20, 2020*

App

- Added sample-level display options stats, filtering, and toggling for video
  datasets

Core

- Added support for :ref:`importing <VideoClassificationDirectoryTree-import>`
  and :ref:`exporting <VideoClassificationDirectoryTree-export>` video
  classification datasets organized as directory trees on disk
- Added `BDD100K <http://bdd-data.berkeley.edu>`_,
  `HMDB51 <https://serre-lab.clps.brown.edu/resource/hmdb-a-large-human-motion-database>`_,
  and `UCF101 <https://www.crcv.ucf.edu/research/data-sets/ucf101>`_ to
  the :ref:`Dataset Zoo <dataset-zoo>`
- Added new versions of `COCO <https://cocodataset.org/#home>`_ that contain
  instance segmentations to the :ref:`Dataset Zoo <dataset-zoo>`
- Added utilities for selecting labels from datasets via the Python library
- Added a boolean `only_matches` parameter to all filter stages that enables
  the user to specify that a view should only contain samples that match the
  given filter
- Improved performance when ingesting video datasets with frame-level labels
- Added a :meth:`reencode_videos() <fiftyone.utils.video.reencode_videos>`
  utility to re-encode the videos in a sample collection so that they are
  visualizable in the FiftyOne App

.. _release-notes-v0.6.2:

FiftyOne 0.6.2
--------------
*Released October 15, 2020*

App

- Improved page and grid load times for video datasets by around 10x
- Added filtering, toggling, and statistics for labels with respect to the
  frame schema in the display options sidebars for video datasets
- Added margins to the grid view for both image and video datasets
- Fixed list parameter input submission in the view bar
- Fixed an issue causing some label counts to be incorrect after filters are
  applied
- Added support for using the keyboard to select labels when filtering

Brain

- :meth:`compute_uniqueness() <fiftyone.brain.compute_uniqueness>` and
  :meth:`compute_hardness() <fiftyone.brain.compute_hardness>` now support
  multilabel classification tasks

Core

- |Polyline| instances can now represent labels composed of multiple shapes
- Segmentations can now be :ref:`imported <COCODetectionDataset-import>` and
  :ref:`exported <COCODetectionDataset-export>` when using
  `COCO Object Detection Format <https://cocodataset.org/#format-data>`_.
- Polylines and keypoints can now be :ref:`imported <CVATImageDataset-import>` and
  :ref:`exported <CVATImageDataset-export>` when using
  `CVAT image format <https://github.com/openvinotoolkit/cvat/blob/develop/cvat/apps/documentation/xml_format.md>`_
- Polylines and keypoints can now be :ref:`imported <CVATVideoDataset-import>` and
  :ref:`exported <CVATVideoDataset-export>` when using
  `CVAT video format <https://github.com/openvinotoolkit/cvat/blob/develop/cvat/apps/documentation/xml_format.md>`_
- Added support for rendering annotated versions of video samples with their
  frame labels overlaid via
  :meth:`draw_labels() <fiftyone.core.collections.SampleCollection.draw_labels>`
- Added support for :ref:`launching quickstarts <cli-fiftyone-quickstart>` as
  remote sessions
- Added :meth:`Frames.update() <fiftyone.core.frame.Frames.update>` and
  :meth:`Frames.merge() <fiftyone.core.frame.Frames.merge>` methods to replace
  and merge video frames, respectively
- Fixed :meth:`Dataset.merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>`
  to properly merge the frame-by-frame contents of video samples
- Fixed a bug where :meth:`sample.copy() <fiftyone.core.sample.Sample.copy>`
  would not create a copy of the frames of a video sample

.. _release-notes-v0.6.1:

FiftyOne 0.6.1
--------------
*Released October 7, 2020*

App

- Added support for visualizing keypoints, polylines, and segmentation masks
- Added autocompletion when selecting `SortBy` fields in the view bar
- Added support for viewing `index` fields of |Detection| labels in the media
  viewer, if present
- Fixed counting of |Classifications| fields in the expanded sample view
- Fixed a bug that prevented label filters from fully resetting when a `reset`
  or `clear` button is pressed

Core

- Added support for storing :class:`keypoints <fiftyone.core.labels.Keypoint>`,
  :class:`polylines <fiftyone.core.labels.Polyline>`, and
  :class:`segmentation masks <fiftyone.core.labels.Segmentation>` on samples
- Added support for setting an `index` attribute on |Detection| instances that
  defines a unique identifier for an object (e.g., across frames of a video)
- Added support for :ref:`importing <YOLOv4Dataset-import>` and
  :ref:`exporting <YOLOv4Dataset-export>` datasets in
  `YOLOv4 format <https://github.com/AlexeyAB/darknet>`_
- Added support for :ref:`importing <CVATVideoDataset-import>` and
  :ref:`exporting <CVATVideoDataset-export>` datasets in
  `CVAT video format <https://github.com/openvinotoolkit/cvat/blob/develop/cvat/apps/documentation/xml_format.md>`_
- Added support for :ref:`importing <FiftyOneDataset-import>` and
  :ref:`exporting <FiftyOneDataset-export>` video datasets in
  :class:`FiftyOneDataset <fiftyone.types.FiftyOneDataset>` format
- Added frame field schemas to string representations for video datasets/views

CLI

- Added options to
  :ref:`fiftyone datasets delete <cli-fiftyone-datasets-delete>` to delete all
  datasets matching a pattern and all non-persistent datasets

Docs

- Added a recipe for :doc:`merging datasets </recipes/merge_datasets>`
- Fixed some table widths and other display issues

.. _release-notes-v0.6.0:

FiftyOne 0.6.0
--------------
*Released October 1, 2020*

App

- Added support for visualizing video datasets in the App

Core

- Added support for :ref:`storing frame labels <video-datasets>` on video
  samples
- Added support for :ref:`importing <VideoDirectory-import>` and
  :ref:`exporting <VideoDirectory-export>` datasets of unlabeled videos
- Added support for :ref:`importing <FiftyOneVideoLabelsDataset-import>` and
  :ref:`exporting <FiftyOneVideoLabelsDataset-export>` labeled video
  datasets in
  `ETA VideoLabels format <https://github.com/voxel51/eta/blob/main/docs/video_labels_guide.md>`_.
- Added support for :ref:`importing <writing-a-custom-dataset-importer>` and
  :ref:`exporting <writing-a-custom-dataset-exporter>` video datasets in
  custom formats
- Improved the performance of
  :meth:`Dataset.rename_sample_field() <fiftyone.core.dataset.Dataset.rename_sample_field>`
- Added support for using disk space when running aggregation pipelines on
  large datasets
- Added support for automatically creating database indexes when sorting by
  sample fields, for efficiency
- Fixed issues with serializing vector fields and numpy arrays

.. _release-notes-v0.5.6:

FiftyOne 0.5.6
--------------
*Released September 23, 2020*

App

- Added autocompletion to view bar stage fields that accept field names (for
  example, :class:`Exists <fiftyone.core.stages.Exists>`)
- Fixed an issue that would prevent datasets with no numeric labels or scalars
  from loading in the App
- Fixed an error that could occur when a view included no samples
- Added notifications in the App that are displayed if errors occur on the
  backend
- Improved keyboard navigation between view bar stages

Core

- Added support for loading (possibly-randomized) subsets of datasets when
  importing them via |DatasetImporter| instances, or via factory methods such
  as :meth:`Dataset.from_dir() <fiftyone.core.dataset.Dataset.from_dir>`
- Added support for optionally skipping unlabeled images when importing image
  datasets via |LabeledImageDatasetImporter| instances
- Added a
  :meth:`Dataset.merge_samples() <fiftyone.core.dataset.Dataset.merge_samples>`
  method for merging samples in datasets via joining by ``filepath``
- Added a
  :meth:`Dataset.rename_sample_field() <fiftyone.core.dataset.Dataset.rename_sample_field>`
  method for renaming sample fields of datasets

.. _release-notes-v0.5.5:

FiftyOne 0.5.5
--------------
*Released September 15, 2020*

App

- Added support for filtering samples by numeric fields in the sidebar
- Confidence bounds are now computed for the confidence slider in the label
  filter - a `[0, 1]` range is no longer assumed
- Fixed an issue that would cause certain stages to be reevaluated when the view
  bar was edited
- Improved responsiveness when adding stages in the view bar, filtering, and
  selecting samples
- Simplified placeholders in the view bar
- Added support for filtering sample JSON in the expanded sample view to match
  the labels displayed in the media viewer
- Updated the instructions that appear when starting the App before connecting
  to a session

Core

- Added support for :meth:`Session.wait() <fiftyone.core.session.Session.wait>`
  for remote sessions, to make starting a remote session from a script easier

.. _release-notes-v0.5.4:

FiftyOne 0.5.4
--------------
*Released September 9, 2020*

App

- Added support for selecting/excluding samples from the current view in the
  App by selecting them and then choosing the appropriate option from a sample
  selection menu
- Added autocomplete when creating new stages in the view bar
- Updated the look-and-feel of the view bar to clarify when a stage and/or the
  entire view bar are active, and to make the bar more visually consistent with
  the rest of the App
- Media viewer options are maintained while browsing between samples in
  expanded sample view
- Improved the look-and-feel of confidence sliders when filtering labels
- Limited floating point numbers to three decimals when rendering them in the
  media viewer
- Fixed some bugs related to content overflow in the view bar

Core

- Added support for exporting |Classification| labels in dataset formats that
  expect |Detections| labels
- Added support for importing/exporting supercategories for datasets in
  :ref:`COCO format <COCODetectionDataset-import>`

.. _release-notes-v0.5.3:

FiftyOne 0.5.3
--------------
*Released September 1, 2020*

App

- Added support for filtering labels in the expanded sample view
- Added support for displaying detection attributes in the expanded sample view
- Added an option to display confidence when viewing labels in the expanded
  sample view
- Updated look-and-feel of display options in the expanded sample view to match
  the main image grid view
- Adopting a default color palette for sample fields in the App that ensures
  that they are visually distinct
- Fixed a bug that prevented the App from loading empty views
- Fixed a bug that prevented the view bar from using default values for some
  stage parameters

Core

- Added support for checking that a field *does not* exist via a new boolean
  parameter of the
  :meth:`exists() <fiftyone.core.collections.SampleCollection.exists>`
  view stage
- Fixed a bug that prevented FiftyOne from starting for some Windows users
- Fixed a bug that caused
  :meth:`take() <fiftyone.core.collections.SampleCollection.take>` and
  :meth:`shuffle() <fiftyone.core.collections.SampleCollection.shuffle>` view
  stages with random seeds to be regenerated when handing off between the App
  and Python shell

.. _release-notes-v0.5.2:

FiftyOne 0.5.2
--------------
*Released August 26, 2020*

App

- Added a label filter to the App that allows you to interactively explore your
  labels, investigating things like confidence thresholds, individual classes,
  and more, directly from the App
- Added an App error page with support for refreshing the App if something goes
  wrong
- The App can now be closed and reopened within the same session

Core

- Added a :ref:`fiftyone quickstart <cli-fiftyone-quickstart>` command that
  downloads a small dataset, launches the App, and prints some suggestions for
  exploring the dataset
- Added support for multiple simultaneous FiftyOne processes. You can now
  operate multiple App instances (using different ports), Python shells, and/or
  CLI processes.
- Added support for automatically expanding labels from multitask formats such
  as :ref:`BDDDataset <BDDDataset-import>` and
  :ref:`FiftyOneImageLabelsDataset <FiftyOneImageLabelsDataset-import>` into
  separate label fields when importing datasets
- Added support for exporting multiple label fields in supported formats such
  as :ref:`BDDDataset <BDDDataset-export>` and
  :ref:`FiftyOneImageLabelsDataset <FiftyOneImageLabelsDataset-export>`
  via the :meth:`export() <fiftyone.core.collections.SampleCollection.export>`
  method
- Added support for filtering fields via the
  :meth:`filter_field() <fiftyone.core.collections.SampleCollection.filter_field>`
  method
- Provided a more helpful error message when using the
  :ref:`Dataset Zoo <dataset-zoo>` with no backend ML framework installed
- Made ``pycocotools`` an optional dependency to make installation on Windows
  easier

Docs

- Updated the :doc:`evaluate object detections </tutorials/evaluate_detections>`
  tutorial to make it more friendly for execution on CPU-only machines
- Refreshed all App-related media in the docs to reflect the new App design
  introduced in v0.5.0

.. _release-notes-v0.5.1:

FiftyOne 0.5.1
--------------
*Released August 18, 2020*

App

- Statistics in the display options sidebar now reflect the current
  :ref:`view <using-views>`, not the entire :ref:`dataset <using-datasets>`
- Improved image tiling algorithm that prevents single images from filling an
  entire grid row
- Added support for toggling label visibility within the expanded sample modal
- Improved display of long label and tag names throughout the app
- Enhanced view bar functionality, including keyword arguments, type
  annotations, error messages, help links, and overall stability improvements
- Added keyboard shortcuts for interacting with the view bar:
   - `DEL` and `BACKSPACE` delete the raised (active) stage
   - `ESC` toggles focus on the ViewBar, which activates shortcuts
   - `TAB`, `ENTER`, and `ESC` submits stage input fields
   - `LEFT` and `RIGHT ARROW` traverses view stages and add-stage buttons
   - `SHIFT + LEFT ARROW` and `SHIFT + RIGHT ARROW` traverse stages

Core

- Greatly improved the performance of loading dataset samples from the database
- Added support for :meth:`renaming <fiftyone.core.dataset.Dataset.name>` and
  :meth:`cloning <fiftyone.core.dataset.Dataset.clone>` datasets
- Added more string matching operations when
  :ref:`querying samples <querying-samples>`, including
  :meth:`starts_with() <fiftyone.core.expressions.ViewExpression.starts_with>`,
  :meth:`ends_with() <fiftyone.core.expressions.ViewExpression.ends_with>`,
  :meth:`contains_str() <fiftyone.core.expressions.ViewExpression.contains_str>` and
  :meth:`matches_str() <fiftyone.core.expressions.ViewExpression.matches_str>`

Docs

- Added a tutorial demonstrating performing error analysis on the
  `Open Images Dataset <https://storage.googleapis.com/openimages/web/index.html>`_
  powered by FiftyOne

.. _release-notes-v0.5.0:

FiftyOne 0.5.0
--------------
*Released August 11, 2020*

News

- FiftyOne is now open source! Read more about this exciting development
  `in this press release <https://voxel51.com/press/fiftyone-open-source-launch>`_

App

- Major design refresh, including a
  `new look-and-feel for the App <https://voxel51.com/docs/fiftyone/_static/images/release-notes/v050_release_app.png>`_
- Added view bar that supports constructing dataset views directly in the App
- Redesigned expanded sample view:
    - Improved look-and-feel, with modal-style form factor
    - Added support for maximizing the media player
    - Added support for maximizing the raw sample view
    - Added arrow controls to navigate between samples

Core

- Added support for :ref:`importing <FiftyOneDataset-import>` and
  :ref:`exporting <FiftyOneDataset-export>` FiftyOne datasets via the
  :class:`FiftyOneDataset <fiftyone.types.FiftyOneDataset>` type
- Added a :meth:`Dataset.info <fiftyone.core.dataset.Dataset.info>` field that
  can be used to store dataset-level info in FiftyOne datasets
- Added a :meth:`shuffle() <fiftyone.core.collections.SampleCollection.shuffle>`
  view stage for randomly shuffling the samples in a dataset
- Upgraded the :meth:`take() <fiftyone.core.collections.SampleCollection.take>`
  view stage so that each instance of a view maintains a deterministic set of
  samples

.. _release-notes-v0.4.1:

FiftyOne 0.4.1
--------------
*Released August 4, 2020*

Core

- Added a powerful :mod:`fiftyone.core.expressions` module for constructing
  complex DatasetView :meth:`match() <fiftyone.core.collections.SampleCollection.match>`,
  :meth:`sort_by() <fiftyone.core.collections.SampleCollection.sort_by>`, etc.
  stages
- Added an
  :meth:`evaluate_detections() <fiftyone.utils.eval.coco.evaluate_detections>`
  utility for evaluating object detections in FiftyOne datasets
- Adding support for rendering annotated versions of sample data with their
  labels overlaid via a
  :meth:`draw_labels() <fiftyone.core.collections.SampleCollection.draw_labels>`
  method

Docs

- Added :doc:`a tutorial </tutorials/evaluate_detections>` demonstrating
  object detection evaluation workflows powered by FiftyOne
- Added :doc:`full documentation </user_guide/using_views>` for constructing
  DatasetViews with powerful matching, filtering, and sorting operations
- Added :doc:`a recipe </recipes/draw_labels>` showing how to render annotated
  versions of samples with label field(s) overlaid
- Upgraded :doc:`data import docs </user_guide/import_datasets>` to simplify
  the material and make it easier to find the creation strategy of interest
- Improved layout of :doc:`tutorials </tutorials/index>`,
  :doc:`recipes </recipes/index>`, and :doc:`user guide </user_guide/index>`
  landing pages

.. _release-notes-v0.4.0:

FiftyOne 0.4.0
--------------
*Released July 21, 2020*

App

- Fixed an issue that could cause launching the App to fail on Windows under
  Python 3.6 and older

Core

- Added support for importing datasets in custom formats via the
  |DatasetImporter| interface
- Added support for exporting datasets to disk in custom formats via the
  |DatasetExporter| interface
- Added support for parsing individual elements of samples in the
  |SampleParser| interface
- Added an option to image loaders in :mod:`fiftyone.utils.torch` to convert
  images to RGB
- Fixed an issue where
  :meth:`Dataset.delete_sample_field() <fiftyone.core.dataset.Dataset.delete_sample_field>`
  would not permanently delete fields if they were modified after deletion
- Improved the string representation of |ViewStage| instances

Docs

- Added a recipe demonstrating how to
  :doc:`convert datasets </recipes/convert_datasets>` on disk between common
  formats
- Added recipes demonstrating how to write your own
  :doc:`custom dataset importers </recipes/custom_importer>`,
  :doc:`custom dataset exporters </recipes/custom_exporter>`, and
  :doc:`custom sample parsers </recipes/custom_parser>`
- Added a :doc:`Configuring FiftyOne </user_guide/config>` page to the User
  Guide that explains how to customize your FiftyOne Config

.. _release-notes-v0.3.0:

FiftyOne 0.3.0
--------------
*Released June 24, 2020*

App

- Fixed an issue that could prevent the App from connecting to the FiftyOne
  backend

Core

- Added support for importing and exporting datasets in several common formats:
    - COCO: :class:`COCODetectionDataset <fiftyone.types.COCODetectionDataset>`
    - VOC: :class:`VOCDetectionDataset <fiftyone.types.VOCDetectionDataset>`
    - KITTI: :class:`KITTIDetectionDataset <fiftyone.types.KITTIDetectionDataset>`
    - Image classification TFRecords:
      :class:`TFImageClassificationDataset <fiftyone.types.TFImageClassificationDataset>`
    - TF Object Detection API TFRecords:
      :class:`TFObjectDetectionDataset <fiftyone.types.TFObjectDetectionDataset>`
    - CVAT image: :class:`CVATImageDataset <fiftyone.types.CVATImageDataset>`
    - Berkeley DeepDrive: :class:`BDDDataset <fiftyone.types.BDDDataset>`
- Added :meth:`Dataset.add_dir() <fiftyone.core.dataset.Dataset.add_dir>` and
  :meth:`Dataset.from_dir() <fiftyone.core.dataset.Dataset.from_dir>` to allow
  for importing datasets on disk in any supported format
- Added a :meth:`convert_dataset() <fiftyone.utils.data.converters.convert_dataset>`
  method to convert between supported dataset formats
- Added support for downloading COCO 2014/2017 through the FiftyOne Dataset Zoo
  via the Torch backend

CLI

- Added `fiftyone convert` to convert datasets on disk between any supported
  formats
- Added `fiftyone datasets head` and `fiftyone datasets tail` to print the
  head/tail of datasets
- Added `fiftyone datasets stream` to stream the samples in a dataset to the
  terminal with a `less`-like interface
- Added `fiftyone datasets export` to export datasets in any available format

.. _release-notes-v0.2.1:

FiftyOne 0.2.1
--------------
*Released June 19, 2020*

Core

- Added preliminary Windows support
- :meth:`Dataset.add_images_dir() <fiftyone.core.dataset.Dataset.add_images_dir>`
  now skips non-images
- Improved performance of adding samples to datasets

CLI

- Fixed an issue that could cause port forwarding to hang when initializing a
  remote session

.. _release-notes-v0.2.0:

FiftyOne 0.2.0
--------------
*Released June 12, 2020*

App

- Added distribution graphs for label fields
- Fixed an issue causing cached images from previously-loaded datasets to be
  displayed after loading a new dataset

Core

- Added support for persistent datasets
- Added a class-based view stage approach via the |ViewStage| interface
- Added support for serializing collections as JSON and reading datasets from
  JSON
- Added support for storing numpy arrays in samples
- Added a config option to control visibility of progress bars
- Added progress reporting to
  :meth:`Dataset.add_samples() <fiftyone.core.dataset.Dataset.add_samples>`
- Added a :meth:`SampleCollection.compute_metadata() <fiftyone.core.collections.SampleCollection.compute_metadata>`
  method to enable population of the `metadata` fields of samples
- Improved reliability of shutting down the App and database services
- Improved string representations of |Dataset| and |Sample| objects

CLI

- Added support for creating datasets and launching the App
