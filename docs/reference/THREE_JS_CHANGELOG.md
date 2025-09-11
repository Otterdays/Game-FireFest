ReleasesTags
Find a release
r169
Sep 26, 2024
@Mugen87 Mugen87
 r169
 37d6f28
r169
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r168--r169
https://github.com/mrdoob/three.js/milestone/82?closed=1

Global
Clean up. #29355, #29383 (@linbingquan, @s-rigaud)
Audio
Add delay parameter to stop(). #29376 (@tatsmaki)
BatchedMesh
Add setGeometryIdAt() and getGeometryIdAt(). #29343 (@Makio64)
Add deleteInstance(). #29449 (@JordanLane-Veerum)
Add getGeometryRangeAt(). #29409 (@agargaro)
CacheNode
Fix parent reference. #29369 (@Mugen87)
Clock
Drop fallback to Date.now(). #29233 (@satelllte)
Controls
Add null as default parameter for domElement. #29368 (@Mugen87)
CylinderGeometry
Don't add degenerate triangles. #29460 (@gkjohnson)
InstancedPoints
Fix texture coordinates. #29396 (@RenaudRohlinger)
Loader
Unpack colors to working color space. #29448 (@donmccurdy)
LOD
Add removeLevel(). #29359 (@JaimeTorrealba, @Mugen87)
Node
Introduce static type. #29282 (@sunag)
Add AtomicFunctionNode. #29385 (@cmhhelgeson)
Access remaining compute builtins. #29469 (@cmhhelgeson)
NodeBuilder
Introduce addFlowCodeHierarchy() / NodeBlock. #29495 (@sunag)
NodeMaterial
Clean up Line2NodeMaterial and InstancedPointsNodeMaterial. #29319 (@aardgoose)
PMREMGenerator
Fix compile methods and background usage. #29297 (@Mugen87)
Raycaster
Add barycoord to intersection result, make attribution interpolation more convenient. #29340 (@gkjohnson)
ReferenceNode
Fix null reference using getNodeType(). #29498 (@sunag)
SpriteMaterial
Simplify shader. #29397 (@WestLangley)
SpriteNodeMaterial
Add sizeAttenuation. #29394 (@RenaudRohlinger)
StorageArrayElementNode
Remove check for non-existent property. #29276 (@cmhhelgeson)
ToonOutlinePassNode
Add FX pass for toon outlines. #29483 (@Mugen87)
TSL
Export color space, tone mapping methods. #29288 (@sunag)
Remove redundancy in Normal.js. #29300 (@sunag)
Introduce screenUV, screenSize, screenCoordinate and viewport revision. #29347 (@sunag)
Add workingToColorSpace, colorSpaceToWorking. #29378 (@sunag)
Support uniformArrays from userData() and .label() for userData() and reference(). #29430 (@aardgoose)
WebGPURenderer
Sort objects in clip space. #29271 (@RenaudRohlinger)
Added basic three.webgpu.nodes.js. #29273 (@sunag)
Add BundleGroup. #29277 (@aardgoose)
Fix material arrays and geometry groups. #29278 (@RenaudRohlinger)
Fix normalView normalize applied at vertex stage. #29280 (@sunag)
Fix getArrayBufferAsync() race condition and ensure proper buffer sequencing. #29293 (@RenaudRohlinger)
Sort bind groups and minimize setBindGroup() commands. #29256 (@aardgoose)
Compute modelViewMatrix using GPU. #29299, #29312 (@sunag)
Ignore diagnostic() method in Firefox. #29306 (@sunag)
Add cube face to readRenderTargetPixelsAsync() parameters. #29323 (@aardgoose)
Fix viewportCoordinate in WebGLBackend. #29326 (@sunag)
Add support for VSM. #29225 (@Mugen87, @sunag)
Extract common draw call logic from backends. #29358 (@aardgoose)
Add depth/layer support to copyTextureToTexture(). #29364 (@Spiri0)
Support stencil and depth config parameters. #29371 (@aardgoose)
Workgroup Arrays and Barrier support. #29192 (@cmhhelgeson)
Fix InstancedMesh init with zero instance. #29399 (@RenaudRohlinger)
Introduce NodeMaterialObserver and updates. #29386, #29421 (@sunag, @aardgoose)
Fix renderGroup.needsUpdate logic. #29402 (@aardgoose)
Fallback for alphaToCoverage if antialias is disabled #29395 (@RenaudRohlinger)
Use shared UBOs for common uniform groups for WebGL fallback. #29420 (@aardgoose)
Add geometry in material cache key. #29427, #29465 (@sunag)
Add rectangle parameter to copyFrameBufferTexture(). #29384 (@aardgoose)
Correct texelFetch() texel coordinates in WebGL fallback. #29400 (@aardgoose)
Prevent out of bounds textureLoad access in WGSL. #29470 (@aardgoose)
Reuse LightNode when available. #29480 (@RenaudRohlinger)
Introduce hash-based cache key. #29479 (@sunag)
Respect the renderer.shadowMap.enabled property. #29492 (@aardgoose)
WebGLRenderer
Merge update ranges before issuing updates to the GPU. #29189 (@HunterLarco)
Remove deprecated code. #29298 (@aardgoose)
Fix feedback loop with RTT read pixels async. #29320 (@gkjohnson)
Reduce readRenderTargetPixelsAsync() latency. #29339 (@aardgoose)
Only compile renderable objects. #29345 (@vanruesc)
Improve support of integer formats. #29392 (@Mugen87)
Add reverse-z depth buffer via EXT_clip_control. #29445, #29461 (@CodyJasonBennett)
Documentation

Clean up. #29296 (@Mugen87)
Add Giro3D to libraries and plugins. #29304 (@vpicavet)
Improve Chinese translation. #29314, #29406, #29506 (@puxiao, @fengT-T)
Improve French translation. #29305 (@vpicavet)
Improve Korean translation. #29290, #29316, #29313 (@appache163, @mym0404)
Improve How to update things guide. #29318 (@Red1C3)
Improve VR guide. #29456 (@Mugen87)
Improve WebGLRenderer page. #29459 (@Mugen87)
Add pages for wide line modules. #29381 (@tommie)
Fix white flash on iframe load for Safari. #29419 (@JeremyJaydan)
Added pointer cursor to summary tags. #27837 (@Therobo77)
Manual

Improve French translation. #29329 (@lhapaipai)
Examples

Clean up. #29310, #29422, #29431, #29209, #29438, #29473 (@linbingquan, @Mugen87, @WestLangley)
Improve webgpu_lights_custom example. #29279 (@sunag)
Clean up webgpu_performance_renderbundle example. #29289 (@sunag)
Fix webgpu_materials example using node materials lib. #29291 (@sunag)
Fix some warning messages in physics addons. #29315 (@puxiao)
Add exposure control to webgl_tonemapping example. #29311 (@WestLangley)
Added helpers to light probe examples. #29309 (@WestLangley)
Improve webgpu_compute_birds example. #29334, #29366, #29380 (@mrdoob)
Add webgpu_animation_retargeting example. #29338, #29387 (@sunag)
Add webgpu_compute_water example. #29147 (@cmhhelgeson)
Add webgpu_tsl_vfx_linkedparticles example. #29354 (@ULuIQ12)
Add webgpu_tonemapping example. #29363 (@WestLangley)
Remove WebGPU modules from Addons.js. #29373 (@Mugen87)
Add underwater transition webgpu_backdrop_water example. #29377 (@sunag)
Add webgpu_animation_retargeting_readyplayer example. #29428, #29485 (@sunag)
Fix NodeMaterial imports. #29477 (@donmccurdy)
Add decal as a child of mesh in webgl_decals example. #29486 (@WestLangley)
Improve shadow map size in webgpu_tsl_angular_slicing. #29499 (@sunag)
Addons

CurveModifier

Add WebGPU version. #29453 (@aardgoose)
DecalGeometry

Transform normal with normal matrix. #29476 (@WestLangley)
Exporters

Convert from working color space. #29472 (@donmccurdy)
EXRExporter

Add support for WebGPURenderer. #29302 (@Mugen87)
FBXLoader

Fix incorrect joint orientation for animated FBX models exported from Maya. #29307 (@mwhirls)
Remove support for orthographic cameras. #29425 (@Mugen87)
GLTFLoader

Fix sparse normalized. #29330 (@stephomi)
Remove deprecated code. #29502 (@Mugen87)
GPUStatsPanel

Remove addon. #29317 (@Mugen87)
KTX2Exporter

Add support for WebGPURenderer. #29308 (@Mugen87)
KTX2Loader

Update ktx-parse dependency to v0.7.1. #29060 (@yue4u)
Upgrade to Basis Universal v1.50. #29418 (@donmccurdy)
Add support for VK_FORMAT_ASTC_4x4_SFLOAT_BLOCK_EXT. #29441 (@donmccurdy)
Lensflare

Add WebGPU version. #29451, #29458 (@aardgoose, @Mugen87)
LightProbeGenerator

Add support for WebGPURenderer. #29335 (@aardgoose)
LightProbeHelper

Add WebGPU version. #29301, #29303 (@Mugen87)
MaterialXLoader

Implement separate(2|3|4) nodes. #29437 (@aardgoose)
Add invert implementation. #29433 (@beersandrew)
Add extract implementation #29443 (@beersandrew)
PackedPhongMaterial

Remove addon. #29382, #29493 (@Mugen87, @eugenehp)
SDFGeometryGenerator

Remove addon. #29281 (@Mugen87)
ShadowMapViewer

Simplify code. #29322 (@Mugen87)
Add WebGPU version. #29331 (@Mugen87)
SkeletonUtils

Add getBoneName(). #29416 (@sunag)
Add hipInfluence. #29423 (@sunag)
Add trim. #29424 (@sunag)
TextureUtils

Add WebGPU version. #29348 (@Mugen87)
TiltLoader

Remove addon. #29471 (@Mugen87)
Timer

Drop fallback to Date.now(). #29233 (@satelllte)
TrackballControls

Separate mouse action and state logic. #29442 (@Mugen87)
TransformControls

Derive from Controls. #29146, #29398 (@Mugen87)
XRControllerModelFactory

Prevent hand input source processing. #29179 (@jorodi)
Contributors
@vpicavet
@mrdoob
@Makio64
@tommie
@sunag
@gkjohnson
@WestLangley
@lhapaipai
@ULuIQ12
@donmccurdy
@eugenehp
@HunterLarco
@puxiao
@stephomi
@vanruesc
@mwhirls
@Mugen87
@JeremyJaydan
@RenaudRohlinger
@aardgoose
@fengT-T
@satelllte
@CodyJasonBennett
@linbingquan
@yue4u
@appache163
@mym0404
@Red1C3
@s-rigaud
@agargaro
@tatsmaki
@cmhhelgeson
@JaimeTorrealba
@Spiri0
@Jordan-Lane
@beersandrew
@Therobo77
@jorodi
vpicavet, mrdoob, and 36 other contributors
Assets
2
60 people reacted
r168
Aug 30, 2024
@Mugen87 Mugen87
 r168
 17abdb5
r168
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r167--r168
https://github.com/mrdoob/three.js/milestone/81?closed=1

Global
Clean up. #29050, #29057, #29080, #29088, #29104 (@linbingquan, @aardgoose, @WestLangley)
Simplify tone mapping nomenclature. #29093 (@WestLangley)
Background
Fix update when changing env map. #28966 (@Mugen87)
BatchedMesh
Fix colorsTexture size. #29061 (@agargaro)
Fix bounding volume calculation. #29243 (@gfodor)
BleachBypassNode
Add FX class for bleach color effects. #28974 (@cmhhelgeson)
ContextNode
Rename context to value. #29131 (@sunag)
Controls
Move into core. #29136 (@Mugen87)
CubeMapNode
Add class for auto-conversion of environment maps. #29073 (@Mugen87)
GLSLNodeBuilder
Add enableExtension(). #28952, #29102 (@cmhhelgeson)
InstancedPointsNodeMaterial
Simplify extension. #29122 (@aardgoose)
Don't rebuild every frame. #29222 (@aardgoose)
Add pointWidthNode. #29236 (@cmhhelgeson)
Support opacity. #29252 (@RenaudRohlinger)
LightProbeNode
Add node class for supporting LightProbe with WebGPURenderer. #29068 (@Mugen87)
Material
Add onBeforeRender() back. #29043 (@Mugen87)
MaterialX
Add basic support for time and frame. #29149 (@sunag)
Fix mx_hsvtorgb and brick_procedural. #29150 (@sunag)
MotionBlurNode
Add FX class for per-object motion blur. #29058 (@Mugen87, @sunag, @gkjohnson)
NodeBuilder
Optional comparison methods. #29049 (@sunag)
NodeMaterial
Use materialReference() for env maps. #28982 (@Mugen87, @sunag)
Added support to custom MRT depth. #29117 (@sunag)
Does not crash if there is no colorNode. #29141 (@sunag)
Nodes
Remove keywords. #29129 (@sunag)
Add anaglyph and parallax barrier pass nodes. #29184, #29201 (@Mugen87, @cmhhelgeson)
Add invocationLocalIndex. #29202 (@cmhhelgeson)
OperatorNode
Maintain variable types in comparison. #29194 (@cmhhelgeson)
PassNode
Support for access previous frame textures. #29069 (@sunag)
PMREMNode
Only generate PMREM with ready image data. #28970, #29044 (@Mugen87)
SepiaNode
Add FX class for sepia effect. #28961, #28991, #29130 (@cmhhelgeson, @sunag, @WestLangley)
ShaderNode
Remove isArrayInput. #29205 (@wcandillon)
SSAAPassNode
Add FX class for Super-Sampling Anti-Aliasing. #29106, #29119 (@Mugen87, @sunag)
StereoPassNode
Add FX class for stereoscopic rendering. #29173 (@Mugen87)
ToneMappingNode
Properly handle alpha. #29076 (@WestLangley)
Adhere to consistent capitalization. #29091 (@WestLangley)
Remove the default value for toneMapping. #29101 (@WestLangley)
TSL
Add spherizeUV(). #28976 (@sunag)
Rename uniforms() to uniformArray(). #28910, #28979 (@cmhhelgeson, @Mugen87)
Introduce billboarding(). #29011 (@sunag)
Introduce viewportSafeUV(). #29025, #29067 (@sunag)
Flow control function names revision. #29064, #29090 (@sunag, @aardgoose)
Remove stack parameter of Fn(). #29070 (@sunag)
Rename remainder() to modInt(). #29092 (@cmhhelgeson)
Deferred function call and once(). #29121 (@sunag)
Support instancing and skinning without normals. #29134 (@RenaudRohlinger)
Use TSL approach in more modules. #29178, #29188 (@sunag)
Introduce flip*() syntax. #29208 (@sunag)
Rename viewportTopLeft to viewportUV. #29211, #29241 (@sunag)
Prevent viewportBottomLeft breaking change and cleanup. #29223 (@RenaudRohlinger)
Color space revision. #29248, #29259 (@sunag)
VelocityNode
Add component for rendering motion vectors per fragment. #29058 (@Mugen87, @sunag, @gkjohnson)
ViewportDepthNode
Fix material.depthNode=depth assign. #29116 (@sunag)
WebGLRenderer
Add support for changing the assigned render target depth texture. #28584 (@gkjohnson)
WebGPUPipelineUtils
Fix blending with premultiplied alpha. #29100 (@Mugen87)
WebGPURenderer
Add debug.getShaderAsync(). #28997, #29001, #29010 (@Mugen87, @sunag)
Apply Scene.environment only on PBR materials. #29033 (@Mugen87)
Fix instance meshes that shares the same count. #29066 (@RenaudRohlinger)
Enable subgroup directives/builtins. #29053 (@cmhhelgeson)
Only use PMREM for background when blurriness is configured. #29089 (@Mugen87)
Avoid using proxy in rendering cycle. #29094 (@sunag)
Premultiply alpha for clear color. #29103 (@Mugen87)
Manual shadow update control via shadow.needsUpdate. #29110 (@RenaudRohlinger)
WebGL State improvements. #29132 (@RenaudRohlinger)
Don't create duplicate shader programs in the WebGL fallback renderer. #29135 (@aardgoose)
New normal nodes approach. #29137 (@sunag)
Fix scissor with MSAA for WebGL backend. #29148 (@aardgoose)
Fix generateMipmaps() in texture layers for WebGPU backend. #29151 (@sunag)
Fix occlusion when rendering to a texture with WebGL backend. #29154 (@aardgoose)
Fix linear filter textures w/o mipmaps. #29172 (@RenaudRohlinger)
Fix BatchedMesh with indexed geometry. #29174 (@RenaudRohlinger)
Remove redundant code. #29176, #29186 (@aardgoose)
Align WebGL backend extensions initialization with WebGLRenderer. #29177 (@RenaudRohlinger)
Cache GPUBindGroupLayouts. #29158 (@aardgoose, @sunag)
Support filterable Float32 textures in WebGPU. #29175 (@RenaudRohlinger)
BatchedMesh colors support. #29203 (@RenaudRohlinger)
Reduce bindingGroup creation for data texture content updates. #29183 (@aardgoose)
Use material name or type to label WebGPU pipelines, add names to Nodes internal materials. #29217 (@aardgoose)
Get fallback approach. #29218 (@sunag)
Use getPreferredCanvasFormat(). #29221 (@sunag)
Fix sync NodeFrame state if render call tree are used. #29230 (@sunag)
Improve clippingContext cache key. #29232 (@aardgoose)
Support Compressed Texture Array. #29231 (@RenaudRohlinger)
Remove duplicate const. #29237 (@aardgoose)
Improve Tree-shaking. #29187, #29250 (@sunag)
Add signature to shader. #29240 (@WestLangley)
getCache() & trackTimestamp check optimization. #29245 (@aardgoose)
Rework to use a single renderBundle per Group.static object. #29239 (@aardgoose)
Move viewport and scissor to WebGPU convention - top-left. #29249 (@sunag)
Fix wrong color space for video textures in WebGL backend. #29254 (@RenaudRohlinger)
Ensure correct pixel storage parameters in WebGL backend. #29255 (@RenaudRohlinger)
Cache textureViews for reuse in bindGroup. #29257, #29261 (@aardgoose, @sunag)
WebXRManager
Avoid invalid projection matrices when using depth sensing. #29120 (@mrxz)
WGSLNodeBuilder
Fix pow() with negative base on Windows. #28971 (@sunag)
Fix WGSL vertex code directive typo. #29023 (@cmhhelgeson)
Documentation

Improve Audio page. #29099 (@mrxz)
Improve Chinese translation. #28965, #29107, #29123, #29229 (@Uiwzen, @puxiao, @appache163)
Improve Creating a scene guide. #29118 (@KURELLANAVEEN)
Examples

Clean up. #29014, #29086, #29157 (@WestLangley, @0b5vr, @Mugen87)
Add webgpu_tsl_vfx_flames example. (@brunosimon)
Update webgpu_mrt_mask imports. #28972 (@sunag)
Add webgpu_shadowmap_opacity example. #28973 (@sunag)
Add webgpu_tsl_coffee_smoke example. #28967 (@brunosimon)
Add webgpu_tsl_compute_attractors_particles example. #28983 (@brunosimon)
Add webgpu_tsl_halftone example. #28998 (@brunosimon)
Add webgpu_tsl_raging_sea example. #29000 (@brunosimon)
Fix flickering/black screen on Apple devices with webgpu_mesh_batch. #29002 (@Mugen87)
Add webgpu_tsl_earth example. #29003 (@brunosimon)
Add webgpu_tsl_procedural_terrain example. #28999 (@brunosimon)
Add webgpu_postprocessing_masking example. #29016 (@sunag)
Add webgpu_tsl_angular_slicing example. #29007 (@brunosimon)
Add webgpu_tsl_vfx_tornado example. #29020 (@brunosimon)
Revert "scroll to currently selected example in the sidebar". #29042 (@Mugen87)
Improve webgpu_morphtargets_face example. #29047 (@Mugen87)
Add performance comparison examples for WebGL and WebGPU renderers. #29077 (@RenaudRohlinger)
Use FullScreenQuad in effect addons. #29126 (@Mugen87)
Add webgpu_compute_birds example. #29081 (@cmhhelgeson)
Update tags. #29155 (@cmhhelgeson)
Remove curvature estimation demo. #29171 (@Mugen87)
Improve webgl_texture2darray_layerupdate example. #29190 (@HunterLarco)
Simplify bloom emissive demo. #29215 (@Mugen87)
Remove LogLuvLoader. #29144 (@mrdoob)
Fixed smoothstep usage failing to compile in Chrome Beta. #29265 (@mrdoob)
Addons

AnimationClipCreator

Fix timeStep logic in CreateMaterialColorAnimation(). #29111 (@JiDW)
ArcballControls

Derive from Controls. #29109 (@Mugen87)
BleachBypassShader

Use luminance(). #29056 (@Mugen87)
DragControls

Refactor API. #29079 (@Mugen87)
FirstPersonControls

Derive from Controls. #29097 (@Mugen87)
FlyControls

Derive from Controls. #29095 (@Mugen87)
GLTFExporter

Preventing to write null for attenuationDistance. #29035 (@Cold5tar)
KTX2Loader

Add parse() method for direct buffer processing. #28936 (@laddish)
LightProbeHelper

Clean up. #29166 (@WestLangley)
OrbitControls

Derive from Controls. #29142 (@Mugen87)
OutlinePass

Improve performance of VisibilityChangeCallBack(). #29220 (@Barokoli, @Mugen87)
PCDLoader

Fix regex to match header fields at line start. #29196 (@lenville)
PointerLockControls

Derive from Controls. #29085 (@Mugen87)
RapierPhysics

Add triangular mesh collider. #28993 (@ferminLR)
RoomEnvironment

Remove obsolete `render...
Read more
Contributors
@mrdoob
@gfodor
@wcandillon
@sunag
@JiDW
@Methuselah96
@gkjohnson
@WestLangley
@lenville
@HunterLarco
@puxiao
@brunosimon
@ferminLR
@0b5vr
@mrxz
@Barokoli
@LynX39
@Mugen87
@RenaudRohlinger
@aardgoose
@linbingquan
@appache163
@s-rigaud
@agargaro
@laddish
@shinjeongmin
@Cold5tar
@cmhhelgeson
@gdu041
@KURELLANAVEEN
@PikaChyou
mrdoob, gfodor, and 29 other contributors
Assets
2
60 people reacted
r167
Aug 1, 2024
@Mugen87 Mugen87
 r167
 817a222
r167
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r166--r167
https://github.com/mrdoob/three.js/milestone/80?closed=1

Global
Add three.webgpu.js and three.webgpu.min.js builds. #28650, #28769 (@sunag)
Fix code style. #28888, #28891, #28899, #28907 (@linbingquan, @Mugen87, @sunag, @aardgoose)
BatchedMesh
Correctly clone data textures. #28805 (@lanvada)
Box2, Box3
Escape ternary condition in containsPoint() and intersectsBox(). #28871, #28872 (@satelllte)
BloomNode
Add FX class for Unreal bloom. #28903 (@Mugen87)
ColorAdjustmentNode
Correct lumaCoeffs. #28861 (@Mugen87)
ColorManagement
Add getLuminanceCoefficients(). #28880 (@donmccurdy)
CubeTextureNode
Support CubeRefractionMapping. #28823, #28935 (@Mugen87, @sunag)
DepthOfFieldNode
Update API and and example. #28772 (@sunag)
DenoiseNode
Add FX class for applying poisson denoise. #28879, #28882, #28886 (@Mugen87)
DotScreenNode
Fix updateBefore(). #28885 (@Mugen87)
FilmNode
Add FX class for film grain effects. #28770 (@Mugen87)
FXAANode
Add FX class for Fast approximate anti-aliasing. #28859 (@Mugen87)
GLSLNodeBuilder
Remove Int16Array check from getTypeFromAttribute(). #28920 (@Mugen87)
GTAONode
Add FX class for Ground Truth Ambient Occlusion. #28844, #28851, #28852, #28883 (@Mugen87)
InstancedMesh
Add initial value to setColorAt() method. #28854 (@lanvada)
LightingModel
Refactor indirect lighting. #28824 (@sunag)
Lut3DNode.
Add FX class for using 3D LUTs for color grading. #28779 (@Mugen87)
MathNode
Add rand(). #28765 (@Mugen87)
Matrix2
Add new class. #28923 (@gkjohnson)
MeshBasicNodeMaterial
Add envMap support. #28795, #28798 (@Mugen87, @sunag)
Add lightMap support. #28821 (@Mugen87)
Fix transformedNormalView. #28839 (@Mugen87)
MRTNode
Remove array support and add getNode(). #28914 (@sunag)
NodeMaterial
Fix envMap for lambert and phong. #28812 (@Mugen87)
Honor lightMapIntensity. #28814 (@Mugen87)
Honor aoMapIntensity. #28817 (@Mugen87)
Honor ambientOcclusion in basic, lambert, phong and toon. #28819, #28822 (@Mugen87)
Honor emissiveIntensity. #28924 (@Mugen87)
Add setupOutgoingLight(). #28941 (@Mugen87)
Nodes
Add missing export. #28760 (@RenaudRohlinger)
Fix serialization/deserialization. #28944, #28946 (@Mugen87)
ObjectLoader
Add missing call in parseAsync(). #28777 (@Mugen87)
PixelationNode
Add FX class for pixelation effects. #28802 (@cmhhelgeson)
PostProcessing
Introduce renderOutput(). #28781 (@sunag)
Add MSAA support. #28784 (@RenaudRohlinger)
Share context between RTT. #28811 (@sunag)
Auto-MRT. #28833 (@sunag)
Add missing dispose() methods in effects. #28892 (@Mugen87)
Honor pixel ratio in effects. #28895 (@Mugen87)
Cache linear depth and viewZ of depth textures in PassNode. #28922 (@cmhhelgeson)
Renderer
Move quad out of module scope. #28800 (@Mugen87)
Use output color space conversion only when rendering to screen. #28909 (@Mugen87)
RGBShiftNode
Clean up. #28764 (@Mugen87)
RTTNode
Introduce node.toTexture() and rtt(). #28773, #28778 (@sunag, @Mugen87)
ScriptableNode
Fix getCacheKey(). #28964 (@sunag)
Shaders
Improve packing. #28789 (@WestLangley)
TextureNode
Add biasNode. #28786, #28787, #28792 (@Mugen87, @sunag, @RenaudRohlinger)
Fix texture matrix reference. #28801 (@sunag)
Rename _matrixValue to _matrixUniform. #28809 (@sunag)
TransitionNode
Add FX class for scene transitions. #28847 (@cmhhelgeson)
TSL
Add matrix conversion. #28890 (@z4122)
Add missing types in wgslFn. #28928 (@sunag)
WebGLRenderer
Revert the removal of redundant clear in transmission pass. #28806 (@Mugen87)
Use warnOnce() for deprecation log. #28904 (@davcri)
Support GLBufferAttribute with InterleavedBufferAttribute. #28956 (@nkallen)
WebGLUniformsGroups
Fix buffer offset calculation. #28834 (@Mugen87)
WebGPUBindingUtils
Define sampleType for all data textures consistently. #28940 (@Mugen87)
WebGPURenderer
BatchMesh support for instanced rendering with sorting, frustum culling. #28753 (@RenaudRohlinger)
Fix individual bind group cache. #28790 (@sunag)
Extend max workgroups capabilities. #28846 (@RenaudRohlinger)
Fix calculation of instanceIndex in compute shaders. #28865 (@RenaudRohlinger)
Fix shadows on objects with receiveShadow=false. #28874 (@RenaudRohlinger)
Correct shadows on material rebuilding. #28889 (@aardgoose)
Fix edge case when video data is unavailable. #28894 (@aardgoose)
Remove deprecated Node.construct() method. #28902 (@aardgoose)
Introduce renderer.transparent and renderer.opaque. #28900 (@sunag)
Add enable Directive, enable extension support. #28615 (@cmhhelgeson)
Add background names. #28911 (@sunag)
Fix render target dispose and MRT. #28912 (@sunag)
Align integer attribute check of WebGL backend. #28918 (@Mugen87)
Instance mesh use binding group instead of attribute. #28726 (@z4122)
Add PCFShadowMap support. #28926 (@Mugen87, @sunag)
Support to dynamic light.castShadow. #28945 (@sunag)
Add PCFSoftShadowMap support. #28951 (@Mugen87, @sunag)
Documentation

Remove redundant definitions. #28860 (@Mugen87)
Expand aoMapIntensity description. #28917 (@donmccurdy)
Examples

Clean up. #28808, #28832, #28864, #28925, #28929, #28943 (@tomhsiao1260, @WestLangley, @Mugen87, @Methuselah96)
Add webgpu_refraction example. #28761, #28766 (@Mugen87, @RenaudRohlinger)
Restore look of particle snow demo. #28799 (@Mugen87)
Improve the slider in the wide gamut example. #28810 (@WestLangley)
Fix wrong color space in webgpu_equirectangular example. #28828 (@Mugen87)
Scroll to currently selected example in the sidebar. #28837 (@aardgoose)
Update exports in Addons. #28916 (@Methuselah96)
Add webgpu_tsl_galaxy example. #28955 (@brunosimon)
Addons

GLTFExporter

Set willReadFrequently to true when using Canvas 2d. #28893 (@myznikovgleb)
Remove unnecessary early return. #28938 (@POPOBE97)
SimplifyModifier

Fix missing import. #28763 (@yfunk)
SSAOPass

Fix debug output. #28762 (@Mugen87)
TextureUtils

Remove deprecated code. #28996 (@Mugen87)
Transpiler

Fix shader_toy example and update three/tsl import. #28788 (@sunag)
UltraHDRLoader

Add new loader for loading UltraHDR textures. #28825, #28845, #28932 (@mjurczyk, @Methuselah96)
VTKLoader

Add support for AppendedData. #28816 (@Mt-Youya)
Contributors
@nkallen
@sunag
@Methuselah96
@gkjohnson
@WestLangley
@donmccurdy
@brunosimon
@davcri
@POPOBE97
@mjurczyk
@Mugen87
@z4122
@yfunk
@RenaudRohlinger
@aardgoose
@satelllte
@linbingquan
@tomhsiao1260
@lanvada
@myznikovgleb
@Mt-Youya
@cmhhelgeson
nkallen, sunag, and 20 other contributors
Assets
2
93 people reacted
r166
Jul 2, 2024
@Mugen87 Mugen87
 r166
 1845f6c
r166
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r165--r166
https://github.com/mrdoob/three.js/milestone/79?closed=1

BatchedMesh
Add support for instanced rendering with sorting, frustum culling. #28456, #28462 (@gkjohnson)
Avoid primitive restart values in index array. #28641 (@donmccurdy)
Update references to BatchedMesh.maxGeometryCount. #28694 (@Methuselah96)
CompressedArrayTexture
Rename addLayerUpdates() to addLayerUpdate(). #28679 (@HunterLarco)
Support all texture formats in addLayerUpdate(). #28654 (@HunterLarco)
Light
Ensure target can be serialized/deserialized. #28696 (@Mugen87)
LightShadow
Add intensity. #28588 (@Mugen87, @WestLangley)
Material
Remove obsolete callbacks. #28702 (@Mugen87)
Object3D
Respect matrixWorldAutoUpdate in matrix update methods. #28533 (@CodyJasonBennett)
TextureUtils
Add contain(), cover() and fill(). #28713 (@Mugen87, @WestLangley, @abernier)
WebGLRenderer
Sort objects in clip space. #28474, #28571 (@eiriklegernaes)
Add missing parameters to copyTextureToTexture(). #28663 (@gkjohnson)
WebGLUniforms
Assign compareFunction lazily to retain tree-shaking. #28670 (@CodyJasonBennett)
WebXRManager
Add access to WebXR depth texture. #27695 (@cabanier)
Documentation

Fix broken links. #28536, #28590, #28715 (@Mugen87, @YasharSL)
Improve Chinese translation. #28550, #28561, #28576, #28619, #28621, #28622, #28626, #28625, #28634, #28643, #28657 (@appache163, @mmjinglin163, @ycw)
Improve WebGL compatibilty guide. #28630 (@Mugen87)
Improve GLTFExporter page. #28649 (@trusktr)
Improve Material page. #28750 (@satelllte)
Add page for TeapotGeometry. #28633, #28664 (@hongchristopher, @Mugen87)
Examples

Clean up. #28540 (@linbingquan)
Revert tween.js upgrade. #28554 (@Mugen87)
Remove broken iCCP chunks in some PNG files. #28564 (@chirsz-ever)
Add webgpu_tsl_interoperability example. #28379, #28706 (@cmhhelgeson, @Methuselah96)
Don't accumulate tiny translations in games_fps example. #28662 (@ycw)
Replace ./jsm/ in import statements with three/addon. #28724 (@chirsz-ever)
Fix webgpu_storage_buffer example. #28729 (@sunag)

FBXLoader

Support more texture formats. #28515 (@catalin-enache)
GLTFLoader

Use ImageBitmapLoader in Safari >= 17. #28560, #28712 (@paugit, @RenaudRohlinger)
GPUComputationRenderer

Make use of FullScreenQuad. #28637 (@Mugen87)
Node

Introduce updateAfter(). #28552 (@RenaudRohlinger)
Introduces cache hierarchy. #28585 (@sunag)
Add cache hierachy to StorageBufferNode. #28607 (@RenaudRohlinger)
Add SobelOperatorNode. #28733 (@Mugen87)
Revision linearDepth property in PassNode. #28737 (@sunag)
Add DepthOfFieldNode. #28740 (@Mugen87)
Fix setUsage() on non-InterleavedBuffer in BufferAttributeNode. #28742 (@RenaudRohlinger)
Add DotScreenNode and RGBShiftNode. #28755 (@Mugen87)
RenderTransitionPass

Simplify render(). #28555 (@Mugen87)
SSAOPass

Remove one copy pass. #28744 (@Mugen87)
TSL

Add transpose() function. #28539 (@aardgoose)
Fix label() usage in uniform(). #28548 (@sunag)
Fix float over float conversion. #28562 (@sunag)
Add Return expression. #28595 (@RenaudRohlinger)
Support int/uint in UniformsNode. #28666, #28667 (@RenaudRohlinger)
Respect types in WGSL layouts. #28669 (@RenaudRohlinger)
wgslFn added alias and revision. #28680, #28686, #28687 (@sunag, @cmhhelgeson)
Fix WGSL Functions using wrong type. #28690 (@RenaudRohlinger)
Improve tree shaking support. #28707 (@sunag)
Operator - Left to right associativity. #28709 (@sunag)
Bidirectional associative. #28710 (@sunag)
Update MaterialX library. #28711 (@sunag)
Support non-dynamic matrice update. #28716 (@RenaudRohlinger)
UniformsNode aligned TypedArray to format. #28723 (@RenaudRohlinger)
Depth nodes revision. #28720 (@sunag)
Improve range() size. #28745 (@sunag)
Fix analyze in varying(). #28746 (@sunag)
USDZLoader

Make parsing more spec-conformant. #28639 (@Mugen87)
Fix geometry and material parsing. #28647 (@Mugen87)
Support quads as triangles. #28648 (@Mugen87)
Throw error instead of warning. #28685 (@zaesur)
ViewHelper

Make label text and style configurable. #28688 (@puxiao)
WebGPURenderer

Clean up. #28717 (@RenaudRohlinger)
Cache the result of gl.getExtension() calls as intended. #28553 (@aardgoose)
Introduce PostProcessing.needsUpdate. #28583 (@sunag)
Remove redundant check for instance support. #28596 (@aardgoose)
Add support for NeutralToneMapping. #28609 (@Mugen87)
Int/Uint Support to StorageBufferNode in WebGLBackend. #28606 (@RenaudRohlinger)
RectAreaLight support. #28580 (@aardgoose)
Allow using StorageBuffer directly as attribute in nodes. #28620 (@RenaudRohlinger)
Fix Storage Buffer fallback in WebGLBackend. #28644 (@RenaudRohlinger)
Override alpha channel to 1 for opaque materials. #28646 (@RenaudRohlinger)
Enhance GLSL Error in WebGLBackend. #28594 (@RenaudRohlinger)
Add missing parameters to copyTextureToTexture() in WebGLBackend. #28676 (@sunag)
Introduce biquadraticTexture filtering. #28673 (@sunag)
Revision texture filtering and rain example. #28682 (@sunag)
Remove .isInstancedMesh needs. #28683 (@sunag)
Fix uniform update tests. #28698 (@sunag)
Update attribute only when needed. #28701 (@RenaudRohlinger)
Optimize interleaved buffer update. #28704 (@z4122)
Introduce Bind Groups. #28705 (@sunag)
Fix fog=false and snow example. #28718 (@sunag)
Fix StorageBuffer fallback in WebGLBackend. #28722 (@RenaudRohlinger)
Bind groups cache per renderer. #28730 (@sunag)
Improve performances for trackTimestamp in WebGPU. #28741 (@sunag)
Read/Write only Storage Buffer creation. #28435 (@cmhhelgeson)
Fix Light+NormalMaterial. #28747 (@sunag)
Improve performance tracking logic for better accuracy. #28748 (@RenaudRohlinger)
Editor

Alerts if invalid material is found when rendering image in REALISTIC. #28518 (@ycw)
Update three-gpu-pathtracer to 0.0.23. #28587 (@ycw)
Add shadow intensity support. #28597, #28604 (@Mugen87, @ycw)
Fixed warning message typo in sw.js. #28603 (@ycw)
Introduce SetShadowValueCommand. #28608, #28616 (@Mugen87, @ycw)
Fix UI of geometry generators when undo/redo. #28610 (@Mugen87)
Dispose object's helper when removing helper. #28614 (@ycw)
Fixed wrong UI element for "Cap Seg". #28612 (@ycw)
Sync VertexNormalHelper with geometry. #28613 (@ycw)
Remove <!-- includes --> replacement code when publish app. #28627 (@ycw)
Refresh geometry UI only if needed. #28624 (@ycw)
Fix undo/redo of points. #28677 (@Mugen87)
Remove reference to targetInverse. #28721 (@Mugen87)
Contributors
@abernier
@trusktr
@sunag
@Methuselah96
@gkjohnson
@WestLangley
@ycw
@cabanier
@donmccurdy
@paugit
@HunterLarco
@puxiao
@catalin-enache
@Mugen87
@z4122
@RenaudRohlinger
@aardgoose
@satelllte
@CodyJasonBennett
@linbingquan
@zaesur
@appache163
@chirsz-ever
@cmhhelgeson
@mmjinglin163
@YasharSL
@hongchristopher
@eiriklegernaes
abernier, trusktr, and 26 other contributors
Assets
2
58 people reacted
r165
May 31, 2024
@Mugen87 Mugen87
 r165
 134ff88
r165
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r164--r165
https://github.com/mrdoob/three.js/milestone/78?closed=1

Global
Add eslint to renovate bot's denylist. #28356 (@donmccurdy)
BatchedMesh
Add getColorAt() and setColorAt(). #28255, #28417, #28416 (@Kikedao, @aardgoose, @gkjohnson)
Fix radix sort stability. #28401 (@gkjohnson)
DepthTexture
Use ES6 default parameters. #28367 (@linbingquan)
Update depth + stencil textures to work with multi sample RTT, make formats consistent. #28460 (@gkjohnson)
FileLoader
Make sure all network errors are catched in load(). #28216 (@ycw)
KeyframeTrack
Improve docs and subtype ctors. #28288 (@trusktr)
LoaderUtils
Deprecate decodeText(). #28278 (@ycw)
Raycaster
Add ability to stop propagation. #27709, #28520 (@AlaricBaraou, @mrdoob)
Texture
Add layerUpdates in array textures. #27972 (@HunterLarco)
WebGLExtensions
Use warnOnce() to report unsupported extensions. #28242 (@vanruesc)
WebGLRenderer
Add readRenderTargetPixelsAsync(). #28291 (@gkjohnson)
Enable subframe upload in copyTextureToTexture(), align API to 3d version. #28281 (@gkjohnson)
Add initRenderTarget(). #28285, #28308 (@gkjohnson)
Simplify morph target code. #28388 (@Mugen87)
Fix incorrect background color space when setting Scene.background to color. #28434, #28447 (@gkjohnson, @Mugen87)
Ensure correct clear after transmission. #28445, #28446 (@Mugen87)
Remove deprecated useLegacyLights. #28482 (@aardgoose)
Fix WebXR depth sensing. #28530 (@cabanier)
Documentation

Improve SceneUtils page. #28234 (@Mugen87)
Improve Creating a scene guide. #28269 (@Mugen87)
Improve InstancedMesh page. #28415 (@finnbear)
Improve WebGLRenderer page. #28307, #28478 (@Mugen87, @sundaramseth)
Add EdgeSplitModifier page. #28516 (@JaimeTorrealba)
Add Sky page. #28529 (@JaimeTorrealba)
Improve Chinese translation. #28528 (@leedom92)
Examples

Clean up. #28419, #28476 (@Methuselah96)
Remove unused render pass in examples/webgpu_multiple_rendertargets_readback example. #28219 (@aardgoose)
More usage of setAnimationLoop(). #28236, #28241, #28250, #28257 (@Mugen87)
Update dependencies in webgl_renderer_pathtracer example. #28233, #28279 (@gkjohnson)
Fix WebGPU logarithmic depth buffer demo. #28249 (@Mugen87)
Remove need for manually assigning Line2 material resolution. #28343 (@gkjohnson)
Upgrade tween.module.js to 23.1.2. #28391 (@linbingquan)
Sort webgpu_* alphabetically and renamed webgl2_* to webgl_*. 1603f76 (@mrdoob)
Improve webgpu_lights_custom example. f0f0e19 (@mrdoob)

BufferGeometryUtils

Fix mergeVertices() to handle morph attributes. #28441 (@catalin-enache)
CSS2DRenderer

Ensure Object3D.visible is correctly evaluated in object hierarchies. #28293, #28330, #28393 (@lafflan)
CSS3DRenderer

Ensure Object3D.visible is correctly evaluated in object hierarchies. #28293, #28393 (@lafflan)
CurveModifier

Use LinearFilter for spline texture. #28375 (@manthrax)
Switch to half float. #28377 (@Mugen87)
DRACOLoader

Fix "onError doesn't propagate" when parsing file. #28383 (@ycw)
FBXLoader

Fixed morph attributes to match base geometry length. #28397 (@catalin-enache)
GLTFLoader

Assign extras to texture. #28226 (@harrycollin)
GPUStatsPanel

Remove the query upon completion. #28428 (@Nmzik)
LDrawLoader:

Accept onError callback in parse(). #28382 (@ycw)
MMDLoader

Detect model extension from file content. #28266 (@YusakuNo1)
NodeBuilder

Clean up. #28506, #28508(@Methuselah96)
RenderPass

Make the render background get the correct alpha. #28459 (@zhaocaho)
SortUtils

Fix termination condition & enforce unsigned value. #28411 (@sciecode)
TransformControls

Make events more coherent. #28256 (@s-rigaud)
TSL

Adding toType() conversion. #28344 (@sunag)
AttributeNode .defaultNode as defaultValue. #28406 (@sunag)
VaryingNode support for setup(). #28407 (@sunag)
Improve tree shaking using TSL in node classes. #28408, #28410, #28422, #28510, #28511 (@sunag)
Fix tslFn() output type called before build. #28409 (@sunag)
Introduce modelWorldMatrixInverse. #28433 (@sunag)
Node - Introduce getElementType(). #28437 (@sunag)
Fix Math/Operators fail generate cache with same node. #28502 (@sunag)
Introduce .toGlobal. #28503 (@sunag)
Fix twice flow node in VaryingNode. #28504 (@sunag)
Analyze lights and auto generate cache. #28509 (@sunag)
USDZExporter

Make including anchoring properties optional. #28363 (@vincentfretin)
ViewHelper

Simplified and prettified. #28312 (@mrdoob)
WebGPURenderer

Implement displacement map for materials. #28246 (@aardgoose)
Add MeshMatcapNodeMaterial. #28259, #28274 (@aardgoose, @sunag)
Update sampler bindings on texture change. #28268 (@aardgoose)
Add MeshToonNodeMaterial. #28235 (@aardgoose)
Don't share normalViewMatrix between render passes. #28283 (@aardgoose)
Add copyTextureToTexture() subframe upload and new API. #28315 (@RenaudRohlinger)
Update copyFramebufferToTexture() function signature. #28329 (@RenaudRohlinger)
NodeMaterial extends Material. #28313 (@sunag)
Export texturePass node. #28359 (@RenaudRohlinger)
Update viewport node on RENDER. #28370 (@aardgoose)
Add temporary fix for texture binding. #28402 (@RenaudRohlinger)
Fix tone mapping in AfterImageNode. #28442 (@RenaudRohlinger)
Introduce dispersion. #28439 (@sunag)
Support using 3d textures in shaders with texture3d() and add VolumeNodeMaterial and examples. #28418 (@aardgoose)
Fix shadow layers. #28451 (@sunag)
Remove deprecated method getArrayBuffer(). #28481 (@aardgoose)
Export texture3D(). #28484 (@RenaudRohlinger)
Handle more internal formats for textures. #28483 (@RenaudRohlinger)
Fix custom blending. #28490 (@RenaudRohlinger)
Clean up ChainMap. #28492 (@Methuselah96)
Clean up Uniform. #28500 (@Methuselah96)
Clean up Pipelines. #28495 (@Methuselah96)
Avoid object creation in PassNode.updateBefore(). #28505 (@aardgoose)
Fix clearcoatRoughness. #28507 (@sunag)
Fix rendering to depth textures with multiple color attachments. #28523 (@aardgoose)
Apply color space/tone mapping if required in clear(). #28521 (@aardgoose)
Read only and read/write storage textures. #28455 (@cmhhelgeson)
Test

Fix E2E tests. #28323, #28403 (@Mugen87)
Editor

Update path tracer to latest version. #28239, #28280 (@gkjohnson, @ycw)
Use precise transaction mode. #28243 (@ycw)
Fix viewport penetrates tabbed panel issue. #28244 (@ycw)
Fix unreadable text in viewport. #28253 (@ycw)
Fix ghost background and environment issue in a New-ed app. #28251 (@ycw)
Fix outliner's low contrast issue in dark theme. #28248 (@ycw)
Fix units ignore plural rules issue. #28245 (@ycw)
Initialize UIs in user preferred language on the first run. #28254 (@ycw)
Fix ESlint problems. #28261 (@ycw)
Fix non-localized prompt messages. #28260 (@ycw)
Not pollute Number's prototype. #28262 (@ycw)
Add dedicated .eslintrc.json. #28271 (@ycw)
Fix type in SetMaterialVectorCommand. #28276 (@ycw)
Use FullScreenQuad for UITexture. #28273 (@linbingquan)
Fix non-localized history entries. #28275 (@ycw)
Fix object changes out-of-sync with outliner options. #28270 (@ycw)
Fix ghost viewport camera. #28277 (@ycw)
Fix viewport camera selector out of sync. #28297 (@ycw)
Set cursor to not-allowed for inactive menubar options. #28298 (@ycw)
Fixed missing unit in background rotation control. #28299 (@ycw)
Tidy up, no keyCode, createEvent and substr. #28304, #28305, #28303 (@ycw)
Fix uncaught exception with invalid environment/background setting. #28300 (@ycw)
Fix camera name is always 'Camera' when recovering from indexedDB. #28309 (@ycw)
Added submenu navigation. #28311, #28316, #28325, #28352, #28384, 9f81b72, cc9a249, c857c1e, cf29a58, 3468145, 65c4c27, c5ae348, b2e1389, 97fcd3c (@ycw, @mrdoob)
Fix assets lost when importing zipped OBJ/MTL. #28292 (@ycw)
Fix gizmo not update when switching local/global space. #28317 (@ycw)
Fix selected object unselected when recovering. #28318 (@ycw)
Hide irrelevant tabs for better UX. #28287 (@ycw)
Fix Undo/Redo are both active when history is empty. #28332 (@ycw)
Fixed missing export of SetMaterialRangeCommand. #28338 (@ycw)
Set filename for SVG files. #28340, #28368 (@linbingquan, @ycw)
Fix camera UUID lost when recovering. #28337 (@ycw)
Fix TODO: Bind lexical this. #28357 (@ycw)
Fix persistent history. #28361, #28405 (@ycw, @Mugen87)
Export JSON = Download. #28221 (@ycw)
Remove useless service worker asset. #28371 (@linbingquan)
Remove useless question mark. #28374 (@linbingquan)
Fix Sidebar.Geometry.ExtrudeGeometry.js. #28373 (@linbingquan)
Added Save and Open. #28351 (@ycw)
Avoid SetSceneCommnd when importing file. #28339 (@ycw)
Visualize the resizer. #28264 (@ycw)
Fix wrong camera aspect ratio when window resized for REALISTIC shading. #28412 (@ycw)
Fix script editor title out-of-sync. #28413 (@ycw)
Submenu title should ignore active state. #28424 (@ycw)
Fix unhandled material array when ...
Read more
Contributors
@mrdoob
@vincentfretin
@trusktr
@manthrax
@sunag
@Nmzik
@Methuselah96
@gkjohnson
@ycw
@cabanier
@Kikedao
@donmccurdy
@HunterLarco
@sciecode
@YusakuNo1
@catalin-enache
@AlaricBaraou
@vanruesc
@lafflan
@harrycollin
@Mugen87
@RenaudRohlinger
@aardgoose
@finnbear
@linbingquan
@leedom92
@s-rigaud
@sundaramseth
@zhaocaho
@cmhhelgeson
@JaimeTorrealba
mrdoob, vincentfretin, and 29 other contributors
Assets
2
51 people reacted
r164
Apr 26, 2024
@Mugen87 Mugen87
 r164
 a2e9ee8
r164
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r163--r164
https://github.com/mrdoob/three.js/milestone/77?closed=1

Global
Replace unpkg with jsdelivr as CDN. #28006 (@0b5vr)
Remove deprecated code. #28068 (@Mugen87)
BatchedMesh
Add getInstanceCount()/setInstanceCount() methods for instanced multi-draw. #28103 (@CodyJasonBennett)
FileLoader
Evaluate X-File-Size header before Content-Length. #28169 (@Mugen87)
Line
Honor last segment of LineLoop in raycast(). #28114 (@zoeeer)
MeshPhysicalMaterial
Add dispersion. #28051, #28057, #28058 (@Mugen87)
PMREMGenerator
Make blur order consistent. #28166 (@elalish)
RenderTarget
Add resolveStencilBuffer. #28096 (@Mugen87)
Add resolveDepthBuffer. #28170 (@Mugen87)
WebGLBackground
Split adding to render list and clearing of buffers. #28118 (@mrxz)
WebGLCapabilities
Add textureTypeReadable() and textureFormatReadable(). #28087 (@sguimmara)
WebGLRenderer
Use ETC2 for ETC1 textures. #28021 (@Mugen87)
Clean up tone mapping shaders. #28084 (@WestLangley)
Let transmissionRenderTarget size match relevant viewport size. #28088 (@mrxz)
Prerender transmission pass(es). #28097 (@mrxz, @cabanier)
Fix global clipping planes with nested render calls. #28120 (@Mugen87)
Discard depth after rendering to transmissionRenderTarget. #28132 (@mrxz)
copyTextureToTexture3D() depth fix and exclusive approach. #28154 (@RenaudRohlinger)
Simplify getContext(). #28186 (@vitch)
Don't support double-sided, transmissive objects with WEBGL_multisampled_render_to_texture. #28196 (@Mugen87)
WebGLShadowMap
Clean up. #28194 (@linbingquan)
WebGLTextures
Fix gl.invalidateFramebuffer() call. #28139 (@Mugen87)
Simplify updateMultisampleRenderTarget(). #28141 (@Mugen87)
Documentation

Improve Libraries and Plugins guide. #28077, #28085 (@atul-mourya, @Mugen87)
Improve Post-Processing guide. #28168 (@atul-mourya)
Improve Object3D page. #28145 (@Mugen87)
Improve Plane page. #28153 (@Mugen87)
Improve WebGLRendererTarget page. #28112 (@Mugen87)
Improve Chinese translation. #28040, #28159 (@moshuying, @lreebom)
Improve Korean translation. #28090, #28123 (@eunjios, @kdby-io)
Remove THREE prefix from several addon uses. #28105 (@0b5vr)
Manual

Improve Chinese translation. #28076 (@HonorableLeon)
Examples

Clean up. #28121, #28213 (@linbingquan)
Remove lensflares from VR sandbox demo. #28110 (@Mugen87)
Added Jolt physics example. #28023, 0adce30 (@mrdoob, @ycw, @Mugen87)
Use FullScreenQuad for webgl_postprocessing_crossfade example. #28171 (@linbingquan)
Add resize event listener for webgl_postprocessing_crossfade example. #28172 (@linbingquan)
Fix monaco-editor. #28201 (@sunag)
Fix webgpu_loader_materialx example. 7c449d8 (@mrdoob)
Add webgpu_multiple_rendertargets_readback example. #28211 (@Spiri0, @sunag)

CCDIKSolver

Allow specifying sphere size in createHelper(). #28147 (@Psychpsyo)
EXRLoader

Implement single tiled-image support. #28033 (@sciecode)
GLTFExporter

Fix missing clearcoat normal map scale. #28099 (@Mugen87)
Include three.js version in generator string. #28137, 28222 (@donmccurdy, @RemusMar)
KTX2Loader

Remove RGB_S3TC_DXT1_Format usage. #28069 (@Mugen87)
Line2NodeMaterial

Simplify extension. #28160 (@aardgoose)
LWOLoader

Fix coordinate system conversion. #28029 (@WORMSS)
MeshGouraudMaterial

Remove unused lightmap_fragment chunk. #28056 (@pailhead)
NodeMaterial

Clean up. #28185 (@linbingquan)
Remove WebGLNodeBuilder. #28167, #28173 (@sunag, @aardgoose)
Octree

Add layers property for filtering objects. #28116 (@RemusMar)
OculusHandModel

Pass onLoad callback constructors. #28074 (@ferminLR)
RenderTransitionPass

Add new class for transition effects. #28174, #28207 (@linbingquan)
SceneUtils

Add generator-based traversal methods. #28053 (@HoloTheDrunk)
TSL

Introduce .onReference(). #28104 (@sunag)
USDZExporter

Rename parse() to parseAsync(). #28049 (@mjurczyk)
VRMLLoader

Make sure rotation axis is normalized. #28162 (@vorth)
WebGPURenderer

Add batch texture to cacheKey. #28039 (@RenaudRohlinger)
Add missing Z axis to viewportCoordinate. #28041 (@RenaudRohlinger)
Forward depthNode to shadows. #28042 (@RenaudRohlinger)
Apply setupDepth even if fragmentNode isn't null. #28043 (@RenaudRohlinger)
Fix viewZToPerspectiveDepth. #28045 (@RenaudRohlinger)
Add textureGrad support. #28048 (@RenaudRohlinger)
Add support for multisampling in copyFramebufferToTexture(). #28054 (@sunag)
Add aoNode to NodeMaterial. #28061 (@RenaudRohlinger)
Fix faceDirection in WebGLBackend if used BackSide. #28064 (@sunag)
Introduce compute geometry. #28072 (@sunag)
Transmission - Backdrop 3/3. #27880 (@sunag)
Fix specularF90 of MeshStandardMaterial. #28138 (@sunag)
Fix receiveShadow and introduce shadowPositionNode. #28146 (@RenaudRohlinger)
Fix calculation of array buffer size copying texture to buffer. #28161 (@aardgoose)
Fix group draw range. #28163 (@sunag)
Added lightMap support #28164 (@sunag)
Use textureGrad for PMREMs. #28181 (@sunag)
Support specularColorMap. #28155 (@susiwen8)
Allows the device to be created externally. #28192 (@chirsz-ever)
Fix D_BlinnPhong. #28199 (@susiwen8)
Add ShadowMaterial support. #28200 (@sunag)
Allow specifying texture index for MRT in readRenderTargetPixelsAsync(). #28197 (@Spiri0)
Remove unnecessary use of GPUAdapter. #28217 (@sunag, @chirsz-ever)
Wait for device initialization in hasFeatureAsync(). #28218 (@sunag)
XRHandModelFactory

Pass onLoad callback constructors. #28074 (@ferminLR)
Node Editor

Clean up. #28095 (@sunag)
Fix animation loop reference. #28093 (@sunag)
Fix NodePrototypes being available across load/save-cycles. #28030 (@abc013)
Revision mat*/bool color and json matrix* types. #28094 (@sunag)
Implement a split screen. #27784 (@abc013)
Use devicePixelRatio. 5cfc5db (@mrdoob)
Fix PreviewEditor. #28223 (@sunag)
Editor

Clean up. #28183 (@linbingquan)
Make IOR configurable. #28028 (@Mugen87)
Remove IFC support. #28108 (@harryhjsh)
Clean up grid code and improve colors. cd38537 (@mrdoob)
Use importmap in app/index.html. #28195 (@linbingquan)
Fix glTF assets with external KTX2 textures. #28206 (@Mugen87)
Contributors
@vitch
@mrdoob
@sunag
@WestLangley
@ycw
@WORMSS
@cabanier
@vorth
@elalish
@donmccurdy
@sciecode
@pailhead
@zoeeer
@sguimmara
@ferminLR
@0b5vr
@mrxz
@mjurczyk
@kdby-io
@lreebom
@RemusMar
@Mugen87
@RenaudRohlinger
@atul-mourya
@aardgoose
@susiwen8
@abc013
@CodyJasonBennett
@linbingquan
@chirsz-ever
@moshuying
@harryhjsh
@HoloTheDrunk
@Psychpsyo
@Spiri0
@eunjios
@HonorableLeon
vitch, mrdoob, and 35 other contributors
Assets
2
64 people reacted
r163
Mar 29, 2024
@Mugen87 Mugen87
 r163
 2ff77e4
r163
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r162--r163
https://github.com/mrdoob/three.js/milestone/76?closed=1

Global
Replace the CDN unpkg with jsdelivr. #28006 (@0b5vr)
AnimationClip
Add remaining default constructor parameters. #27956 (@trusktr)
BatchedMesh
Make use of update ranges. #27981 (@marwie)
Fix exception when using geometry with interleaved buffers. #27978 @marwie)
Fix typo in comment. #28005 (@symphony2014)
InstancedMesh
Add clone and dispose support for morphTexture. #27952 (@RenaudRohlinger)
Object3D
Fix events in attach(). #27917 (@Mugen87, @ycw)
PMREMGenerator
Fix usage in XR. #27924 (@Mugen87)
PointLight
Perform equivalent frustum test in getPointShadow() like in getShadow(). #27922 (@Mugen87)
Scene
Introduce environmentIntensity. #27903 (@WestLangley)
ShaderLib
Clean up. #27936 (@WestLangley)
Spherical
Move import, improve docs. #27848 (@davcri)
Texture
Introduce pmremVersion. #27963 (@sunag)
UniformsUtils
Check for XR render target in getUnlitUniformColorSpace(). #27869 (@mrxz)
WebGLProgram
Fix sampler2DArray precision qualifier. #27854 (@Mugen87)
WebGLRenderer
Remove WebGL 1 support. #27836, #27853, #27855, #27969 (@Mugen87)
Check for EXT_color_buffer_float for transmission. #27761 (@susiwen8)
Fix transmission with nested render calls. #27886 (@Mugen87)
Set stencil to false by default. #27900, #27908 (@Mugen87, @RenaudRohlinger)
Enable stencil with transmission. #27921 (@Mugen87)
Update Neutral tone mapper. #27925 (@elalish)
Add support for WEBGL_render_shared_exponent. #27992 (@Mugen87)
Documentation

Improve AnimationMixer page. #27914 (@trusktr)
Improve BatchedMesh page. #28004 (@marwie)
Improve InstancedMesh page. #27946 (@seantai)
Improve Material page. #27923 (@atul-mourya)
Improve Chinese translation. #28003 (@moshuying)
Manual

Fix GPU picking demo. #27866 (@Mugen87)
Improve post processing page. #27884 (@SADYX)
Fix links in Chinese translation. #27966, #27991 (@angelscat, @SADYX)
Remove 3D LUT guide. #27977 (@Mugen87)
Examples

Clean up. #27961, #27975, #27997 (@Mugen87, @Methuselah96)
Remove WebGL 1 related code. #27856, #27858, #27860, #27941, #27974, #27983 (@Mugen87, @Methuselah96, @WestLangley)
Correction to texture colorspace in webgpu_parallax_uv example. #27874 (@donmccurdy)
Update fflate. #27883 (@Methuselah96)
Fix translation snap unit in misc_controls_transform. #27959 (@Mugen87)
Some revision of WebGPU examples. #28011 (@sunag)
Simplified webgl_loader_texture_hdrjpg example. 156cb35 (@mrdoob)
Improved physics_rapier_instancing example. 8416704 (@mrdoob)
Fix warning in webgpu_multiple_rendertargets example. #28015 (@sunag)
Using pmremTexture() instead of cubeTexture() in WebGPU examples. #27829, #27951 (@sunag, @RenaudRohlinger)

3MFLoader

Throw error on missing rels. #27955 (@nmattia)
EXRLoader

Implement line-order & mixed channel support. #27982 (@sciecode)
GLTFExporter

Allow OffscreenCanvas as image source. #27872 (@strunkie30)
Missing required padding on integer vertex attributes. #27064 (@grzesiekmq, @takahirox)
GLTFLoader

Compute world matrices before calling onLoad(). #27877 (@Mugen87)
HTMLMesh

Do not render the script tag. #27953 (@Elettrotecnica)
LUTPass

Remove redundant precision qualifier. #27945 (@Mugen87)
Node

Introduce needsUpdate=true. #27904 (@sunag)
Introduce onUpdate callbacks. #27964 (@sunag)
Rename setReference() to updateReference() and use reference in renderMap/frameMap. #28010 (@sunag)
NodeMaterial

Force unsigned float in basic output. #27915 (@sunag)
Renderer

Move await methods to renderAsync(). #27939 (@RenaudRohlinger)
RenderObject

Ignore private properties in getMaterialCacheKey().. #27995 (@sunag)
ShaderNode

Fix cacheMaps.int to cacheMaps.ints. #27911 (@susiwen8)
TextGeometry

Rename height to depth. #27949 (@zz85)
TextureNode

Introduce referenceNode. #27986 (@sunag)
TextureUtils

Fix typo frustrum to frustum. #27970 (@RenaudRohlinger)
TransformControls

Fix updateMatrixWorld() override. #27960 (@Mugen87)
USDZExporter

Add support for vertex colors. #27943 (@Bigguysahaj)
WebGPURenderer

Add PMREM support. #27829, #27951 (@sunag, @RenaudRohlinger)
QuadMesh extended from Mesh. #27875 (@sunag)
Add Timestamp Queries WebGL fallback support. #27870 (@RenaudRohlinger)
Add copyTextureToTexture() support. #27888 (@RenaudRohlinger)
Use renderAsync() as fallback. #27894 (@sunag)
Improve Infos logic. #27889, #27994 (@RenaudRohlinger)
Apply fog before tonemapping and encoding. #27850 (@sunag)
Support Scene.backgroundIntensity. #27918 (@susiwen8)
Supports instanced color and morph target via InstancedMesh. #27928 (@RenaudRohlinger)
Improve support int/uint textures. #27932 (@sunag)
Support BatchedMesh. #27937 (@RenaudRohlinger)
Apply batching matrice before instancing and expand multiDraw support. #27950 (@RenaudRohlinger)
Sync Scene.environmentIntensity. #27958 (@susiwen8)
Reuse meshes in PMREMGenerator and pmremVersion logic. #27988 (@sunag)
Add (u)int16 Support. #28008, #28009 (@RenaudRohlinger, @sunag)
Node Editor

Fix connection lengths and let them be based on node input/output types. #27891, #27998 (@abc013)
Editor

Clean up. #27881 (@Mugen87)
Update path tracer environment and background selectively. #27847 (@gkjohnson)
Fixed pathtracer background blurriness. #27852 (@mrdoob)
Geometry, material and object export json in UTF-8. #27938, c96c6bd (@ycw, @mrdoob)
Fix center command. #27940 (@Mugen87)
Use more three/addons/* alias. #27967 (@Kalinundefined)
Add Japanese translation. #27976 (@Hashory)
Contributors
@mrdoob
@trusktr
@zz85
@sunag
@Methuselah96
@gkjohnson
@WestLangley
@ycw
@angelscat
@elalish
@donmccurdy
@strunkie30
@Elettrotecnica
@sciecode
@marwie
@symphony2014
@davcri
@nmattia
@takahirox
@0b5vr
@mrxz
@grzesiekmq
@Mugen87
@KalinZhang
@RenaudRohlinger
@atul-mourya
@susiwen8
@abc013
@SADYX
@moshuying
@Bigguysahaj
@Hashory
@seantai
mrdoob, trusktr, and 31 other contributors
Assets
2
52 people reacted
r162
Feb 29, 2024
@Mugen87 Mugen87
 r162
 ef80ac7
r162
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r161--r162
https://github.com/mrdoob/three.js/milestone/75?closed=1

Global
Remove deprecated code. #27656 (@Mugen87)
BufferGeometry
Remove outdated advice from error message. #27824 (@Mugen87)
Use dedicated BufferAttribute API in computeTangents(). #27825 (@Mugen87)
EllipseCurve
Use ES6 default parameters in getPoint(). #27677 (@linbingquan)
Float64BufferAttribute
Remove class. #27807 (@Mugen87)
InstancedMesh
Add support for morph targets. #27669, #27704 (@wizgrav)
Material
Fix emissiveIntensity not persisting. #27769 (@connorgmeehan)
Object3D
Add childadded and childremoved events. #16934, #27754 (@gkjohnson)
PMREMGenerator
Clarify image size limitations. #27764 (@WestLangley)
Quaternion
Correct random(). #27724 (@WestLangley)
​​Raycaster
Added setFromXRController(). #27801 (@mrdoob)
Improve readability. 71c1f51 (@mrdoob)
RenderTarget
Add count option for MRT. Deprecate WebGLMultipleRenderTargets. #26427 (@CodyJasonBennett)
ShaderChunk
Clean up. #27671 (@CodyJasonBennett)
SpotLightHelper
Fix offset when adjusting the scene / parent position. #27487 (@gkjohnson)
Vector3
Correct randomDirection(). #27725 (@WestLangley)
WebGLRenderer
Remove unnecessary __hasExternalTextures check. #27684 (@susiwen8)
Change scissor, viewport functions to use round() instead of floor(). #27703 (@gkjohnson)
Add support for Khronos Neutral Tone Mapping. #27668, #27717 (@elalish, @Mugen87)
Fixed compressed partial update on texture3D. #27771 (@RenaudRohlinger)
Add support for rotating env maps. #27758, #27785, #27787 (@Mugen87, @WestLangley)
WebGLState
Check WEBGL_draw_buffers extension before calling drawBuffersWEBGL(). #27693 (@susiwen8)
WebGLTextures
Ensure RGIntegerFormat is supported in getInternalFormat(). #27688 (@Aloalo)
More flexible image dimensions computation. #27810 (@Mugen87)
Documentation

Improve GLTFLoader page. #27676, #27678 (@aardvarkk, @Mugen87)
Improve GridHelper page. #27817, #27830 (@trusktr, @Mugen87)
Improve Matrix Transformations guide. #27714 (@jo-chemla)
Improve MeshPhysicalMaterial page. #27740 (@Mugen87)
Improve Object3D page. #27755 (@Mugen87)
Improve Chinese translations. #27657, #27813 (@puxiao)
Better explain bounding volumes. #27744 (@Mugen87, @WestLangley)
Manual

Improve Chinese translation. #27675, #27685 (@nmsn)
Examples

Clean up. #27711, #27795 (@Mugen87, @Methuselah96)
Remove unnecessary clear() in webgl_camera example. #27665 (@WestLangley)
Update tween.js. #27670 (@Methuselah96)
Fix spot light distance in webgl_lights_spotlight example. #27721 (@Mugen87)
Update import map dependency versions. #27800 (@gkjohnson)
Add eye rotation to webgl_morphtargets_webcam example. #27781 (@vis-prime)
Add webxr_xr_controls_transform example. #27845 (@mrdoob)

3DMLoader

Updating rhino3dm to 8.4.0. #27833 (@fraguada)
BlendModeNode

Add layout and fix if used with textures. #27738 (@sunag)
CondNode

Fix duplicate conditional. #27828 (@sunag)
DragControls

Add rotate mode. #27689 (@lewibs)
Add support for multiple groups. #27791, #27822 (@narenjoriona, @Mugen87)
GLTFExporter

Better error handling when using invalid image data. #27700 (@Mugen87)
InteractiveGroup

Refactor API. 791ed5a (@mrdoob)
MorphNode

Fix loop performance #27707 (@sunag)
Node

Add increaseUsage(). #27672 (@sunag)
Fix tangentView and move TBNViewMatrix to AccessorsUtils. #27696 (@sunag)
Remove ArrayUniformNode. #27705 (@sunag)
OrbitControls

Add missing epsilon to change check. #27620 (@jteppinette)
Handle duplicated pointerId. #27748 (@sciecode)
Ensure interceptControlDown() listener is removed in dispose(). #27778 (@IvanLi-CN)
Fix zoom-changed detection. #27834 (@sciecode)
ProgressiveLightMap

Fix uv regression. #27692 (@Mugen87)
SkeletonUtils

Fix retargetClip() duration and last frame handling. #27653 (@AlaricBaraou)
StorageArrayElementNode

Add new class. #27673 (@sunag)
StorageInstancedBufferAttribute

Clean up. #27736 (@sunag)
TSL

Add uniforms syntax. #27706 (@sunag)
return, Continue, Break - Part 1. #27726 (@sunag)
Add parallaxUV syntax. #27739 (@sunag)
Support for split assignment. #27796, #27797 (@sunag)
Fix duplicate assignments. #27798 (@sunag)
Add all, any and equals syntax. #27821 (@sunag)
Fix tslFn generate in isolated cache. #27844 (@sunag)
VOXLoader

Improve version error message. #27812 (@Mugen87)
VRMLLoader

Fix transparency settings for lines and points. #27841 (@Mugen87)
WebGPURenderer

Support reading external elements in the WebGL Backend. #27661 (@RenaudRohlinger)
Fix vec2 and vec3 for storageObject in StorageBufferNode. #27697 (@RenaudRohlinger)
Fix attribute data getting reset when using vec3 in WebGPU. #27708 (@RenaudRohlinger)
Support clipping. #27691 (@aardgoose)
Add support for non-instanced meshes to StorageBuffer. #27712 (@RenaudRohlinger)
Fix isStorageInstancedBufferAttribute usage. #27737 (@sunag)
Fix update attribute in WebGL Backend. #27751 (@RenaudRohlinger)
Better skinning performance. #27753 (@sunag)
Fix flipY Data*Texture. #27815 (@sunag)
getTextureLevel() of background should multiply maxMipLevel. #27820 (@susiwen8)
Fix call clear() before rendering. #27835 (@sunag)
Define setAnimationLoop() as default in examples. #27839 (@sunag)
Added sync render()/clear(). #27840 (@sunag)
WebXR

Don't request hand-tracking feature by default. #27699, #27715 (@Mugen87)
WGLSLNodeBuilder

Fix equals(). #27826 (@sunag)
XRControllerModelFactory

Add setPath().#27816 (@ferminLR)
Node Editor

Fix Car WebGL example. #27757 (@abc013)
Add more hotkeys. #27762 (@abc013)
Editor

Clean up. ec25730, f933950, 7847e6b (@mrdoob)
Fully migrate EditorControls to Pointer Events. #27745, #27749 (@Mugen87)
Remove VR code from App.js. #27772 (@mrdoob)
Use WebXR's offerSession(). when available. #27773 (@mrdoob)
Unify app Config/Play/Publish into a single panel in SideBar. #27775 (@mrdoob)
Render video in a popup. #27776 (@mrdoob)
signals.transformModeChanged calls render() now. #27777 (@linbingquan)
Update realistic viewport packages. #27780 (@gkjohnson)
Add background rotation support. #27790 (@mrdoob)
Improve XR mode. #27802, 0bf3908, 6b50ba4 (@mrdoob)
Add cache to UITexture. 74d7dc8 (@mrdoob)
Move menubar/edit/clear_history to sidebar/history/clear. 8a321b5 (@mrdoob)
Move export Geometry/Object/Scene to Sidebar. 109c87f (@mrdoob)
Increase sidebar panel width from 300px to 350px. ba3e2fc (@mrdoob)
Improve video render UX on mobile. 2315ae8 (@mrdoob)
Improve UINumber and UIInteger behavior. f9a97ef (@mrdoob)
Add menubar workaround for VisionOS. 88f5aaa (@mrdoob)
Improve Viewport.Info. 4654223 (@mrdoob)
Contributors
@mrdoob
@trusktr
@wizgrav
@sunag
@Methuselah96
@gkjohnson
@WestLangley
@fraguada
@aardvarkk
@elalish
@Aloalo
@puxiao
@sciecode
@AlaricBaraou
@connorgmeehan
@ferminLR
@Mugen87
@RenaudRohlinger
@jo-chemla
@aardgoose
@susiwen8
@abc013
@nmsn
@CodyJasonBennett
@linbingquan
@josheppinette
@IvanLi-CN
@lewibs
@vis-prime
@narenjoriona
mrdoob, trusktr, and 28 other contributors
Assets
2
57 people reacted
r161
Jan 31, 2024
@Mugen87 Mugen87
 r161
 841d2e7
r161
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r160--r161
https://github.com/mrdoob/three.js/milestone/74?closed=1

Global
Remove deprecated code. #27480, #27467 (@CodyJasonBennett, @Mugen87)
Remove deprecated build files. #27507 (@gkjohnson)
Audio
Make setDetune() more robust. #27479 (@Mugen87)
BatchedMesh
Fix active not being accounted for, bounding box functions returning incorrect fields. #27484 (@gkjohnson)
BufferAttribute
Use warnOnce() for deprecated methods. #27595 (@hybridherbst)
InterleavedBufferAttribute
Add get / set component methods. #27590 (@gkjohnson)
Material
Add alpha to coverage define, add clipping & alpha test anti aliasing. #22172 (@gkjohnson)
PerspectiveCamera
Add getViewBounds() and getViewSize(). #27574, #27605 (@Bug-Reaper, @WestLangley)
Source
Add dataReady flag. #27649 (@Mugen87)
WebGLAttributes
Add .updateRange deprecation comment. #27550 (@LeviPesin)
WebGLCubeMaps
Increase size of internal cube maps. #27530 (@Mugen87)
WebGLProgram
Show which shader caused compilation error. #27553, #27565 (@hybridherbst, @Mugen87)
WebGLPrograms
Fix fogExp2 parameter. #27430 (@vanruesc)
UV attributes now depend on used channels, not geometry attributes. #27608 (@Mugen87)
WebGLRenderer
Add required gamut mapping for AgXToneMapping. #27413 (@WestLangley)
Explicitly specify precision for all sampler types. #27482 (@StrandedKitty)
Option to enable multi_draw / gl_DrawID in vertex shader. #27630 (@vegarringdal)
WebGLTextures
Add filter check for float textures. #27460 (@Mugen87)
WebXRManager
Add depth sensing support. #27586 (@cabanier, @mrdoob)
Documentation

Clean up. #27652 (@Mugen87)
Improve Chinese translation. #27441, #27443 (@newstart0514, @puxiao)
Improve DirectionalLightShadow page. #27519 (@zsombok)
Improve Installation page. #27499 (@a0m0rajab)
Improve Libraries and Plugins page. #27646 (@ASproson)
Improve LOD page. #27554 (@tomhsiao1260)
Improve RingGeometry page. #27495 (@xxhls)
Improve WebGLRenderer page. #27532 (@aardgoose)
Manual

Improve Fundamentals guide. #27521 (@susiwen8)
Improve Chinese translation. #27594, #27648 (@nmsn, @1Rone11)
Refactor canvas width and height computation. #27606 (@herobank110)
Improve code example. #27640 (@1Rone11)
Examples

Clean up. #27457, #27459, #27469, #27531, #27614 (@hybridherbst, @CodyJasonBennett, @ycw, @Mugen87, @linbingquan)
Add support for FloatType and add docs to LUT loaders. #27431 (@vanruesc)
Add extra blue to webgpu_backdrop_water example. #27455 (@sunag)
Fix webgpu_morphtargets_face example. #27489 (@RenaudRohlinger)
Add optional onLoad() callback when loading hands or controllers for WebXR. #27544 (@hybridherbst)
Update external library dependencies. #27584 (@gkjohnson)
Add webgpu_custom_fog example and TriNoise3D. #27599 (@sunag)
Add webgpu_postprocessing_anamorphic example and AnamorphicNode. #27621 (@sunag)
Add scissor configuration in webgl_camera example. #27644 (@WestLangley)

3DMLoader

Fix typos and reorder imports alphabetically. #27631 (@GitHubDragonFly)
AfterImageNode

New FX class for after image effects. #27451 (@RenaudRohlinger)
BufferGeometryUtils

Add support for interleaved buffers in mergeAttributes(). #27591 (@gkjohnson)
CameraNode

Add missing cameraProjectionMatrixInverse. #27578, #27579 (@RenaudRohlinger)
GaussianBlurNode:

Add alpha channel support. #27444 (@RenaudRohlinger)
Reduce overhead. #27447 (@aardgoose)
GroundedSkybox

Replacement for GroundProjectedSkybox. #27448 (@elalish)
Fix UVs being flipped. #27500 (@hybridherbst)
GTAOPass

Fix setting of PERSPECTIVE_CAMERA define. #27436 (@Rabbid76)
Line2NodeMaterial

Honor changes from original source. #27474 (@aardgoose)
MaterialXLoader

Improve onError handling. #27433 (@hybridherbst)
Respect handlers attached to manager when loading textures. #27432 (@hybridherbst)
Add normal, tangent, texcoord, geomcolor, position space support. #27456 (@hybridherbst)
Optional parameter. #27462 (@sunag)
Unlit material. #27575 (@sunag)
MathNode

New cbrt function for easy cube root calculations. #27497 (@RenaudRohlinger)
Add lengthSq. #27568 (@RenaudRohlinger)
MathUtilsNode

Rename to MathUtils. #27629 (@sunag)
MeshPostProcessingMaterial

Add new material for more physically correct AO effects. #27475 (@Rabbid76)
MeshSSSNodeMaterial

Implement node material supporting SSS. #27488, #27506 (@sunag)
NodeBuilder

Remove duplicate code. #27412 (@aardgoose)
Simplify createNodeMaterial() usage. #27580 (@sunag)
getComponentType() instead of getPrimitiveType(). #27617 (@sunag)
NURBSVolume

Add new class for volumetric NURBS. #27601 (@mmoelle1)
OperatorNode

Add unary operator support. #27641 (@RenaudRohlinger)
OrbitControls

Fix orthographic change event. #27424 (@sciecode)
Update state on pointer up. #27425 (@sciecode)
Fix onPointerUp(). #27445 (@sciecode)
Fix pinch zoom behavior. #27446 (@sciecode)
Fix offscreen canvas support and cleanup. #27522 (@RenaudRohlinger)
ReflectorNode

New node class for planar realtime reflections. #27611 (@sunag)
Renderer

Fix dispose(). #27471 (@RenaudRohlinger)
RotateNode

Add new node and remapping functions. #27525 (@RenaudRohlinger)
ShaderNode

Fix .isArrayInput. #27428 (@sunag)
SVGLoader

Update vertices according uv.y when linecap is square. #27429 (@nieyuyao)
Fix triangle segment uv coordinates. #27485 (@Rabbid76)
Timer

Only update delta and elapsed time when document is visible. #27651 (@mrxz)
TSL

Better support for the mod method. #27517 (@sunag)
ToneMappingNode

Ass support for AgXToneMapping. #27549 (@RenaudRohlinger)
USDZExporter

Add maxTextureSize option. #27528 (@Sov3rain)
ViewportNode

Fix setup(). #27566 (@sunag)
VRMLLoader

Update the token pattern for identifier to load VRML files from KiCad. #27543 (@liangtie)
Water2

Fix the error when flowSpeed and other parameters are 0. #27536 (@gitplus)
WebGLTextureUtils

Add missing call to state helper. #27503 (@aardgoose)
WebGPURenderer

Fix alpha canvas in WebGPU. #27442 (@RenaudRohlinger)
Fix geometry does not have the attribute requested by the material. #27454 (@sunag)
Forward context to Renderer. #27472 (@RenaudRohlinger)
Support KTX compressed textures with WebGL backend. #27463 (@RenaudRohlinger)
MSAA, postprocessing and wireframe support in the WebGL backend. #27473 (@RenaudRohlinger)
Fix renderContext tracking in WebGL backend. #27490 (@aardgoose)
Support WebGLCubeRenderTarget. #27071 (@aardgoose)
Create invalidation array once for WebGL MSAA. #27505 (@aardgoose)
WebGLBackend clea nup RTT buffers when dispose texture. #27513 (@RenaudRohlinger)
Add offscreen support. #27520 (@RenaudRohlinger)
Cache renderPassDesciptors and associated views. #27518 (@aardgoose)
Partial compute shader support for WebGL backend. #27367 (@aardgoose)
Fix tone mapping on display nodes. #27557 (@RenaudRohlinger)
Use cached descriptor properties and views were possible in clear(). #27551 (@aardgoose)
Fix BachedMesh coordinate system in case of WebGLBackend. #27567 (@sunag)
PassNode + PostProcessing - WebGPUBackend. #27537 (@sunag)
Improve copyTextureToBuffer support. #27569 (@RenaudRohlinger)
Compute texture using TSL. #27582 (@sunag)
Add forceWebGL parameter. #27589, #27596 (@RenaudRohlinger)
Fix copyFramebufferToTexture wrong framebuffer binding in WebGLBackend. #27593 (@RenaudRohlinger)
Add timestamp queries support in WebGPU. #27597 (@RenaudRohlinger)
Add Anisotropy Support & Resolve Scissor Issues in WebGL Backend. #27609, #27615 (@RenaudRohlinger, @susiwen8)
Fix video textures in WebGL backend. #27610 (@RenaudRohlinger)
Add clearAsync() clear[color|depth|stencil]Async(). #27613 (@aardgoose)
Support mat2() and extend RotateNode to support vec2 rotation. #27612 (@aardgoose)
Implement compileAsync(). #27098 (@aardgoose)
Fix ambiguous field in WebGL Backend. #27619 (@RenaudRohlinger)
Clean up code base. #27622 (@RenaudRohlinger)
Add shadowNode to NodeMaterial. #27625 (@RenaudRohlinger)
XRButton

Display offersession promise failure as warning. #27492 (@cabanier)
Editor

Add compute tangents option. #27461 (@Mugen87)
Ensure clips are optimized before exporting to glTF. #27529 (@Mugen87)
Fix color space evaluation of textures. #27548 (@gitplus)
Add path tracer to viewport. #27643, 2b6dfe9, 1e771e1, e06a8b3, 70fb9ca, 85cd3cb, 1b35d64 (@mrdoob)
Only cache GET requests. 92f40ca (@mrdoob)
Contributors
@mrdoob
@sunag
@gkjohnson
@WestLangley
@ycw
@cabanier
@elalish
@mmoelle1
@hybridherbst
@vegarringdal
@puxiao
@sciecode
@gitplus
@mrxz
@vanruesc
@Sov3rain
@Rabbid76
@Mugen87
@RenaudRohlinger
@aardgoose
@nieyuyao
@a0m0rajab
@susiwen8
@nmsn
@CodyJasonBennett
@linbingquan
@herobank110
@Bug-Reaper
@tomhsiao1260
@LeviPesin
@StrandedKitty
@1Rone11
@zsombok
@liangtie
@GitHubDragonFly
@ASproson
@newstart0514
@heyongqi10
mrdoob, sunag, and 36 other contributors
Assets
2
41 people reacted
r160
Dec 22, 2023
@Mugen87 Mugen87
 r160
 d04539a
r160
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r159--r160
https://github.com/mrdoob/three.js/milestone/73?closed=1

Global
Clarify warning messages. #27288 (@WestLangley)
Remove deprecated code. #27341 (@Mugen87)
ImageBitmapLoader
Cache promises to deduplicate requests. #27270 (@Archimagus)
Quaternion
Add missing call of _onChangeCallback() to fromBufferAttribute(). #27363 (@Mugen87)
Add default parameter to setFromEuler(). #27364 (@Mugen87)
Remove redundant _onChangeCallback() in slerp(). #27365 (@Mugen87)
RectAreaLight
Only use float textures if linear interpolation is supported. #27315 (@gkjohnson)
Shaders
Remove unused defines. #27346 (@sunag)
Sphere
Add isSphere flag. #27395 (@Mugen87)
Triangle
Return null in getBarycoord() if triangle is degenerated. #27311 (@gkjohnson)
Return nulll in getInterpolation() if triangle is degenerate. #27331 (@gkjohnson)
WebGLRenderer
Fix level mipmap and support CompressedArrayTexture in copyTextureToTexture3D(). #27313 (@RenaudRohlinger)
Add WEBGL_clip_cull_distance support. #27371 (@RenaudRohlinger, @Mugen87)
Add support for AgX Tone Mapping. #27366, #27403, #27409 (@gkjohnson, @donmccurdy, @Mugen87)
WebGLShadowMap
Dispose of unique depth/distance materials. #27326 (@Mugen87)
WebGLTextures
Directly evaluate capabilities. #27340 (@Mugen87)
WebGLUniformsGroups
Correct 3x3 to 3x4 matrix conversion in UBO. #27284 (@RenaudRohlinger)
UBO Boolean support and fix cache on number. #27285 (@RenaudRohlinger)
Add array support in UBOs. #27293, #27374 (@RenaudRohlinger)
Documentation

Improve Chinese translation. #27298, #27408 (@puxiao, @SADYX)
Improve Material page. #27416 (@LR17)
Improve SceneUtils page. #27372 (@linbingquan)
Improve SkinnedMesh page. #27303 (@Mugen87)
Add Jolt to physics list. #27335 (@josephrocca)
Examples

Clean up. #27322, #27469, fc292ae (@Methuselah96, @mrdoob, @ycw)
Fix RTT coord Y in webgpu_compute_particles_rain example. #27286 (@sunag)
Update 3DMLoader docs and example CDN script. #27289 (@ianpetrarca)
Add webgpu_backdrop_water example. #27397, #27404, caf8c1f (@sunag, @mrdoob)
Add webgpu_compute_particles_snow example. #27400, #27404, de3d5ff (@sunag, @mrdoob)
Use relative references inside examples/jsm. #27381 (@hybridherbst)
Change default tone mapping in webgl_tonemapping example. 3a5de8c (@mrdoob)
Improve webgpu_compute_particles example. b7ebd00 (@mrdoob)

CSM

Fix lights when shadow maps are disabled. #27358 (@OndrejSpanel)
CurveModifier

Add multiple material support. #27324 (@sheepdragon)
DracoLoader

Fix not calling onError(). #27306, #27308 (@Benjythebee)
GTAOPass

Add new AO post processing pass (replaces HBAOPass). #27317 (@Rabbid76)
Improve shaders and example. #27318, #27319, #27320, #27321, #27348, #27370 (@Mugen87, @Rabbid76)
LineMaterial

Fix clipping at edge artifacts. #27349 (@gkjohnson)
MaterialXLoader

Add normalNode and emissiveNode. #27356 (@hybridherbst)
NodeMaterial

Log warnings instead of throwing on redefinitions of node types. #27357 (@hybridherbst)
Mark directory as effectful for Webpack/Vite. #27376 (@CodyJasonBennett)
OrbitControls

zoom-to-cursor with touch events. #27384 (@sciecode)
Pointers list only used for identification. #27420 (@sciecode)
Use scroll event delta to modulate zoom speed. #27418 (@sciecode)
Fix pinch zoom behavior. #27446 (@sciecode)
StorageTexture

Add mipmaps support. #27332 (@sunag)
Timer

Add Clock alternative. #17912, #27394, #27421, #27423 (@Mugen87, @vanruesc, @mrdoob)
TSL

Fix texture_depth_2d in wgslFn. #27323 (@sunag)
USDZExporter

Export from compressed texture data. #27382 (@jeffbeene)
Only import required modules. #27383 (@jeffbeene)
WebGPURenderer

Add initial support of MaterialX. #27294 (@sunag)
Support getArrayBufferAsync() for WebGL backend. #27355 (@aardgoose)
Initial support for PostProcessing, GaussianBlurNode and QuadMesh. #27369 (@sunag)
Fix use of same material with different skeleton. #27398 (@sunag)
Bug fixes for WebGLBackend. #27410 (@aardgoose)
XRButton

Add support for offerSession(). #27359, #27368 (@cabanier)
Editor

Fix multi-material support. #27265 (@Mugen87)
Add missing manager to GLTFLoader. #27336, #27337 (@Mugen87)
Added AgXToneMapping support. edb0af3 (@mrdoob)
Contributors
@mrdoob
@sunag
@Methuselah96
@gkjohnson
@WestLangley
@ianpetrarca
@ycw
@josephrocca
@cabanier
@donmccurdy
@hybridherbst
@puxiao
@sciecode
@sheepdragon
@OndrejSpanel
@Archimagus
@vanruesc
@Rabbid76
@jeffbeene
@Mugen87
@LR17
@RenaudRohlinger
@aardgoose
@CodyJasonBennett
@linbingquan
@SADYX
@Benjythebee
mrdoob, sunag, and 25 other contributors
Assets
2Aug 1
@Mugen87 Mugen87
 r179
 54ac263
r179 Latest
https://github.com/mrdoob/three.js/wiki/Migration-Guide#178--179
https://github.com/mrdoob/three.js/milestone/92?closed=1

Global
Optimize CI workflow by eliminating redundant setup steps. #31383 (@souhailaS)
BatchedMesh
Fix setInstanceCount(). #31458 (@andreas-hilti)
PassNode
Add compileAsync(). #31501 (@Mugen87)
Provide viewport and scissor API. #31390, #31428 (@Mugen87)
ProjectorLight
Fix back-projection. #31473, #31474 (@Mugen87)
Line2NodeMaterial
Remove unused lineWidth property. #31401 (@Jenychen1996)
Line3
Add method for computing closest squared distance between line segments. #31384 (@TheBlek, @Mugen87)
Loader
Add abort(). #31276 (@Mugen87, @gkjohnson)
MaterialXNodes
Improved MaterialX import support to align with Blender's MaterialX exporter. #31439 (@bhouston, @sunag)
Matrix4
Rewrite makeOrthographic() for clarity. #31451 (@WestLangley)
NodeMaterial
Make sure fog is applied only once. #31463 (@Mugen87)
NodeMaterialObserver
Add checking the lights. #31440 (@sunag)
NodeUtils
Ignore private sub properties in getNodeChildren(). #31523 (@Mugen87, @sunag)
Renderer
Make info log evaluation more robust. #31438 (@Mugen87)
SkeletonHelper
Add setColors(). #31484 (@lukehorvat)
StorageTexture
Add .setSize(). #31502 (@sunag)
Timer
Move into core. #31385 (@Mugen87)
TSL
Double-check on the parents of the atomic functions to prevent errors. #31509 (@sunag)
Add load() function to texture(). #31510 (@sunag)
Introduce boolean for uniform(). #31507 (@sunag)
Sequential object as parameters for Fn( { .. } ). #31498 (@sunag)
Rename label() to setName(). #31490, #31546 (@Mugen87, @sunag)
Add debug() for the stack when running outside the code flow. #31486 (@sunag)
Introduce automatic use of toVar() to assign(). #31459 (@sunag)
Introduce computeKernel(). #31402 (@Spiri0, @sunag)
Fix pass() build during sample() call using Mesh. #31431 (@sunag)
viewportTexture() cache FramebufferTexture according to RenderTarget. #31343 (@sunag)
Introduce events. #31514 (@sunag)
Fix blocky gaussian blur. #31528 (@NoxDawnsong)
VideoTexture
Cancel rVFC on Dispose. #31375 (@ycw)
WebGLRenderer
Improve reversed depth buffer support. #31508, #31495, #31499, #31496, #31500, #31464, #31481, #31466, #31370, #31391, #31426, #31410, #31405, #31407, #31512 (@WestLangley, @CodyJasonBennett, @sunag)
Support MRT for 2d array textures. #31476 (@mrxz)
WebGPUBackend
Remove obsolete argument from getDrawingBufferSize(). #31460 (@Mugen87)
Fix manual clear() regression. #31388 (@Mugen87)
WebGPURenderer
Improve and fix texture bindings manager. #31497 (@sunag)
SampledTexture extends of Sampler for bindings. #31494 (@sunag)
Persistent video texture approach. #31416, #31425, #31423 (@sunag, @Mugen87)
Avoid hardcoding color spaces. #31519 (@Mugen87)
Explicitly set colorSpace for video textures. #31534 (@ycw)
WebGPUUtils
Ensure sample count is valid. #31352 (@ycw)
WebXRManager
Set glBinding separately from layer creation. #31443 (@mikeskydev)
Disable left eye layer for right eye camera and vice versa. #31437 (@mrxz)
Add Raw Camera Access module. #31487, #31543 (@mikeskydev, @Mugen87)
Docs

Clean up. #31447, #31450 (@s-rigaud)
Add KTX2Exporter page. #31441 (@mkeblx)
Add USDZExporter page #31417 (@mkeblx)
Improve AnimationClip page. #31415 (@Mugen87)
Improve KeyframeTrack page. #31373 (@floriandotorg)
Improve Texture page. #31477 (@agargaro)
Improve Korean translation. #31344 (@sonwonjae)
Improve JSDoc. #31475, #31380, #31341, #31529, #31535 (@powah, @Mugen87, @WestLangley, @cmhhelgeson)
Examples

Clean up. #31504, #31483, #31485, #31412, #31411, #31379, 827a421 (@Mugen87, @WestLangley, @linbingquan, @mrdoob)
Improved webgpu_reflection example. #31409, #31372 (@mrdoob, @Mugen87)
Add webgpu_postprocessing_dof_basic. #31445 (@Mugen87)
Upgrade meshopt_decoder.module.js to 0.22. #31449 (@zeux)
Switch to OrbitControls in webgl_shadowmap example. #31406 (@WestLangley)
Improve AA approach in WebGPU water demo. #31354 (@Mugen87)
Use onLoad() in webgpu_materials. #31362 (@andyleiserson)
Add webgpu_compute_texture_3d example. #31337 (@RenaudRohlinger)
Rename import from three to three/webgpu in WebGPU demos. #31518 (@sunag)
Add GUI to webgpu_loader_materialx example. #31530 (@WestLangley)
Improve WebGPU SSR example. #31539 (@mrdoob)
Improve MaterialX example. #31541, d71fc38 (@mrdoob)
Improve WebGPU reflection example. 5e91943 (@mrdoob)
Improve transpiler example. 0688cb0 ba0568f (@mrdoob)
Addons

EXRLoader

Added lossyDctChannelDecode. #31482 (@mrdoob)
Introduces output-format API. #31511 (@sciecode)
Set color space to linear-sRGB. #31525 (@WestLangley)
FBXLoader

Fix vertex color check. #31420 (@Mugen87)
GTAOPass

Improve cache performance. #31454 (@querielo)
Exclude Line2 objects from AO calculation #31422 (@wyc001122)
HTMLMesh

Add support for email and password inputs. #31345 (@HuangLinBao)
LensflareMesh

Use colorNode instead of fragmentNode. #31433 (@Mugen87)
LightProbeGenerator

Support FloatType in fromCubeRenderTarget(). #31349 (@Mugen87)
OutlinePass

Exclude Line2 objects from outline computation. #31503 (@pwlviolet)
RapierPhysics

Support RoundedBoxGeometry. #31351 (@linbingquan)
RoomEnvironment

Set emissiveIntensity instead. #31348 (@WestLangley)
RoundedBoxGeometry

Add type, parameters and toJSON(). #31340 (@vis-prime)
SSAOPass

Improve cache performance. #31453 (@querielo)
TRAANode

New TRAA implementation. #31421 (@Mugen87, @sunag)
TTFLoader

Fix when TTF has different unicode assign to same glyph index. #31386 (@Rikahei)
TSL Transpiler

Fix operator precedence of GLSLDecoder. #31515 (@sunag)
USDZExporter

Add option for onlyVisible. #31489 (@mkeblx)
Export scene hierarchy. #31448 (@mkeblx)
Use object names #31442, #31444 (@mkeblx)
Refactor to use two stages. #31400 (@mkeblx)
Tests

Clean up Frustum tests. #31456 (@WestLangley)
Add test for USDZExporter. #31435 (@mkeblx)
Editor

Fix crash when geometry lacks position attribute. #31334 (@AlexRynas)
Add support for EXR files. 01d3c94 (@mrdoob)
Load image loaders only when needed. 2f3dd38 (@mrdoob)
Contributors
@mrdoob
@powah
@mkeblx
@sunag
@bhouston
@gkjohnson
@WestLangley
@lukehorvat
@ycw
@zeux
@sciecode
@floriandotorg
@mrxz
@mikeskydev
@Mugen87
@RenaudRohlinger
@CodyJasonBennett
@linbingquan
@souhailaS
@Jenychen1996
@Rikahei
@TheBlek
@s-rigaud
@agargaro
@HuangLinBao
@cmhhelgeson
@Spiri0
@andreas-hilti
@wyc001122
@pwlviolet
@sonwonjae
@querielo
@NoxDawnsong
@andyleiserson
@vis-prime
@AlexRynas
mrdoob, powah, and 34 other contributors
Assets
2
Source code
(zip)
Aug 1
Source code
(tar.gz)
Aug 1
49 people reacted
r178
Jun 30
@Mugen87 Mugen87
 r178
 3b1ff76
r178
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r177--r178
https://github.com/mrdoob/three.js/milestone/91?closed=1

Global
Remove deprecated code. #31254 (@Mugen87)
Correct the blending formulas in all renderers. #31246 (@WestLangley)
Upgrade monaco-editor. #31300 (@linbingquan)
Initial support for Float16Array in renderers. #31305 (@Mugen87)
Clock
Inline performance.now(). #31295 (@linbingquan)
Frustum
Honor sprite offset in intersectsSprite(). #31307 (@Mugen87)
GLBufferAttribute
Add normalized property. #31268 (@Rtwo-Dtwo)
ImageLoader
Optimize caching. #31258 (@Mugen87)
Loader
Use unique cache keys per loader type. #31315, ac07a8a, ee327fd (@Mugen87, @mrdoob)
NodeBuilder
Fix interpolation specifier. #31222 (@cmhhelgeson)
NodeMaterial
Honor material.premultipliedAlpha in the shader. #31166 (@WestLangley)
Quaternion
Update epsilon in setFromUnitVectors(). #31302 (@Mugen87)
RenderObject
Check attributes version of the geometry. #31227 (@sunag)
SampleNode
Remove PURE annotation. #31293 (@Mugen87)
TSL
Fix Fn as parameter. #31214 (@sunag)
Introduce sample(). #31287 (@sunag)
Introduce textureBicubicLevel(). #31288 (@sunag)
Move TriplanarTexturesNode to triplanarTextures() Fn. #31285 (@sunag)
Move EquirectUVNode to equirectUV() Fn. #31283 (@sunag)
Move MatcapUVNode to matcapUV Fn constant. #31284 (@sunag)
Remove transformed* prefix. #31271 (@sunag)
Fix convertToTexture() auto resize. #31277 (@sunag)
Fix outgoingLight redeclaration. #31266 (@sunag)
Introduce Chromatic Aberration. #31236 (@pashaydev)
Fix inconsistent chaining for step() (Parameter order). #31241 (@sunag)
Rename premult to premultiplyAlpha. #31240 (@sunag)
Introduce tangentViewFrame and bitangentViewFrame. #31282 (@sunag)
Use node.nodeType instead of safeGetNodeType(). #31328 (@sunag)
Introduce subBuild(). #31260 (@sunag)
WebGLPrograms
Don't use flat shading with enabled wireframe. #31242 (@Mugen87)
Fix cache key with gradient maps. #31292 (@Mugen87)
WebGLRenderer
Correctly restore render target during transmission pass. #31320 (@Mugen87)
WebGPUConstants
Add missing features. #31323 (@cmhhelgeson)
WebGPURenderer
Use correct invalidation array in WebGL backend. #31255 (@cabanier)
Make MSAA with MRT work with WebGL backend. #31228 (@Mugen87)
Honor depth/stencil in blitFramebuffer(). #31219 (@Mugen87)
Add Storage3DTexture and StorageArrayTexture. #31175, #31327 (@Spiri0, @sunag)
Allow storage buffer on Iindex attribute. #31335 (@RenaudRohlinger)
XRManager
Silence opaque framebuffer warning. #31201 (@cabanier)
XRRenderTarget
Clean up. #31210 (@Mugen87)
Docs

Improve JSDoc. #31261, #31224, #31317 (@linbingquan, @SamJB123)
Manual

Open external links in new tab. #31273 (@Mugen87)
Fix code typo in scene graph page. #31289 (@MeirArani)
Improve French translation. #31252 (@AlexandreGagne10)
Fix links to homepage. #31301 (@Mugen87)
Examples

Clean up. #31265, #31303, 15ff86b, 4106588 (@zeevick10, @Methuselah96. @mrdoob)
Improve water demo. #31291, a9666c6 (@Mugen87, @mrdoob)
Add BatchedMesh LOD and BVH example page. #31239 (@agargaro)
Merge geometry demos. #31253 (@Mugen87)
Fix GUI colors in webgpu_compute_cloth example. #31232 (@WestLangley)
Fix instancedArray() usage of webgpu_compute_birds. #31230 (@sunag)
Fix texture path of webgpu_sandbox. #31217 (@sunag)
Merge OBJ demos. #31216 (@Mugen87)
Add new path demo. #31209 (@Mugen87)
Add webgpu_reflection_roughness. #31294, c06fa76, f7e8be0 (@sunag, @mrdoob)
Improve lottie example. #31321 (@linbingquan)
Add window resize event to webgl_geometry_extrude_shapes. #31324 (@linbingquan)
Addons

ArcballControls

Add passive: false for wheel event. #31259 (@juji)
FBXLoader

Gracefully handle missing color data. #31248 (@Mugen87)
RapierPhysics

Add removeMesh(). #31296, #31298 (@linbingquan)
RoundedBoxGeometry

Fix parameters of the parent class. #31319 (@linbingquan)
TransformControls

Make gizmo colors configurable. #31262 (@Mugen87)
TSL Transpiler

Add support for switch statements. #31272 (@cmhhelgeson)
Fix unary negate after arithmetic operator. #31297 (@sunag)
Add simplified Fn() layout. #31299 (@sunag)
Introduce Linker and improvements. #31314 (@sunag)
Introduce WGSLEncoder. #31329 (@sunag)
Editor

Fix typo in comment. #31264 (@vtjl10)
Contributors
@mrdoob
@juji
@sunag
@Methuselah96
@WestLangley
@MeirArani
@cabanier
@Mugen87
@RenaudRohlinger
@Rtwo-Dtwo
@linbingquan
@agargaro
@cmhhelgeson
@Spiri0
@pashaydev
@AlexandreGagne10
@SamJB123
@vtjl10
@zeevick10
mrdoob, juji, and 17 other contributors
Assets
2
46 people reacted
r177
May 30
@Mugen87 Mugen87
 r177
 0ea870f
r177
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r176--r177
https://github.com/mrdoob/three.js/milestone/90?closed=1

Global
Increase version of Object/Scene format. #31096 (@repalash)
Fix exports in src/three.tsl.js. #31109 (@ycw)
Add DeepWiki link. #31182, c421357 (@lumotai, @mrdoob)
AudioListener
Set the proper up-direction. #31054 (@WestLangley)
Box3
Add toJSON() and fromJSON() methods. #31028 (@gkjohnson)
ColorManagement
Improve Nomenclature. #31152 (@WestLangley)
HemisphereLightNode
Change normalView to normalWorld. #31074 (@vitro-mod)
ImageBitmapLoader
Make error handling more robust. #31088 (@Mugen87)
LightsNode
Fix castShadow regression. #31106 (@Mugen87)
MaterialNode
Fix dashOffset with LineDashedMaterial. #31008 (@Mugen87)
Mesh
Add count property. #31091 (@sunag)
NodeMaterial
Cleanup alphaTest. #31147 (@sunag)
Introduce maskNode and improve shapeCircle(). #31127 (@sunag)
Execute setupVertex() if vertexNode is defined. #31136 (@sunag)
NodeMaterialObserver
Fix missing intensity uniform updates. #31120 (@Mugen87)
PMREMGenerator
Fix usage with PMREMNode. #31001 (@Mugen87)
Ray
Handle empty spheres in intersectsSphere(). #31200 (@Mugen87, @jmeurice)
ShadowMaskModel
Fix usage with non shadow casting light. #31081 (@Mugen87)
ShadowNode
Fix VSM with point lights. #31103 (@Mugen87)
Clean up. #31104 (@Mugen87)
Sphere
Add toJSON() and fromJSON() methods. #31028 (@gkjohnson)
SpotLightNode
Add custom attenuation using spotLight.attenuationNode. #31013 (@sunag)
SpotLightShadow
Introduce aspect property. #31020 (@sunag)
Sprite
Add count property. #31091 (@sunag)
StorageBufferNode
Add getMemberType(). #31139 (@HongchengZhao)
Texture
Add setValues(). #31087 (@CodyJasonBennett)
Texture: Introduce width, height, depth. #31025 (@sunag)
Add updateRanges. #30998 (@CodyJasonBennett)
TSL
Improve build stages #31156 (@sunag)
Ensure memory alignment for struct(). #31151 (@sunag)
Fix mat2 boundary size. #31162 (@sunag)
Ensure 4 byte alignment for instancedArray() and attributeArray(). #31146 (@sunag)
Add premult() and unpremult(). #31114 (@sunag)
Fix reflector() clear texture and stop update if bounce is false. #31110 (@sunag)
Add hashBlur() options {repeats,mask,premultipliedAlpha}. #31115 (@sunag)
Fix getBitangent(). #31059 (@Mugen87)
Fix lightShadowMatrix() if renderer.shadowMap.enabled is false. #31024 (@sunag)
Fix .toVarying() analyze for optimization. #31090 (@sunag)
Fix auto-cache if using multiple conditionals. #31076 (@sunag)
Introduce namespace. #31168 (@sunag)
Fix object-as-parameter checking for Fn(). #31176 (@sunag)
Introduce uniformTexture() and uniformCubeTexture(). #31190 (@sunag)
Use multi argument versions of min() and max(). #31196 (@kristiker)
WebGPURenderer
Honor Texture.premultiplyAlpha in WebGPU backend. #31157 (@Mugen87)
Fix generate mipmaps when using copyFramebufferToTexture() in WebGPU backend. #31163 (@sunag)
Apply color management changes from #26644. #31142 (@Mugen87)
Fix runtime errors introduced by texture array refactor. #31108, #31099 (@cabanier)
Rename XRResetState() to _resetXRState(). #31105 (@cabanier)
Introduce ProjectorLight. #31022 (@sunag)
Array-Based RenderTarget Refactor. #30959 (@RenaudRohlinger)
Cache pipeline per render/compute pass. #31066 (@Mugen87)
Optimize WebXR render path. #31134, #31189, #31198 (@cabanier)
Fix blend factor nomenclature. #31188 (@WestLangley)
Check if OffscreenCanvas is in window before accessing. #31194 (@pavel-mazhuga)
WebGLRenderer
Add MRT support to readRenderTargetPixels(). #31204 (@Mugen87, @repalash)
WebGLTextureUtils
Clean up. #31195 (@linbingquan)
WGSLNodeBuilder
Fix use of sampler for vertex stage. #31052 (@sunag)
XRManager
Fix layer color correction. #31124 (@cabanier)
Docs

Clean up. #31046 (@Mugen87)
Improve LoaderUtils page. #31082 (@ycw)
Improve SkeletonHelper JSDoc. #31113 (@upisfree)
Improve XRManager JSDoc. #31101 (@Mugen87)
Manual

Fix primitives page. #30997 (@Mugen87)
Examples

Clean up. #31130, #31138, #31030, #31107 (@WestLangley, @linbingquan, @ycw)
Add webgpu_compute_particles_fluid. #31148, #31159 (@holtsetio)
Add webgpu_compute_cloth. #31123 (@holtsetio)
Improve noise.png. #31137 (@Mugen87)
Improve webgpu_compute_particles. #31092 (@mrdoob)
Add webgpu_reflection_blurred. #31116, #31118 (@sunag)
Add textured assets to webgl_loader_fbx. #31117 (@tatsuya-ogawa)
Integrate lookAt() into the rotateTowards() demo. #31063 (@Mugen87)
Fix memory leak in FBX demo. #31068 (@Mugen87)
Make dynamic instancing demo more interesting. #31058 (@Mugen87)
WebGPU Compute Water Adjustment. #30985, #31011 (@cmhhelgeson, @sunag)
Update shadow opacity in webgpu_shadowmap_opacity. #30984 (@sunag)
Cleanup webgl_reverse_depth_buffer. #30989 (@CodyJasonBennett)
Fix shadows in physics instancing demos. #30988 (@Mugen87)
Fix webgpu_water GUI. #31014 (@sunag)
Add resize event listener for physics_rapier_instancing. #31012 (@linbingquan)
Clean up XR examples browser notices. #31053 (@mkeblx)
Make point lights demo more interesting. #31040 (@Mugen87)
Remove webgl_geometry_dynamic. #31047 (@Mugen87)
Make tone mapping demos more interesting. #31045 (@Mugen87)
Make layers example a bit more interesting. #31036 (@Mugen87)
Add GUI to normal and bump map demo. #31077 (@Mugen87)
Fix memory leak in SVG demo. #31170 (@Mugen87)
Enable MSAA in AO demo. #31192 (@Mugen87)
Refactored webxr_vr_haptics. 1859806 (@mrdoob)
Addons

AfterimagePass

Add damp accessor. #31035 (@neilrackett)
ArcballControls

Fix state data for reset. #31184 (@Mugen87)
CSMShadowNode

Fix toggle of castShadow. #31186 (@Mugen87)
FBXLoader

Improve error handling. #31017 (@Mugen87)
Use getHandler() for custom texture loaders. #31032 (@tatsuya-ogawa)
Add webp MIME type. #31098 (@Altrozero)
FXAAPass

Add pass class for FXAA post processing shader. #31044 (@neilrackett)
GLTFExporter

Push nodes parent-first instead of child-first. #31125 (@aaronfranke)
GLTFLoader

Clone node associations. #31051 (@nkrajina)
HTMLMesh

Add support for input of type text and number in VR. #31160 (@vincentfretin)
KTX2Loader

Support ETC2, BCn, and ASTC 4x4 sRGB. #31155 (@donmccurdy)
LDrawLoader

Don't clear already-loaded materials onload. #31150 (@Floppy)
Improve docs. #31153 (@Mugen87)
LineMaterial

Fix clipping planes. #31144 (@rtortajada)
Octree

Improve configurability. #31097 (@Mugen87)
PCDLoader

Parse header without TextDecoder. #31069 (@F-loat)
Implement data type dependent binary parsing. #31061 (@F-loat)
PeppersGhostEffect

Remove addon. #31037 (@Mugen87)
SkyMesh

Improve varyings declaration. #31133 (@sunag)
USDZExporter

Fix object indentation level. #31126 (@mkeblx)
Fix JSDoc to match default value. #31119 (@mkeblx)
Editor

Fix minor bugs. #31050 (@Mugen87)
Contributors
@Floppy
@mrdoob
@vincentfretin
@mkeblx
@sunag
@gkjohnson
@WestLangley
@ycw
@neilrackett
@cabanier
@aaronfranke
@donmccurdy
@Altrozero
@upisfree
@nkrajina
@tatsuya-ogawa
@repalash
@Mugen87
@RenaudRohlinger
@F-loat
@holtsetio
@CodyJasonBennett
@linbingquan
@kristiker
@rtortajada
@HongchengZhao
@pavel-mazhuga
@cmhhelgeson
@vitro-mod
@jmeurice
@lumotai
Floppy, mrdoob, and 29 other contributors
Assets
2
40 people reacted
r176
Apr 23
@Mugen87 Mugen87
 r176
 bc58fec
r176
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r175--r176
https://github.com/mrdoob/three.js/milestone/89?closed=1

Global
Remove legacy code. #30821 (@Mugen87)
Remove Luminance and LuminanceAlpha format. #30934 (@gkjohnson)
ArrowHelper
Replace cylinder with cone geometry. #30867 (@shlomnissan)
Animation
Fix ReferenceError in non-broswer environment. #30835 (@chirsz-ever)
Background
Make sure background nodes can be disposed of. #30938 (@Mugen87)
BatchedMesh
Fix toJSON(), ObjectLoader integration. #30965 (@gkjohnson)
CapsuleGeometry
Add heightSegments parameter. #30868 (@mkeblx)
Change length param to height, fix UVs. #30915 (@mkeblx)
ExtrudeGeometry
Fix regression introduced with last release. #30822 (@mlasala45)
LightsNode
Honor spotlight maps in cache key. #30940 (@Mugen87)
NodeMaterial
Fix alpha of vertex-color. #30974 (@sunag)
NodeMaterialObserver
Force refresh when rendering velocity. #30840 (@Mugen87)
RenderTarget
Fix depth texture assignment regression. #30921 (@Spiri0)
ShadowNode
Inherit camera.layers only if shadow.camera.layers is not set. #30877 (@RenaudRohlinger)
TSL
Don't flip normals when using flat shading. #30823 (@Mugen87, @sunag)
Fix frontFacing when using material.flatShading. #30828 (@sunag)
Add dFdx and dFdy warnings. #30831 (@sunag)
Show shader stage in debug() message. #30833 (@sunag)
Fix blur() on Framebuffer. #30845 (@RenaudRohlinger)
Fix bitangent* when using material.flatShading. #30837 (@sunag)
Fix instance() optional parameter. #30848 (@sunag)
Introduce varying.setInterpolation(). #30582 (@cmhhelgeson, @sunag)
Fix optional Fn parameters. #30884 (@sunag)
Fix texture() matrix sync. #30893 (@sunag)
Fix early-z rejection. #30891 (@sunag)
Add increment() and decrement() and fix unsual for() expression syntax for transpiler. #30912 (@Mugen87, @sunag)
Fix dispose() when using reflector(). #30933 (@Mugen87)
Fix and improve bvec operators. #30922 (@sunag)
Fix debug() changes the compiled code. #30944 (@sunag)
Add switch/case. #30935 (@Mugen87)
Add expression support for loop( { update: ... } ). #30947 (@sunag)
Add Stack() and .toStack(). #30956 (@sunag)
Cache getShadowRenderObjectFunction(). #30969 (@sunag)
Fixes the return value of atomic* nodes. #30971 (@sunag)
Auto-cache atomic* nodes. #30972 (@sunag)
Fix denoise() sampler texture. #30975 (@sunag)
Improve debug() callback changing to ( builder, code ) signature. #30976 (@sunag)
VelocityNode
Fix initial value of previous model matrix. #30839 (@Mugen87)
WebGLRenderer
Fix binding __webglFramebuffer when mipmaps are used. #30746 (@haxiomic)
Support alphaToCoverage with shadows. #30871 (@Mugen87)
WebGPURenderer
Introduce Shadow Map Array. #30830 (@RenaudRohlinger)
Introduce compatibilityMode. #30854, #30869, #30875 (@sunag)
Disable draw call when object.count = 0. #30881 (@cmhhelgeson)
Make material.transparent behave as in WebGLRenderer. #30862 (@rkreis-v)
Add Multiview support. (@cabanier)
Introduce renderer.highPrecision. #30970 (@sunag)
WGSLNodeBuilder
Improve isCustomStruct() checking. #30525 (@Spiri0)
XRManager
Request reference space for both layers and non layers. #30902 (@danrossi)
Docs

Clean up. #30888, #30927, #30978 (@rizzler329842, @notgod6, @arcs-)
Simplify JSDoc output directory. #30815 (@Mugen87)
Fix typos and types. #30843, #30874, #30880, #30879 (@s-rigaud)
Improve SkinningNode. #30852 (@Mugen87)
JSDoc: Add import section for addons. #30853, #30860 (@Mugen87)
Improve Chinese translation. #30887 (@linzhou559)
Examples

Clean up. #30820, #30979 (@Mugen87, @Methuselah96)
Added additional Rapier physics examples. #30818 (@NikLever)
Fix AR hit-test. #30866 (@mkeblx)
Use InstancedMesh in webgl_clipping_advanced. 2cb9218 (@mrdoob)
Fix WebXR Haptics example when entering VR from Oculus Browser button. #30859 (@arturitu)
Add external "3d tiles" globe example. #30883, #30907 (@gkjohnson)
Use post-processing and improve description in reverse depth buffer demo. #30941 (@CodyJasonBennett)
Add webgpu_caustics example and shadow revisions. #30962 (@sunag)
Call ImageBitmap.close() in webgl_loader_imagebitmap. #30977 (@Mugen87)
Addons

Global

Fix SSAA/TRAA state reset. #30838 (@Mugen87)
Clean up. #30917, #30918, #30953 (@satelllte, @Mugen87)
AfterImageNode

Fix usage of multiple nodes. #30834 (@Makio64)
GLTFLoader

Remove support detection for WebP and AVIF. #30864 (@Mugen87)
IFFParser

Fix missing Debbuger attribute declarations #30946 (@s-rigaud)
ImprovedNoise

Use MathUtils.lerp(). #30905 (@satelllte)
LottieLoader

Deprecated loader, inline library usage. #30896 (@Mugen87)
MD2CharacterComplex

Fix frontDeceleration attribute name. #30817 (@s-rigaud)
OutlinePass

Fix using with BatchedMesh. #30952 (@luigidenora)
PointerLockControls

Constant for mouse sensitivity #30966 (@satelllte)
RapierPhysics

Add heightfield support. #30906 (@andytriboletti)
RoomEnvironment

Use InstancedMesh. df3b15e (@mrdoob)
TileShadowNode

Fix shadow manual update. #30863 (@RenaudRohlinger)
TSLTranspiler

Add valid !=. #30890 (@s-rigaud)
Fix typo. 2edea69 (@sunag)
Water2Mesh

Fix missing material.transparent=true. #30892 (@sunag)
Editor

Fix selection box update when reparenting objects in hierarchy. #30904 (@lixinde)
Contributors
@andytriboletti
@mrdoob
@Makio64
@mkeblx
@sunag
@Methuselah96
@danrossi
@gkjohnson
@cabanier
@shlomnissan
@haxiomic
@arturitu
@arcs-
@Mugen87
@RenaudRohlinger
@satelllte
@CodyJasonBennett
@chirsz-ever
@luigidenora
@s-rigaud
@NikLever
@linzhou559
@cmhhelgeson
@Spiri0
@lixinde
@notgod6
@mlasala45
@rizzler329842
@rkreis-v
andytriboletti, mrdoob, and 27 other contributors
Assets
2
59 people reacted
r175
Mar 28
@Mugen87 Mugen87
 r175
 f230fe9
r175
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r174--r175
https://github.com/mrdoob/three.js/milestone/88?closed=1

Global
Remove deprecated code. #30621 (@Mugen87)
AnalyticLightNode
Fix call of setupShadowNode(). #30713 (@s-rigaud)
AnimationClip
Deprecate parseAnimation(). #30625 (@Mugen87)
ArrayElementNode
Optimize indexes. #30741 (@sunag)
AtomicFunctionNode
Add inline support. #30732 (@sunag)
Attributes
Fix null check. #30694 (@Mugen87)
Backend
Move trackTimestamp to parent class. #30714 (@s-rigaud)
BufferGeometry
Fix clone index data copy. #30680 (@s-rigaud)
Controls
Require element in connect(). #30772 (@mrdoob)
Earcut
Copy mapbox/earcut file into core libs. #30756 (@gkjohnson)
ExtrudeGeometry
Automatically clean shape data. #30750 (@mlasala45)
FileLoader
Avoid undefined for members. #30622 (@Mugen87)
ImageUtils
Add optional type parameter to getDataURL(). #30751 (@Mugen87)
Material
Add allowOverride. #30753 (@Mugen87)
MorphNode
Improve performance. #30742 (@sunag)
NodeBuilder
Add abstract reference for buildFunctionCode(). #30712 (@s-rigaud)
NodeMaterial
Add support for compute() integrated into the material. #30768 (@sunag)
OperatorNode
Fix notEqual() redundant bool conversion. #30740 (@sunag)
Renderer
Disallow render target resizing while in XR. #30738 (@cabanier)
ShadowMaskModel
Fix signatures. #30764 (@Mugen87)
TextureNode
Add blur() check and warning. #30722 (@sunag)
TSL
Simplify expression output. #30691 (@RenaudRohlinger)
Add samplerComparison. #30734 (@sunag)
Fix equal() inconsistent. #30777 (@sunag)
Allow max()/min() to take an arbitrary number of arguments. #30780 (@sunag)
Avoid name collisions. #30785 (@sunag)
Improve warnings. #30783 (@sunag)
Deprecated modInt() and minor fixes. #30790, #30796 (@sunag)
Add debug(). #30797 (@sunag)
Add while to Loop(). #30807 (@sunag)
Simplified Fn() layout. #30810 (@sunag)
Improve vec* checks and warnings. #30811 (@sunag)
WebGLBackend
Bring back 3D functionality for copyTextureToTexture(). #30584, #30644 (@zonkypop, @Mugen87)
WebGLRenderer
Refactor setRenderTargetTextures(). #30628 (@cabanier)
Fixed readRenderTargetPixelsAsync() readability check. #30672 (@greyb1t)
Fix reference to drawingBufferColorSpace. #30707 (@s-rigaud)
Fix setReversed() so reverseDepthBuffer: true works. #30809 (@haxiomic, @CodyJasonBennett)
WebGPUAttributeUtils
Use correct buffer offset for updateRanges. #30617 (@zonkypop)
Add int8/uint8 patch. #30749 (@sunag)
WebGPUBackend
Make copyTextureToTexture() work with 3D textures. #30618 (@zonkypop)
WebGPUConstants
Fix name of RG11B10UFloat. #30717 (@s-rigaud)
WebGPURenderer
Fix texture view caching and dispose event stacking #30647 (@RenaudRohlinger)
Honor material.outputNode if used with MRT. #30659 (@sunag)
RenderBundle support transparent objects. #30689 (@RenaudRohlinger)
RenderBundle use correct LightsNode. #30700 (@RenaudRohlinger)
Revisions for release. #30803 (@sunag)
WebGPUTextureUtils
Fix reference for BC4RSnorm. #30678 (@s-rigaud)
XRManager
Fix up AA for WebXR and use multisample extension only when needed. #30724 (@cabanier)
Add more integrated support for WebXR Layers. #30730 (@cabanier)
Manual

Move guides from old docs to manual. #30736, 49f25c6 (@Mugen87, @mrdoob)
Docs

Add more JSDoc. #30620, #30624, #30629, #30631, #30633, #30638, #30641, #30642, #30646, #30649, #30651, #30656, #30658, #30662, #30675, #30686, #30692, #30702, #30705, #30719, #30727, #30733, #30752, #30793 (@Mugen87)
Fix typings and typos. #30626, #30632, #30664, #30665, #30677, #30711, #30723, #30721, #30776, #30789, #30791 (@s-rigaud, @omahs)
Improve Chinese translation. #30683 (@kang-git)
Examples

Clean up. #30798, #30799 (@s-rigaud)
Cleanup volumetric lighting examples. #30660 (@sunag)
Improve webgpu_compute_geometry example. #30699 (@cmhhelgeson)
Avoid relying on implicit event parameter. #30792 (@s-rigaud)
Add new examples. #30695 (@lo-th)
Addons

AMFLoader

Fix materialId reference. #30668 (@s-rigaud)
AnimationClipCreator

Default to empty string for clip name. #30666 (@s-rigaud)
AsciiEffect

Avoid useless split operations. #30667 (@s-rigaud)
Fix values types. #30710 (@s-rigaud)
CSMShader

Add missing getPointShadow() argument. #30771 (@brentyi)
EXRLoader

Fix string comparison. #30709 (@s-rigaud)
GLTFExporter

Delete invalid and outdated fallback. #30744 (@Bajdzis)
GLTFLoader

Fix bad reference to PATH_PROPERTIES. #30669 (@s-rigaud)
LDrawLoader

Wrong call to parseModel(). #30670 (@s-rigaud)
Fix error message. #30801 (@s-rigaud
LUTImageLoader

Harmonize ctor. #30720 (@Mugen87)
LWOLoader

Fix method calls. #30802 (@s-rigaud)
MD2Loader

Clip creation requires additional argument. #30671 (@s-rigaud)
OculusHandModel

Fix reference to path attribute. #30679 (@s-rigaud)
ProgressiveLightMapGPU

Disclove potpack hidden behavior. #30716 (@s-rigaud)
PointerLockControls

Add unadjustedMovementoption to lock(). #30687 (@james090500)
USDZExporter

Reuse instantiated material for buildXform(). #30661 (@zphr)
USDZLoader

Fix Blob options. #30708 (@s-rigaud)
ViewHelper

Adjust viewport position for WebGPU renderer. #30735 (@Child-qjj)
VolumeSlice

Comment out broken code path. #30715 (@s-rigaud)
Editor

Fix publish. #30690 (@Mugen87)
Improve Chinese translation. #30787 (@linbingquan)
Add color space options for background textures. #30794 (@Mugen87)
Contributors
@mrdoob
@zphr
@sunag
@gkjohnson
@cabanier
@lo-th
@haxiomic
@brentyi
@greyb1t
@Mugen87
@Bajdzis
@RenaudRohlinger
@james090500
@CodyJasonBennett
@linbingquan
@kang-git
@s-rigaud
@Child-qjj
@cmhhelgeson
@omahs
@zonkypop
@mlasala45
mrdoob, zphr, and 20 other contributors
Assets
2
64 people reacted
r174
Feb 27
@Mugen87 Mugen87
 r174
 c6620ce
r174
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r173--r174
https://github.com/mrdoob/three.js/milestone/87?closed=1

Global
Improve ESLint setup. #30509, #30513, #30580 (@s-rigaud)
Animation
Rename frame parameter to xrFrame. #30558 (@Mugen87)
BatchedMesh
Deprecate old instancing render paths. #30550 (@gkjohnson)
GLSLNodeBuilder
Check texture type when declaring usampler3D/sampler3D uniforms. #30608 (@zonkypop)
MeshNormalNodeMaterial
Convert packed normal to working color space. #30590 (@WestLangley, @cmhhelgeson)
PMREMGenerator
Add size and position options to fromScene(). #30477 (@Mugen87, @Spiri0)
PMREMNode
Manage own generator, fix caching. #30504 (@Mugen87)
Renderer
Disable autoClear in the output pass. #30454 (@Mugen87)
Return self in init(). #30556 (@CodyJasonBennett)
RenderTarget
Fix copy of images. #30585 (@Mugen87)
SpriteNodeMaterial
Set transparent=true as default. #30435 (@sunag)
Fix scaleNode type conversion. #30545 (@sunag)
StructTypeNode
Fix inclusion when added to the layout. #30439 (@sunag)
TSL
Introduce RaymarchingBox and raymarchingTexture3D. #30495 (@sunag)
WebGLBackend
Configure scissor/viewport before clear. #30452 (@Mugen87)
Fix depth regression. #30527 (@Mugen87)
Optimize vertex state definition. #30562 (@Mugen87)
Only invalidate framebuffers on supported devices. #30606 (@Mugen87)
WebGLRenderer
Assign currentRenderState in renderer.compile(). #30607 (@cmhhelgeson)
WebGPUBackend
Add support for setStencilReference(). #30470 (@Mugen87)
Fix clear(). #30485 (@Mugen87)
WebGPURenderer
Fix clear for default framebuffer. #30457 (@RenaudRohlinger)
Add setOutputRenderTarget() #30459 (@sunag)
Fix info metrics. #30483 (@Mugen87)
Simplify clear color generation. #30486 (@Mugen87)
Fix color space of clear colors. #30488 (@Mugen87)
Honor polygonOffset with WebGPU backend. #30496 (@Mugen87)
Add tone-mapping/output color space support for WebXR. #30499 (@sunag)
Fix output depth struct. #30514 (@sunag)
Fix storage buffer binding update and 4 bytes alignment. #30529 (@RenaudRohlinger)
Support rotation of env maps. #30528 (@Mugen87, @sunag)
Fix storage buffer update range. #30532 (@RenaudRohlinger)
Fix mat2() arguments. #30543 (@RenaudRohlinger)
Add volumetric lighting. #30530 (@sunag)
Harmonize clear of MRT textures. #30586 (@Mugen87)
XRManager
Simplify MSAA setup. #30500 (@Mugen87)
Mark XR rendertarget as needing a resolve for depth or stencil. #30565 (@cabanier)
Manual

Clean up. #30480 (@fengT-T)
Docs

Improve JSDoc setup. #30430, #30443, #30449, #30453, #30460, #30461, #30466, #30542, #30611 (@Mugen87)
Fix typos and types. #30510, #30511, #30546, #30548, #30555, #30557, #30559, #30602, #30603
(@s-rigaud, @Mugen87)
Improve dispose guide. #30441, #30524 (@Mugen87, @catalin-enache)
Add more JSDoc. #30442, #30534, #30541, #30547, #30552, #30573, #30574, #30579, #30588, #30592, #30601, #30610, #30614, #30615 (@Mugen87)
Add instructions for improving editor auto-completion. #30444 (@Makio64)
Add Mattercraft to Wrappers and Frameworksguide. #30465 (@nyan-left)
Improve Chinese translation. #30475 (@haiyoucuv)
Improve LOD page. #30591 (@guiseek)
Improve Raycaster page. #30478 (@trusktr)
Improve displacementBias description. #30564 (@s-rigaud)
Examples

Clean up. #30432 (@Mugen87)
Update particle count to 500k in WebGPU compute example. #30455 (@Makio64)
Adjust volume instances demo to write to depth. #30464 (@gkjohnson)
Fix time usage. #30498 (@Mugen87)
Addons

3MFLoader

Fix parsing of assets with sub models. #30491 (@Jack-J-Young)
AfterImageNode

Refactor code and improve demo. #30433 (@Mugen87)
CCDIKSolver

Add blendFactor support. #30415 (@anishwij)
DDSLoader

Fix incorrect alpha when loading 24-bit uncompressed textures. #30598 (@miere43)
FBXLoader

Handle out-of-bounds material assignments. #30581 (@hybridherbst)
MTLLoader

Add support for displacement maps. #30508 (@krotalias)
OutlinePass

Honor original overrideMaterial. #30578 (@Mugen87)
Raymarching

Move raymarchingTexture3D to example and update webgpu_volume_perlin. #30531 (@sunag)
Reflector

Add forceUpdate. #30569 (@Shane-oo)
SelectionHelper

Ensure DOM cleanup. #30473 (@trusktr)
Timer

Add connect()/disconnect(). #30551 (@Mugen87)
TSL Transpiler

Support matrix types. #30501 (@Mugen87)
Support varying. #30506 (@Mugen87)
Support more matrix types, bool vectors. #30517 (@CodyJasonBennett)
Basic texture support. #30521 (@Mugen87)
Add support for discard. #30538 (@Mugen87)
Contributors
@Makio64
@trusktr
@sunag
@gkjohnson
@WestLangley
@cabanier
@hybridherbst
@miere43
@catalin-enache
@guiseek
@nyan-left
@Mugen87
@Jack-J-Young
@RenaudRohlinger
@fengT-T
@CodyJasonBennett
@krotalias
@haiyoucuv
@s-rigaud
@anishwij
@cmhhelgeson
@Shane-oo
@Spiri0
@zonkypop
Makio64, trusktr, and 22 other contributors
Assets
2
45 people reacted
r173
Jan 31
@Mugen87 Mugen87
 r173
 ee97ad2
r173
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r172--r173
https://github.com/mrdoob/three.js/milestone/86?closed=1

Global
Clean up. #30383 (@s-rigaud)
BatchedMesh
Fix bug in deleteGeometry(). #30304 (@jonathanzopes)
ChainMap
Avoid a redundant internal weak map. #30258 (@ycw)
ConstNode
Optimize indexes. #30388 (@sunag)
EventDispatcher
Obtain _listeners before if block. #30328 (@erasta)
Geometries
Reuse arrayNeedsUint32() from core. #30408 (@Mugen87)
GLSLNodeBuilder
Fix usage of flat qualifier. #30428 (@Mugen87)
ImageUtils
Always use image/png in getDataURL(). #30336 (@Mugen87)
Line
Fix index on intersection. #30424 (@jonathanzopes)
NodeBuilder
Rename .monitor to .observer. #30354 (@sunag)
NodeBuilderState
Update description. #30355 (@sunag)
Nodes
Optimize getCacheKey(). #30259 (@Mugen87)
Fix recursion with environment nodes. #30277 (@Mugen87, @sunag)
NodeMaterialObserver
Detect geometry exchange. #30409 (@Mugen87)
NodeUtils
Simplify getCacheKey(). #30303 (@Mugen87)
PMREMGenerator
Don't pollute node material scope. #30324 (@Mugen87)
PointsNodeMaterial
Improve implementation, replace InstancedPointsNodeMaterial. #30300 (@sunag)
PostProcessing
Allow usage with more than one instance. #30279 (@Mugen87)
RenderContexts
Introduce getForClear(). #30256 (@Mugen87)
Add missing properties. #30286 (@Mugen87)
Renderer
Fix viewport configuration of ArrayCamera. #30298 (@Mugen87)
Remove outdated comment. #30306 (@Mugen87)
Introduce colorBufferType. #30425 (@Mugen87)
RenderObject
Fix geometry key for morph targets. #30302 (@Mugen87)
Improve cache key computation when rendering shadows. #30316 (@Mugen87)
TSL
Fix optional parameter in Fn(). #30293 (@sunag)
Rename varying() to toVarying(), vertexStage() to toVertexStage(). #30356 (@sunag)
Add mat2 support. #30364, #30368 (@RenaudRohlinger)
Add missing atomicLoad support. #30371 (@RenaudRohlinger)
Add matrix operations support for floats. #30370 (@RenaudRohlinger)
Introduce array(). #30386 (@sunag)
Introduce struct(). #30394, #30426 (@sunag, @Spiri0)
VarNode
Fix getMemberType() reference. #30427 (@sunag)
VideoFrameTexture
Add new class for WebCodecs API. #30270 (@Mugen87, @maddanio)
Add isVideoFrameTexture flag. #30381 (@ycw)
WebGLBackend
Fix ArrayCamera pixel ratio. #30338 (@sunag)
Fix context parameter. #30413 (@Mugen87)
Fix depth formats. #30422 (@Mugen87, @cabanier)
WebGLBackground
Reset meshes in dispose(). #30257 (@Mugen87)
WebGPUAttributeUtils
Fix i16a/u16a patch. #30264 (@ycw)
WebGPUBackend
Fix Timestamp Query. #30299 (@ycw)
WebGPURenderer
Reduce memory churn when using chain maps. #30249 (@Mugen87)
Introduce .toConst(), Const(), Var(). #30251 (@RenaudRohlinger, @sunag)
Rename timeStampQuerySet to timestampQuerySet. #30289 (@ycw)
Derives timestamp buffer size from BigUint64Array. #30290 (@ycw)
Fix Occlusion Query logic. #30288 (@ycw, @sunag)
Fix shadow regression. #30307 (@RenaudRohlinger)
Add .outputType backend parameter. #30320 (@donmccurdy)
Fix clear alpha in WebGLBackend. #30329 (@RenaudRohlinger)
Improve ArrayCamera performance and fix uniforms. #30313, #30337 (@sunag)
Enable dynamic resizing of the cameras array of ArrayCamera. #30353 (@sunag)
Introduce TimestampQueryPool. #30359, #30375, #30393 (@RenaudRohlinger)
WebGPUTextureUtils
Improve _copyImageToTexture(). #30260 (@ycw)
WebXRManager
Do not try to init WebXRDepthSensing with cpu-optimized depth. #30241 (@dli7319)
Further improvements to WebXR layers feature testing. #30282 (@toji)
Safely check for XRWebGLBinding. #30319 (@zonkypop)
XRManager
Add XR manager for WebGPURenderer. #30346, #30348, #30349, #30358 (@Mugen87)
Add layers support. #30365, #30417 (@Mugen87)
Add MSAA support. #30378, #30418 (@Mugen87)
XRRenderTarget
Add new render target type for XR. #30369 (@Mugen87)
Manual

Fix OrbitControls usage in Offscreen Canvas demo. #29983 (@Arecsu)
Improve Chinese translation. #30294 (@evolify)
Docs

Add documentation of WebGPURenderer and related modules. #30244, #30246, #30250 (@Mugen87)
Improve BatchedMesh and InstancedMesh page. #30362 (@gkjohnson)
Improve BlendModes module. #30322 (@Mugen87)
Improve ConvexGeometry page. #30399 (@erasta)
Improve LineMaterial page. #29864 (@nyan-left)
Improve Matrix4 page. #30276 (@Mugen87)
Improve RawShaderMaterial page. #30431 (@atul-mourya)
Improve Scene page. #30357 (@Serum0017)
Improve Texture page. #30285 (@jirihon)
Improve Color Management guide. #30281 (@donmccurdy)
Make use of @deprecated tag in JSDoc. #30284 (@s-rigaud)
Improve JSDoc types. #30271, #30272, #30317, #30318, #30323, #30325, #30280, #30372, #30287, #30382 (@Mugen87, @s-rigaud)
Examples

Clean up. #30248, #30331, #30332, #30419 (@Methuselah96, @Mugen87)
Improve webgpu_lights_ies_spotlight example. #30243 (@mrdoob, @sunag)
Fix glossy material in webgl_geometry_teapot example. #30253 (@erich666)
Add raycaster helper external demo. #30262 (@Mugen87, @abernier, @gsimone)
Add webgpu_camera_array example. #30296, #30297 (@Mugen87)
Fix video decoder stalls issue in webgpu_video_frame example. #30385 (@ycw)
Combine LUT with coffee smoke demo. #30390 (@Mugen87)
Addons

CCDIKSolver

Fix algorithm broken link. #30266 (@satelllte)
GLTFLoader

Remove redundant decay assignment. #30411 (@s-rigaud)
Improve existing JSDoc. #30412 (@s-rigaud)
InteractiveGroup

Add disconnect(). #29975 (@bbsimong, @Mugen87)
MeshGouraudMaterial

Deprecate module. #30314 (@Mugen87)
OutputPass

Support THREE.CustomToneMapping. #30335 (@samposoft)
TextGeometry

Remove deprecated code. #30315 (@Mugen87)
TSLEncoder

Fix transpilation issues. #30410 (@Mugen87)
WaterMesh

Improve lighting support. #30247 (@sunag)
Contributors
@abernier
@mrdoob
@maddanio
@sunag
@Methuselah96
@gkjohnson
@erich666
@toji
@ycw
@cabanier
@donmccurdy
@gsimone
@samposoft
@nyan-left
@erasta
@Mugen87
@evolify
@Arecsu
@RenaudRohlinger
@atul-mourya
@jirihon
@satelllte
@dli7319
@s-rigaud
@jonathanzopes
@Spiri0
@zonkypop
@Serum0017
abernier, mrdoob, and 26 other contributors
Assets
2
49 people reacted
r172
Dec 31, 2024
@Mugen87 Mugen87
 r172
 79497a2
r172
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r171--r172
https://github.com/mrdoob/three.js/milestone/85?closed=1

Global
Remove deprecated code. #30004 (@Mugen87)
Clean up. #30078, #30119, #30138, #30143, #30176 (@s-rigaud, @ycw)
CameraHelper
Fix usage with WebGPU. #30136 (@AlaricBaraou)
ConditionalNode
Fix setup process. #30229 (@sunag)
GaussianBlurNode
Fix custom uv #30232 Merged
LightsNode
Fix cache key. #30045 (@Mugen87, @sunag)
Line2NodeMaterial
Fix usage of optional nodes. #30107 (@s-rigaud)
LineDashedNodeMaterial
Fix node references. #30175 (@ycw)
Node
Add customCacheKey(). #30062 (@sunag)
Ensure that the child nodes are processed first for events. #30228 (@sunag)
Nodes
Ensure getBackgroundNode() and getEnvironmentNode() only return nodes. #30169 (@Mugen87)
NodeUtils
Add getDataFromObject(). #30171 (@sunag)
PMREMGenerator
Fix fromScene() back-side materials. #30063 (@sunag)
PropertyBinding
Fix versioning scheme determination. #30054 (@Mugen87)
ReflectorNode
Force autoClear. #30199 (@sunag)
No cache event if bounces=false. #30231 (@sunag)
RendererUtils
Honor fog. #30178 (@Mugen87)
ShadowBaseNode
Fix CSM shadowWorldPosition. #30060 (@sunag)
ShadowNode
Fix updateMatrices sequence. #30064 (@sunag)
Ensure background does not influence shadow map. #30170 (@Mugen87)
SkinningNode
Fix previousBoneMatrices. #30161 (@sunag)
TextureNode
Rename uv() to sample(). #30061 (@sunag)
Fix matrix update. #30200 (@sunag)
Improve error message. #30215 (@sunag)
TSL
Improve fog approach. #30080, #30092 (@sunag)
Add texture_depth_multisampled_2d for wgslFn. #30082 (@sunag)
Fix positionWorld used in material.positionNode and fragment-stage. #30105 (@sunag)
Vertex shader revision. #30108, #30147 (@sunag)
Add missing export. #30129 (@Methuselah96)
Overloaded atan2 to atan. #30131 (@sunag)
More consistent names shadowPositionWorld, materialAO. #30152 (@sunag)
GLSL alias functions. #30150 (@sunag)
Add vertexStage() function. #30173 (@sunag)
Use correct elementType with WorkgroupInfoNode. #30222 (@RenaudRohlinger
UniformArrayNode
Add support for mat2, mat3 and mat4 types. #30051 (@holtsetio)
Fix getNodeType(). #30058 (@sunag)
UniformGroup
Delete unused file. #30002 (@Mugen87)
WebGLRenderer
Add transmission render target scale. #30018 (@michaeldll)
Allow for binding and rendering into a 2d render target mipmap. #29844 (@gkjohnson)
WebGLTextureUtils
Fix typo. #30238 (@boytchev)
WebGPURenderer
Fix filterable depth textures. #30023 (@sunag)
Revert onSubmittedWorkDone usage in timestamp queries. #30031 (@RenaudRohlinger)
Add onBeforeShadow() and onAfterShadow(). #30032 (@RenaudRohlinger)
Fix blending opacity in shadows. #30081 (@sunag)
Fix support for non-indexed BatchedMesh. #30084 (@RenaudRohlinger)
Fix hardware clipping issues. #30083 (@RenaudRohlinger)
Fix getArrayBufferAsync() in WebGPUBackend. #30132 (@RenaudRohlinger)
Rename PostProcessingUtils to RendererUtils. #30172 (@sunag)
Fix and improve the dynamic updating of the scene nodes cache. #30180 (@sunag)
Introduce RenderTarget3D and RenderTargetArray. #30155 (@RenaudRohlinger)
Disable fog in shadow-material. #30204 (@sunag)
Fix depthTest with enabled logarithmic depth buffer. #30214 (@sunag)
Respect TypedArray in StorageInstancedBufferAttribute. #30218 (@RenaudRohlinger)
WebXRManager
Improve WebXR layers feature testing. #30112 (@toji)
WGSLNodeBuilder
Sampler for compute shader. #30033 (@Spiri0)
Manual

Improve post processing guide. #30098 (@ChenKuan1110)
Update material feature table. #30164 (@s-rigaud)
Docs

Add JSDoc config. #29984, #30076 (@Mugen87, @s-rigaud)
Improve documentation of the new node material. #29984, #30000, #30001, #30009, #30013, #30012, #30020, #30025, #30027, #30037, #30041, #30038, #30046, #30049, #30055, #30067, #30075, #30079, #30087, #30093, #30095, #30100, #30103, #30109, #30110, #30115, #30117, #30123, #30135, #30137, #30142, #30153, #30157, #30159, #30163, #30167, #30162 (@Mugen87, @s-rigaud, @sunag, @cmhhelgeson)
Improve documentation of WebGPURenderer and related modules. #30182, #30188, #30194, #30213, #30221, #30224 (@Mugen87)
Improve ConvexHull page. #30239 (@ycw)
Improve Loader page. #29999 (@NeelDigonto)
Improve Material page. #30043, #30059, #30121, #30118, #30233, #30235 (@borisghidaglia, @Mugen87)
Improve Chinese translation. #30205 (@puxiao)
Improve French translation. #30019 (@s-rigaud)
Fix code blocks occasionally lacking white-space in Firefox. #30036 (@mrxz)
Examples

Clean up. #29997, #30015, #30106, #30146, #30145, #30144 (@s-rigaud)
Remove MMD modules. #30003 (@Mugen87)
Add webgpu_lines_fat_raycasting example. #30030 (@RenaudRohlinger)
Add background to webgpu_pmrem_scene. #30116 (@Spiri0)
Restore webgpu_compute_audio. #30139 (@sunag)
Removing antialias from webgpu_backdrop_water. #30206 (@sunag)
Addons

DDSLoader

Add 24 bit uncompressed RGB support. #30010 (@sam6321)
LineSegments2

Fix raycast() . #30016 (@Samsy)
OrbitControls

Add keyRotateSpeed. #29988 (@bbsimong)
TiledLightsNode

Fix cache-key performance. #30130 (@sunag)
Tests

Node Editor

Improve imports. #29998 (@linbingquan)
Editor

Fix vertex normals helper regression. #30069 (@Mugen87)
Add Farsi language. #30196 (@pkpedram)
Derives language labels using Intl.DisplayNames. #30237 (@ycw)
Contributors
@sunag
@Methuselah96
@gkjohnson
@toji
@ycw
@puxiao
@Samsy
@sam6321
@AlaricBaraou
@mrxz
@Mugen87
@RenaudRohlinger
@michaeldll
@holtsetio
@linbingquan
@borisghidaglia
@ChenKuan1110
@s-rigaud
@NeelDigonto
@cmhhelgeson
@Spiri0
@boytchev
@pkpedram
sunag, Methuselah96, and 21 other contributors
Assets
2
31 people reacted
r171
Nov 29, 2024
@Mugen87 Mugen87
 r171
 2898f5b
r171
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r170--r171
https://github.com/mrdoob/three.js/milestone/84?closed=1

Global
Codesplit WebGL/WebGPU entrypoints. #29404, #29644 (@CodyJasonBennett, @RenaudRohlinger)
Introduce three.tsl.js. #29948 (@sunag)
Improve import style of MathUtils. #29943 (@WestLangley)
AnalyticLightNode
Reset shadowNode after dispose. #29939 (@sunag)
Audio
Ensure progress is reset in onEnded(). #29930 (@Jian-Nam)
Override copy() and clone() to include missing properties. #2996 (@Byongho96)
BatchedMesh
Better error handling. #29790 (@Makio64)
BlendModes
Added blend* prefix. #29897 (@sunag)
BufferGeometry
Fix setFromPoints() when updating with smaller point sets. #29956 (@rotu)
ColorManagement
Support treeshaking. #29816 (@linbingquan)
GLSLNodeBuilder
Fix color space regression. #29945 (@Mugen87)
Fix varying color type. #29950 (@sunag)
Line2NodeMaterial
Fix broken dash. #29835 (@Mugen87)
Add opacity support using backdrop. #29979 (@sunag)
Materials
Revert static types of builtins materials. #29789 (@RenaudRohlinger)
NodeMaterial
Only call setupDepth() with active depth buffer. #29799 (@Mugen87)
Add .castShadowNode and .receivedShadowNode. #29840 (@sunag)
Fix getAlphaHashThreshold() properties conflict. #29977 (@sunag)
PMREMGenerator
Add fromSceneAsync(). #29951 (@sunag)
Add optional renderTarget in fromScene(). #29959 (@sunag)
PostProcessing
Fix PostProcessingUtils import. #29801 (@Mugen87)
Harmonize node type. #29823 (@Mugen87)
Renderer
Fix getShaderAsync(). #29832 (@Mugen87)
Add hasInitialized(). #29937 (@Mugen87)
Add initTexture(). #29947 (@Mugen87)
RenderObjects
Force update if geometry has changed. #29807, #29836, #29873 (@sunag)
Spherical
Use MathUtils.clamp() for makeSafe(). #29824 (@linbingquan)
TSL
Add shadows. #29838 (@sunag)
Introduce instance() for custom use #29911 (@sunag)
Introduce attributeArray() and instancedArray(). #29881 (@sunag)
Return pass() texture if available in convertToTexture(). #29957 (@sunag)
Deprecated storageObject(). #29982 (@sunag)
Vector2/3/4
Use MathUtils.clamp() internally. #29812, #29929 (@satelllte, @mrdoob)
WebGLBackground
Add dispose(). #29858 (@Mugen87)
WebGLGeometries
Don't upload morph target attributes. #29915 (@mrxz)
WebGLRenderer
Add support for copying mipmap data between textures. #29769 (@gkjohnson)
WebGPUAttributeUtils
Fix updateAttribute() when using range. #29967 (@holtsetio)
WebGPUBackend
Simplify Timestamp Queries and ensure work done. #29970 (@RenaudRohlinger)
WebGPURenderer
Make sure default instance of CompressedTexture works. #29788 (@Mugen87)
Implement ClippingGroup object. #28237, #29833 (@aardgoose)
Make Animation WebXR compatible. #29783 (@Mugen87)
Hardware clipping support. #28578 (@aardgoose)
Added support for .wrap* using biquadraticTexture. #29828, #29846 (@sunag)
Handle OutOfMemory in timestamp tracking. #29857 (@RenaudRohlinger)
Fix OffscreenCanvas support in WebGL. #29867 (@RenaudRohlinger)
Per "texture set" bindGroup caching. #29845 (@aardgoose)
Logarithmic Depth Buffer rename/revision. #29870 (@PoseidonEnergy)
Fix ImageBitmap flip in WebGLBackend. #29866 (@RenaudRohlinger, @sunag)
Fix shadowPositionNode cache. #29921 (@sunag)
Add PointShadowNode. #29849 (@sunag)
Fix globals usage to improve node support. #29919 (@whatisor)
Fix integer uniforms. #29976 (@holtsetio)
Fix viewport/scissor after copyFramebufferToTexture(). #29978 (@sunag)
Add SpotLight.map support. #29989 (@sunag)
Shadow fixes. #29991 (@sunag)
Add missing export NodeAccess. #29993 (@RenaudRohlinger)
Add video and storage 2D Texture textureLoad() support. #29992 (@RenaudRohlinger)
WebGPUTextureUtils
Fix dispose() of VideoTexture. #29944 (@Mugen87)
WGSLNodeBuilder
Improve NearestFilter support. #29910 (@sunag)
Documentation

Improve BatchedMesh page. #29803 (@s-rigaud)
Improve Clock page. #29805 (@s-rigaud)
Improve GLTFExporter page. #29809 (@Mugen87)
Improve Renderer page. #29804 (@s-rigaud)
Fix typo in loader pages. #29848 (@satelllte)
Improve French translation. #29901, #29902 (@satelllte)
Improve Korean translation. #29885, #29918 (@mmjinglin163)
Manual

Fix loaderArrayLoadRE regex to allow spaces before square bracket. #29820 (@mrxz)
Examples

Clean up. #29792, #29877, #29932, #29936, #29972 (@linbingquan, @Mugen87)
Improve DOM building in index.html. #29791 (@linbingquan)
Improve webgpu_postprocessing_ao example. #29843 (@Mugen87)
Improve webgpu_postprocessing_ssr example. #29878 (@Mugen87)
Improve webgpu_postprocessing_sobel example. #29934 (@Mugen87)
Fix loader config in webgl_renderer_pathtracer. #29987 (@Zelif)
Addons

ArcballControls

Add enableFocus. #29871 (@kxxhan)
CSMShadowNode

Remove name collision. #29811 (@Mugen87)
DecalGeometry

Add default parameters. #29868 (@Mugen87)
GTAONode

Add resolutionScale. #29826 (@Mugen87)
KTX2Loader

Fix minFilter default for untranscoded compressed textures. #29904 (@donmccurdy)
LineGeometry

Override setFromPoints(). #29681 (@felixwri)
OrbitControl

Fixed rotation toggle in KeyDown handler. #29834 (@i3ene, @Mugen87)
PointerLockControls

Remove vendor prefixes for MouseEvent.movement props. #29802 (@satelllte)
SceneOptimizer

Fix toBatchedMesh() materials. #29935 (@AlaricBaraou)
SSRNode

Add temporary fix for Chrome. #29875 (@Mugen87)
Support logarithmic depth. #29941 (@Mugen87)
StereoCompositePassNode

Fix state reset/restore. #29806 (@Mugen87)
TiledLightsNode

Fix reflectedLight declaration sequence. #29874 (@sunag)
TSL Transpiler

Adding various fixes. #29958 (@sunag)
UVsDebug

Clean up. #29794 (@linbingquan)
WebGPU

Remove GPUShaderStage hack. #29933 (@Mugen87)
Fix navigator usage. #29965 (@Mugen87)
Tests

Use absolute delta value when comparing against tolerance. #29946 (@mrxz)
Contributors
@mrdoob
@rotu
@Makio64
@sunag
@Zelif
@gkjohnson
@WestLangley
@donmccurdy
@whatisor
@AlaricBaraou
@mrxz
@Mugen87
@RenaudRohlinger
@aardgoose
@satelllte
@holtsetio
@CodyJasonBennett
@linbingquan
@kxxhan
@s-rigaud
@Byongho96
@Jian-Nam
@mmjinglin163
@felixwri
@i3ene
@PoseidonEnergy
mrdoob, rotu, and 24 other contributors
Assets
2
42 people reacted
r170
Oct 31, 2024
@Mugen87 Mugen87
 r170
 beab9e8
r170
https://github.com/mrdoob/three.js/wiki/Migration-Guide#r169--r170
https://github.com/mrdoob/three.js/milestone/83?closed=1

Global
Move some WebGPU modules from core to addons. #29511 (@Mugen87)
BatchedMesh
Add deleteGeometry(). #29523 (@gkjohnson)
Add optimize(). #29527 (@gkjohnson)
Fix renderer.info.render when using multidraw. #29532 (@agargaro)
Add support for resizing instance count, geometry size. #29577 (@gkjohnson)
Fix cases where calling optimize() can result in inconsistent state. #29624 (@gkjohnson)
Consolidate internal geometry information. #29687 (@gkjohnson)
More cleanup. #29695 (@gkjohnson)
BufferGeometry
Check for existing attribute in setFromPoints(). #29696 (@Mugen87)
CDLNode
Add node class for ASC Color Decision List (CDL) v1.2. #29510 (@donmccurdy)
ColorManagement
Add ColorManagement.define( { ... } ). #29450 (@donmccurdy)
Fix rendering to linear spaces. #29543 (@donmccurdy)
CompressedArrayTexture
Fix failing on Android and Meta Quest. #29566 (@RenaudRohlinger)
CylinderGeometry
Fix case where triangles are missing with multiple height segments. #29728 (@gkjohnson)
Nodes
Avoid vector reuse in luminance() input. #29540 (@donmccurdy)
Fixes and improvements for reflector and gaussianBlur. #29619 (@sunag)
NodeMaterial
Introduce .geometryNode and jelly example. #29551 (@sunag)
Add support for alphaHash. #29757 (@Mugen87)
NodeMaterialObserver
Fix buffer resize when transmission is used. #29735, #29737 (@sunag)
PassNode
Clean up. #29733 (@linbingquan)
PostProcessing
Only request depth buffer when necessary. #29563 (@Mugen87)
Harmonize node update type. #29564 (@Mugen87)
Add getScreenPosition(). #29599 (@Mugen87)
Add method for normal reconstruction. #29703 (@Mugen87)
PhysicalLightingModel
Cleanup evalIridescence. #29702 (@sunag)
RectAreaLightNode
Fix update(). #29771 (@Mugen87)
ReflectorNode
Remove getTextureNode(). #29609 (@Mugen87)
Add getDepthNode(). #29621 (@Mugen87)
Added missing nodeObject. #29627 (@sunag)
Fix projection matrix computation for WebGL. #29630 (@Mugen87)
Renderer
Added sync compute() support. #29547 (@sunag)
ScriptableNode
Rename global to ScriptableNodeResources. #29736 (@scottmas, @sunag)
ShadowNode
Separate the shadow map creation and use from AnalyticLightNode. #29567 (@aardgoose)
SpriteNodeMaterial
Size attenuation support orthographic camera. #29517 (@RenaudRohlinger)
Texture
Always generate mipmaps when generateMipmaps is true. #29677 (@gkjohnson)
TSL
Deprecated temp(). #29516 (@sunag)
Introduce pointer | WGSL ptr support. #29552 (@sunag)
Introduce time. #29557 (@sunag)
Fix exponential float conversion. #29562 (@sunag)
Support defined color spaces in ColorSpaceNode. #29694 (@donmccurdy)
Add function for BPCEM. #29773 (@Mugen87)
Vector4
Add divide(). #29759 (@kristiker)
WebGLBackend
Fix type conversion in transform feedback. #29554 (@sunag)
WebGLRenderer
sRGB decoding for VideoTexture emissiveMap. #29657 (@donmccurdy)
Correctly generate mipmaps for 3D & Array RenderTargets. #29678 (@gkjohnson)
Support render target textures in copyTextureToTexture(). #29662 (@Mugen87)
Copy set of layers when copying 3d texture data. #29699 (@gkjohnson)
Stable reversed Z buffer implementation. #29579 (@eXponenta)
Allow for copying 2d targets to and from layers of 3d textures. #29710 (@gkjohnson)
WebGLTextures
Ensure depth texture properties are deleted. #29697 (@Mugen87)
WebGPURenderer
Fix NodeLibrary logic for minified builds. #29501 (@RenaudRohlinger)
Fixed shadows not rendering correctly with logarithmicDepthBuffer. #29447, #29561 (@PoseidonEnergy)
Instance sprite example. #29503 (@RenaudRohlinger)
Ignore diagnostic() method in Deno. #29522 (@Mutefish0)
Add support for renderer without depth and stencil buffers. #29533 (@RenaudRohlinger)
Fix premultiplied alpha with clear colors. #29538 (@Mugen87)
Add support for geometry without attributes. #29576 (@RenaudRohlinger)
Introduce PostProcessingUtils. #29595, #29598 (@sunag)
Remove obsolete code. #29596 (@aardgoose)
Fix missing updates to geometry attributes. #29589 (@RenaudRohlinger)
Introducing IndirectStorageBufferAttribute. #29594 (@Spiri0, @sunag)
Introduce indirect drawing support. #29615 (@sunag)
Fix uniform/texture index allocation for WebGL backend. #29622 (@aardgoose)
Remove useless call in WebGL fallback. #29631 (@aardgoose)
Introduce TiledLighting. #29642, #29701, #29722, #29723 (@sunag)
Fix pipeline cache key. #29685 (@sunag)
Introduce waitForGPU. #29686 (@RenaudRohlinger)
Add double-side transmission. #29705, #29718 (@sunag)
Add wgsl comment tag. #29709 (@linbingquan)
Support Scene.backgroundRotation. #29762 (@Mugen87)
Improve post-rendering usage of copyFramebufferToTexture(). #29729 (@sunag)
WebGPURenderer: Handle Device Lost Event. #29767 (@RenaudRohlinger)
WebGPUTextureUtils
Fix usage of Texture.anisotropy. #29654 (@Mugen87)
WGSLNodeFunction
Ignore convertion of unknown types. #29724 (@sunag)
WebXRManager
Inherit active layers from camera. #29742 (@mrxz)
Documentation

Improve documentation about color management. #29545 (@donmccurdy)
Improve Chinese translation. #29620, #29643 (@ShanHaiSiLu, @puxiao)
Improve Korean translation. #29649, #29731 (@sungpaks, @seopyoon)
Docs: Improve Japanese translation. #29665 (@sawa-zen)
Upgrade prettify.js. #29633 (@Mugen87)
Fix typos. #29716 (@s-rigaud)
Add copy button to non-inline code snippets. #29700 (@snowiewdev)
Manual

Improve Prerequisites page. #29616 (@DevinCLane)
Improve Lights page. #29756 (@Nokic233)
Examples

Clean up. #29513, #29600, #29672, #29738, #29743, #29748 (@linbingquan, @Mugen87)
Fix shadow map enabled in webgpu_shadowmap example. #29520 (@sunag)
Improve webgl_postprocessing_fxaa example. #29525 (@linbingquan)
Fix shadow map enabled in webgpu_instancing_morph example. #29553 (@sunag)
Fix node imports. #29556 (@sunag)
Fix webgpu_particles example. #29555 (@sunag)
Improve anti-aliasing quality of FXAA implementations. #29524 (@swift502)
Fix shadows in outline demo. #29565 (@Mugen87)
Fix webgpu_tsl_procedural_terrain warning. #29574 (@sunag)
Added hashBlur and improve webgpu_backdrop_area example. #29606, #29614 (@sunag)
Removed unused textures. #29618 (@mrdoob)
Clean up TSL editor example. #29669 (@donmccurdy)
Add *Node suffix. #29719 (@sunag)
Deprecate MMD modules. #29698 (@Mugen87)
Remove CinematicCamera. #29750 (@Mugen87)
Remove raymarching GLSL demo. #29774 (@Mugen87)
Addons

3MFLoader

Add preliminary support for loading Implicit Functions. #29667 (@zalo)
AfterimagePass

Use copy shader. #29691 (@Mugen87)
BloomNode

Remove redundant clears. #29704 (@Mugen87)
CSM

Add WebGPU version. #29610 (@aardgoose, @Mugen87)
CSSRenderer

Ensure removing CSS objects works within iFrames. #29663 (@yomotsu)
DecalGeometry

Support geometries without normals. #29536 (@Mugen87)
FBXLoader

Improve transparency handling. #29544, 48f5603 (@Mugen87)
GaussianBlurNode

Introduce premultipliedGaussianBlur. #29604 (@sunag)
Remove useless check. #29611 (@Mugen87)
GLTFExporter

Add support for WebGPURenderer. #29509 (@donmccurdy)
Better defaults for metallic and roughness factors. #29692, 48e6e2e (@Mugen87, @mrdoob)
GLTFLoader

Add KTX2 mime type support in getImageURIMimeType(). #29746 (@puxiao)
GTAONode

Fix AO with WebGL backend. #29593 (@Mugen87)
KTX2Exporter

Fix metadata, add example. #29541 (@donmccurdy)
KTX2Loader

Support transcoding UASTC HDR to BC6H and RGBA16. #29730 (@donmccurdy)
LDrawLoader

Add WebGPU support. #29752 (@Mugen87)
LensflareNode

Add FX class for bloom-based lens flare effects. #29715 (@Mugen87)
NURBSCurve

Add toJSON() and fromJSON(). #29514 (@canxerian)
OutlineNode

Add FX class for rendering selective outlines. #29575, #29583 (@Mugen87, @sunag)
ProgressiveLightMap

Remove usage of THREE namespace. #29747 (@Mugen87)
Add WebGPU version. #29749 (@Mugen87)
RectAreaLightTextureLib

Fix DataTexture usage. #29717 (@s-rigaud)
SMAANode

Add FX class for Subpixel Morphological Anti-Aliasing. #29559 (@Mugen87)
SSAAPassNode

Clean up. #29647 (@Mugen87)
SSRNode

Add FX class for Screen Space Reflections. #29597, #29605 (@Mugen87)
SSRPass

Ensure metalness pass is not affected by fog and background. #29585 (@Mugen87)
TextureHelper

Add WebGPU version. #29518 (@Mugen87)
TRAAPassNode

Add FX class for Temporal Reprojection Anti-Aliasing. #29636, #29671 (@Mugen87)
TransformControls

Fix dispose(). #29512 (@Mugen87)
Add min/max constraints. #29602 (@Makio64)
USDZExporter

Add support for WebGPURenderer. #29507 (@Mugen87)
WaterMesh

Fix planar offset - WebGPU. #29626 (@sunag)
WebGPUTextureUtils

Disable uv transform. #29680, #29684 (@Mugen87)
Wireframe

Add WebGPU version. #29534 (@Mugen87)
Node Editor

Update flow.module.js - fix zoom. #29508 (@sunag)
Add normalMap node. #29652 (@hybridherbst)
Editor

Fixed editor not loading on Chrome 129.0.6668.100 due to import maps definitions location. e754fce (@mrdoob)
Contributors
@mrdoob
@zalo
@yomotsu
@Makio64
@sunag
@gkjohnson
@canxerian
@donmccurdy
@scottmas
@hybridherbst
@puxiao
@sawa-zen
@DevinCLane
@seopyoon
@mrxz
@eXponenta
@Mugen87
@Mutefish0
@RenaudRohlinger
@aardgoose
@linbingquan
@swift502
@kristiker
@s-rigaud
@agargaro
@ShanHaiSiLu
@Spiri0
@snowiewdev
@Nokic233
@PoseidonEnergy
@sungpaks
mrdoob, zalo, and 29 other contributors
Assets
2
48 people reacted
