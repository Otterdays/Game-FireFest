# Three.js Knowledge Base: r160 to r179

**Purpose**: Comprehensive documentation of Three.js advancements and changes from r160 to r179 for Fire-Fest development reference.

**Last Updated**: December 2024  
**Coverage**: Three.js r160 → r179 (Latest Stable)

---

## 📋 Table of Contents

- [r160 - December 22, 2023](#r160---december-22-2023)
- [r161 - January 31, 2024](#r161---january-31-2024)
- [r162 - February 29, 2024](#r162---february-29-2024)
- [r163 - March 29, 2024](#r163---march-29-2024)
- [r164 - April 26, 2024](#r164---april-26-2024)
- [r165 - May 31, 2024](#r165---may-31-2024)
- [r166 - July 2, 2024](#r166---july-2-2024)
- [r167 - August 1, 2024](#r167---august-1-2024)
- [r168 - August 30, 2024](#r168---august-30-2024)
- [r169 - September 26, 2024](#r169---september-26-2024)
- [r170 - October 31, 2024](#r170---october-31-2024)
- [r171 - November 29, 2024](#r171---november-29-2024)
- [r172 - December 31, 2024](#r172---december-31-2024)
- [r173 - January 31, 2025](#r173---january-31-2025)
- [r174 - February 27, 2025](#r174---february-27-2025)
- [r175 - March 28, 2025](#r175---march-28-2025)
- [r176 - April 23, 2025](#r176---april-23-2025)
- [r177 - May 30, 2025](#r177---may-30-2025)
- [r178 - June 30, 2025](#r178---june-30-2025)
- [r179 - August 1, 2025](#r179---august-1-2025)
- [Key Features Summary](#key-features-summary)
- [Migration Notes](#migration-notes)
- [Fire-Fest Implementation Notes](#fire-fest-implementation-notes)

---

## r160 - December 22, 2023

### 🔥 **Major Changes**

#### **Global**
- **Clarified warning messages** - Better developer experience
- **Removed deprecated code** - Cleanup of legacy APIs

#### **ImageBitmapLoader**
- **Cache promises** - Deduplicate requests for better performance

#### **Quaternion**
- **Fixed fromBufferAttribute()** - Added missing _onChangeCallback()
- **Enhanced setFromEuler()** - Added default parameter support
- **Optimized slerp()** - Removed redundant callback

#### **RectAreaLight**
- **Float texture support** - Only use if linear interpolation is supported

#### **Shaders**
- **Removed unused defines** - Cleaner shader code

#### **Sphere**
- **Added isSphere flag** - Better type checking

#### **Triangle**
- **Enhanced getBarycoord()** - Returns null for degenerated triangles
- **Improved getInterpolation()** - Better degenerate triangle handling

#### **WebGLRenderer**
- **Fixed copyTextureToTexture3D()** - Better level mipmap support
- **Added WEBGL_clip_cull_distance** - Enhanced clipping support
- **AgX Tone Mapping** - New tone mapping algorithm

#### **WebGLShadowMap**
- **Dispose unique materials** - Better memory management

#### **WebGLTextures**
- **Direct capability evaluation** - Better performance

#### **WebGLUniformsGroups**
- **Fixed 3x3 to 3x4 matrix conversion** - Better UBO support
- **Boolean support in UBOs** - Enhanced uniform handling
- **Array support in UBOs** - Better uniform array management

### 🎨 **New Features**

#### **AfterImageNode**
- New FX class for after image effects

#### **GaussianBlurNode**
- Alpha channel support
- Reduced overhead for better performance

#### **GroundedSkybox**
- Replacement for GroundProjectedSkybox
- Fixed UV flipping issues

#### **GTAOPass**
- New AO post-processing pass (replaces HBAOPass)
- Improved shaders and examples

#### **MathNode**
- New `cbrt()` function for cube root calculations
- Added `lengthSq()` function

#### **MeshPostProcessingMaterial**
- New material for physically correct AO effects

#### **MeshSSSNodeMaterial**
- Node material supporting Subsurface Scattering (SSS)

#### **NURBSVolume**
- New class for volumetric NURBS

#### **ReflectorNode**
- New node class for planar realtime reflections

#### **RotateNode**
- New node with remapping functions

#### **ToneMappingNode**
- Support for AgXToneMapping

### 🔧 **WebGPU Improvements**
- **WebGPURenderer**: Fixed alpha canvas issues
- **Geometry compatibility**: Better attribute handling
- **KTX compressed textures**: WebGL backend support
- **MSAA support**: Multi-sample anti-aliasing in WebGL backend
- **Post-processing**: Enhanced WebGL backend support
- **Wireframe support**: WebGL backend compatibility
- **Compute shader support**: Partial WebGL backend implementation
- **Timestamp queries**: WebGPU support
- **Anisotropy support**: WebGL backend improvements

### 📚 **Documentation & Examples**
- **Improved translations**: Chinese language support
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - `webgpu_custom_fog` with TriNoise3D
  - `webgpu_postprocessing_anamorphic` with AnamorphicNode
  - `webgpu_backdrop_water` enhancements

---

## r161 - January 31, 2024

### 🔥 **Major Changes**

#### **Global**
- **Remove deprecated code** - Cleanup of legacy APIs
- **Remove deprecated build files** - Streamlined build process

#### **Audio System**
- **Enhanced setDetune()** - More robust audio detuning functionality

#### **BatchedMesh**
- **Fixed active state handling** - Proper bounding box calculations
- **Improved performance** - Better field return accuracy

#### **BufferAttribute**
- **Deprecation warnings** - Better developer experience with warnOnce()

#### **InterleavedBufferAttribute**
- **New methods**: `getComponent()` and `setComponent()` for better attribute manipulation

#### **Material System**
- **Alpha to coverage** - Added define for better transparency handling
- **Clipping & alpha test anti-aliasing** - Enhanced visual quality

#### **PerspectiveCamera**
- **New methods**: `getViewBounds()` and `getViewSize()` for better camera control

#### **WebGL Enhancements**
- **WebGLRenderer**: Added required gamut mapping for AgXToneMapping
- **WebGLProgram**: Better shader compilation error reporting
- **WebGLPrograms**: Fixed fogExp2 parameter and improved UV attribute handling
- **WebGLTextures**: Added filter check for float textures

#### **WebXR**
- **Depth sensing support** - Enhanced AR/VR capabilities

### 🎨 **New Features**

#### **AfterImageNode**
- New FX class for after image effects

#### **GaussianBlurNode**
- Alpha channel support
- Reduced overhead for better performance

#### **GroundedSkybox**
- Replacement for GroundProjectedSkybox
- Fixed UV flipping issues

#### **MathNode**
- New `cbrt()` function for cube root calculations
- Added `lengthSq()` function

#### **MeshPostProcessingMaterial**
- New material for physically correct AO effects

#### **MeshSSSNodeMaterial**
- Node material supporting Subsurface Scattering (SSS)

#### **NURBSVolume**
- New class for volumetric NURBS

#### **ReflectorNode**
- New node class for planar realtime reflections

#### **RotateNode**
- New node with remapping functions

#### **ToneMappingNode**
- Support for AgXToneMapping

### 🔧 **WebGPU Improvements**
- **WebGPURenderer**: Fixed alpha canvas issues
- **Geometry compatibility**: Better attribute handling
- **KTX compressed textures**: WebGL backend support
- **MSAA support**: Multi-sample anti-aliasing in WebGL backend
- **Post-processing**: Enhanced WebGL backend support
- **Wireframe support**: WebGL backend compatibility
- **Compute shader support**: Partial WebGL backend implementation
- **Timestamp queries**: WebGPU support
- **Anisotropy support**: WebGL backend improvements

### 📚 **Documentation & Examples**
- **Improved translations**: Chinese language support
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - `webgpu_custom_fog` with TriNoise3D
  - `webgpu_postprocessing_anamorphic` with AnamorphicNode
  - `webgpu_backdrop_water` enhancements

---

## r162 - February 29, 2024

### 🔥 **Major Changes**

#### **Global**
- **Removed deprecated code** - Cleanup of legacy APIs

#### **BufferGeometry**
- **Improved error messages** - Better debugging experience
- **Enhanced computeTangents()** - Uses dedicated BufferAttribute API

#### **EllipseCurve**
- **ES6 default parameters** - Better getPoint() implementation

#### **Float64BufferAttribute**
- **Removed class** - Deprecated functionality cleanup

#### **InstancedMesh**
- **Morph targets support** - Enhanced animation capabilities

#### **Material**
- **Fixed emissiveIntensity** - Better persistence handling

#### **Object3D**
- **Added events** - childadded and childremoved events

#### **PMREMGenerator**
- **Clarified image size limitations** - Better documentation

#### **Quaternion**
- **Corrected random()** - Better random quaternion generation

#### **Raycaster**
- **Added setFromXRController()** - Enhanced XR support
- **Improved readability** - Better code structure

#### **RenderTarget**
- **Added count option for MRT** - Deprecated WebGLMultipleRenderTargets

#### **ShaderChunk**
- **Clean up** - Better shader organization

#### **SpotLightHelper**
- **Fixed offset** - Better scene/parent position handling

#### **Vector3**
- **Corrected randomDirection()** - Better random vector generation

#### **WebGLRenderer**
- **Removed unnecessary checks** - Better performance
- **Enhanced scissor/viewport** - Uses round() instead of floor()
- **AgX Tone Mapping** - Khronos Neutral Tone Mapping support
- **Fixed compressed partial update** - Better texture3D handling
- **Rotating env maps** - Enhanced environment mapping

#### **WebGLState**
- **WEBGL_draw_buffers check** - Better extension handling

#### **WebGLTextures**
- **RGIntegerFormat support** - Better integer format handling
- **Flexible image dimensions** - Better computation

### 🎨 **New Features**

#### **Enhanced Controls**
- **DragControls**: Added rotate mode and multiple groups support
- **OrbitControls**: Fixed orthographic change events, better pointer handling

#### **Enhanced Loaders**
- **3DMLoader**: Fixed typos and alphabetical imports
- **FBXLoader**: Support for more texture formats
- **GLTFExporter**: Better error handling for invalid image data
- **GLTFLoader**: ImageBitmapLoader in Safari >= 17
- **LDrawLoader**: Accept onError callback in parse()
- **MMDLoader**: Detect model extension from file content
- **USDZExporter**: Make including anchoring properties optional
- **VRMLLoader**: Make sure rotation axis is normalized

#### **Enhanced Materials**
- **BlendModeNode**: Added layout and texture fixes
- **CondNode**: Fixed duplicate conditional
- **Line2NodeMaterial**: Simplified extension
- **MaterialXLoader**: Improved onError handling and normal/emissive nodes
- **MeshGouraudMaterial**: Removed unused lightmap_fragment chunk
- **NodeMaterial**: Log warnings instead of throwing on redefinitions

#### **Enhanced Nodes**
- **Node**: Added increaseUsage(), fixed tangentView, removed ArrayUniformNode
- **OperatorNode**: Added unary operator support
- **StorageArrayElementNode**: New class for storage arrays
- **StorageInstancedBufferAttribute**: Clean up implementation

#### **Enhanced Utilities**
- **BufferGeometryUtils**: Support for interleaved buffers in mergeAttributes()
- **CameraNode**: Added missing cameraProjectionMatrixInverse
- **GaussianBlurNode**: Added alpha channel support
- **GPUComputationRenderer**: Make use of FullScreenQuad
- **NodeBuilder**: Remove duplicate code, simplify createNodeMaterial()
- **Octree**: Add layers property for filtering objects
- **ProgressiveLightMap**: Fix uv regression
- **RenderTransitionPass**: Add new class for transition effects
- **SceneUtils**: Add generator-based traversal methods
- **SkeletonUtils**: Fix retargetClip() duration and last frame handling
- **StorageTexture**: Add mipmaps support
- **Timer**: Add Clock alternative
- **TransformControls**: Make events more coherent
- **ViewHelper**: Simplified and prettified

### 🔧 **WebGPU Enhancements**
- **WebGPURenderer**: Support reading external elements, fix storage buffers
- **Enhanced attribute handling**: Better vec2/vec3 support
- **Clipping support**: Better clipping implementation
- **Storage buffer support**: Non-instanced meshes support
- **Better skinning performance**: Enhanced skinning
- **LightMap support**: Enhanced lighting
- **SpecularColorMap support**: Better material support
- **ShadowMaterial support**: Enhanced shadow rendering
- **MRT support**: Better multi-render target handling
- **Timestamp queries**: WebGPU support
- **Anisotropy support**: WebGL backend improvements

### 📚 **Documentation & Examples**
- **Improved translations**: Chinese language support
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_tsl_interoperability` example
  - Improved `webgpu_storage_buffer` example
  - Better `webgpu_instancing_morph` example

---

## r163 - March 29, 2024

### 🔥 **Major Changes**

#### **Global**
- **Replaced CDN** - unpkg with jsdelivr for better performance

#### **AnimationClip**
- **Added default constructor parameters** - Better API consistency

#### **BatchedMesh**
- **Made use of update ranges** - Better performance
- **Fixed interleaved buffers** - Better geometry handling
- **Fixed typo in comment** - Better documentation

#### **InstancedMesh**
- **Clone and dispose support** - Better morphTexture handling

#### **Object3D**
- **Fixed events in attach()** - Better event handling

#### **PMREMGenerator**
- **Fixed XR usage** - Better XR compatibility

#### **PointLight**
- **Equivalent frustum test** - Better shadow handling

#### **Scene**
- **Introduced environmentIntensity** - Better environment control

#### **ShaderLib**
- **Clean up** - Better shader organization

#### **Spherical**
- **Moved import, improved docs** - Better documentation

#### **Texture**
- **Introduced pmremVersion** - Better PMREM handling

#### **UniformsUtils**
- **XR render target check** - Better XR compatibility

#### **WebGLProgram**
- **Fixed sampler2DArray precision** - Better shader precision

#### **WebGLRenderer**
- **Removed WebGL 1 support** - Modern WebGL 2 only
- **EXT_color_buffer_float check** - Better transmission support
- **Fixed transmission with nested render calls** - Better rendering
- **Set stencil to false by default** - Better default behavior
- **Enable stencil with transmission** - Better transmission rendering
- **Updated Neutral tone mapper** - Better tone mapping
- **WEBGL_render_shared_exponent support** - Better texture support

### 🎨 **New Features**

#### **Enhanced Loaders**
- **3MFLoader**: Throw error on missing rels
- **EXRLoader**: Implement line-order & mixed channel support
- **GLTFExporter**: Allow OffscreenCanvas as image source
- **GLTFLoader**: Compute world matrices before calling onLoad()
- **HTMLMesh**: Do not render script tags
- **USDZExporter**: Add support for vertex colors

#### **Enhanced Materials**
- **LUTPass**: Remove redundant precision qualifier
- **NodeMaterial**: Force unsigned float in basic output

#### **Enhanced Nodes**
- **Node**: Introduce needsUpdate=true, onUpdate callbacks
- **NodeMaterial**: Force unsigned float in basic output
- **ShaderNode**: Fix cacheMaps.int to cacheMaps.ints
- **TextureNode**: Introduce referenceNode

#### **Enhanced Utilities**
- **Renderer**: Move await methods to renderAsync()
- **RenderObject**: Ignore private properties in getMaterialCacheKey()
- **TextGeometry**: Rename height to depth
- **TextureUtils**: Fix typo frustrum to frustum
- **TransformControls**: Fix updateMatrixWorld() override

### 🔧 **WebGPU Enhancements**
- **WebGPURenderer**: Add PMREM support, QuadMesh extended from Mesh
- **Timestamp Queries**: WebGL fallback support
- **copyTextureToTexture()**: Enhanced support
- **renderAsync()**: Better fallback support
- **Infos logic**: Improved performance tracking
- **Fog application**: Before tonemapping and encoding
- **Scene.backgroundIntensity**: Better scene control
- **Instanced color and morph target**: Via InstancedMesh
- **Int/uint textures**: Better support
- **BatchedMesh**: Enhanced support
- **Batching matrices**: Before instancing and multiDraw support
- **Scene.environmentIntensity**: Better sync
- **PMREMGenerator**: Reuse meshes and pmremVersion logic
- **Int/uint16 Support**: Enhanced data type support

### 📚 **Documentation & Examples**
- **Improved documentation**: Better AnimationMixer, BatchedMesh, InstancedMesh pages
- **Enhanced translations**: Chinese language support
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_refraction` example
  - Improved `webgpu_tsl_galaxy` example
  - Better `webgpu_multiple_rendertargets_readback` example

---

## r164 - April 26, 2024

### 🔥 **Major Changes**

#### **Global**
- **Replaced CDN** - unpkg with jsdelivr for better performance
- **Removed deprecated code** - Cleanup of legacy APIs

#### **BatchedMesh**
- **getInstanceCount()/setInstanceCount()** - Instanced multi-draw support

#### **FileLoader**
- **Evaluate X-File-Size header** - Better file size handling

#### **Line**
- **Honor last segment** - Better LineLoop raycast() handling

#### **MeshPhysicalMaterial**
- **Added dispersion** - Enhanced material properties

#### **PMREMGenerator**
- **Make blur order consistent** - Better PMREM generation

#### **RenderTarget**
- **Added resolveStencilBuffer** - Better stencil handling
- **Added resolveDepthBuffer** - Better depth handling

#### **WebGLBackground**
- **Split adding to render list** - Better buffer clearing

#### **WebGLCapabilities**
- **Added textureTypeReadable()** - Better texture capability checking
- **Added textureFormatReadable()** - Better format checking

#### **WebGLRenderer**
- **Use ETC2 for ETC1 textures** - Better texture compression
- **Clean up tone mapping shaders** - Better shader organization
- **Transmission render target size** - Match relevant viewport size
- **Prerender transmission pass** - Better transmission rendering
- **Fix global clipping planes** - Better nested render calls
- **Discard depth after rendering** - Better transmission render target
- **copyTextureToTexture3D() depth fix** - Better 3D texture handling
- **Simplify getContext()** - Better context handling
- **Double-sided transmissive objects** - Better WEBGL_multisampled_render_to_texture support

#### **WebGLShadowMap**
- **Clean up** - Better shadow map organization

#### **WebGLTextures**
- **Fix gl.invalidateFramebuffer()** - Better framebuffer handling
- **Simplify updateMultisampleRenderTarget()** - Better MSAA handling

### 🎨 **New Features**

#### **Enhanced Loaders**
- **EXRLoader**: Implement single tiled-image support
- **GLTFExporter**: Fix missing clearcoat normal map scale, include three.js version
- **KTX2Loader**: Remove RGB_S3TC_DXT1_Format usage
- **LWOLoader**: Fix coordinate system conversion

#### **Enhanced Materials**
- **Line2NodeMaterial**: Simplify extension
- **MeshGouraudMaterial**: Remove unused lightmap_fragment chunk
- **NodeMaterial**: Clean up, remove WebGLNodeBuilder

#### **Enhanced Utilities**
- **CCDIKSolver**: Allow specifying sphere size in createHelper()
- **GTAOPass**: Add new AO post processing pass (replaces HBAOPass)
- **LineMaterial**: Fix clipping at edge artifacts
- **MaterialXLoader**: Add normalNode and emissiveNode
- **Octree**: Add layers property for filtering objects
- **OculusHandModel**: Pass onLoad callback constructors
- **RenderTransitionPass**: Add new class for transition effects
- **SceneUtils**: Add generator-based traversal methods
- **SkeletonUtils**: Fix retargetClip() duration and last frame handling
- **StorageTexture**: Add mipmaps support
- **Timer**: Add Clock alternative
- **TransformControls**: Make events more coherent
- **ViewHelper**: Simplified and prettified

### 🔧 **WebGPU Enhancements**
- **WebGPURenderer**: Add batch texture to cacheKey, fix viewportCoordinate
- **Enhanced depth handling**: Forward depthNode to shadows
- **Better fragment setup**: Apply setupDepth even if fragmentNode isn't null
- **Fixed viewZToPerspectiveDepth**: Better depth calculations
- **Texture gradient support**: Add textureGrad support
- **Multisampling support**: In copyFramebufferToTexture()
- **AO node support**: Add aoNode to NodeMaterial
- **Face direction fix**: In WebGLBackend if used BackSide
- **Compute geometry**: Introduce compute geometry
- **Transmission backdrop**: Complete transmission implementation
- **SpecularF90 fix**: For MeshStandardMaterial
- **Receive shadow**: Introduce shadowPositionNode
- **Array buffer size**: Fix calculation copying texture to buffer
- **Group draw range**: Fix group draw range
- **LightMap support**: Enhanced lighting
- **Texture gradient for PMREMs**: Better PMREM handling
- **SpecularColorMap support**: Better material support
- **External device creation**: Allows device to be created externally
- **D_BlinnPhong fix**: Better Blinn-Phong lighting
- **ShadowMaterial support**: Enhanced shadow rendering
- **Texture index specification**: For MRT in readRenderTargetPixelsAsync()
- **GPUAdapter removal**: Remove unnecessary use of GPUAdapter
- **Device initialization**: Wait for device initialization in hasFeatureAsync()

### 📚 **Documentation & Examples**
- **Improved documentation**: Better Libraries and Plugins, Post-Processing guides
- **Enhanced translations**: Chinese, Korean language support
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_multiple_rendertargets_readback` example
  - Improved `webgpu_tsl_interoperability` example
  - Better `webgpu_storage_buffer` example

---

## r165 - May 31, 2024

### 🔥 **Major Changes**

#### **Global**
- **Add eslint to renovate bot's denylist** - Better dependency management

#### **BatchedMesh**
- **getColorAt() and setColorAt()** - Enhanced color manipulation
- **Fix radix sort stability** - Better sorting performance

#### **DepthTexture**
- **Use ES6 default parameters** - Better API consistency

#### **Update depth + stencil textures** - Work with multi sample RTT, make formats consistent

#### **FileLoader**
- **Make sure all network errors are caught** - Better error handling

#### **KeyframeTrack**
- **Improve docs and subtype ctors** - Better documentation

#### **LoaderUtils**
- **Deprecate decodeText()** - Better text handling

#### **Raycaster**
- **Add ability to stop propagation** - Better raycasting control

#### **Texture**
- **Add layerUpdates in array textures** - Better texture array handling

#### **WebGLExtensions**
- **Use warnOnce()** - Better extension reporting

#### **WebGLRenderer**
- **Add readRenderTargetPixelsAsync()** - Better async pixel reading
- **Enable subframe upload** - Better copyTextureToTexture() performance
- **Add initRenderTarget()** - Better render target initialization
- **Simplify morph target code** - Better morph target handling
- **Fix incorrect background color space** - Better color space handling
- **Ensure correct clear after transmission** - Better transmission rendering
- **Remove deprecated useLegacyLights** - Modern lighting only
- **Fix WebXR depth sensing** - Better XR support

### 🎨 **New Features**

#### **Enhanced Loaders**
- **3MFLoader**: Throw error on missing rels
- **EXRLoader**: Implement line-order & mixed channel support
- **GLTFExporter**: Allow OffscreenCanvas as image source, missing required padding
- **GLTFLoader**: Compute world matrices before calling onLoad()
- **HTMLMesh**: Do not render script tags
- **LDrawLoader**: Accept onError callback in parse()
- **MMDLoader**: Detect model extension from file content
- **USDZExporter**: Add support for vertex colors
- **VRMLLoader**: Make sure rotation axis is normalized

#### **Enhanced Materials**
- **LUTPass**: Remove redundant precision qualifier
- **NodeMaterial**: Force unsigned float in basic output

#### **Enhanced Nodes**
- **Node**: Introduce needsUpdate=true, onUpdate callbacks
- **NodeMaterial**: Force unsigned float in basic output
- **ShaderNode**: Fix cacheMaps.int to cacheMaps.ints
- **TextureNode**: Introduce referenceNode

#### **Enhanced Utilities**
- **BufferGeometryUtils**: Fix mergeVertices() to handle morph attributes
- **CSS2DRenderer**: Ensure Object3D.visible is correctly evaluated
- **CSS3DRenderer**: Ensure Object3D.visible is correctly evaluated
- **CurveModifier**: Use LinearFilter for spline texture, switch to half float
- **DRACOLoader**: Fix "onError doesn't propagate" when parsing file
- **FBXLoader**: Fixed morph attributes to match base geometry length
- **GPUStatsPanel**: Remove the query upon completion
- **LDrawLoader**: Accept onError callback in parse()
- **MMDLoader**: Detect model extension from file content
- **NodeBuilder**: Clean up
- **RenderPass**: Make the render background get the correct alpha
- **SortUtils**: Fix termination condition & enforce unsigned value
- **TransformControls**: Make events more coherent

### 🔧 **WebGPU Enhancements**
- **WebGPURenderer**: Add PMREM support, QuadMesh extended from Mesh
- **Timestamp Queries**: WebGL fallback support
- **copyTextureToTexture()**: Enhanced support
- **renderAsync()**: Better fallback support
- **Infos logic**: Improved performance tracking
- **Fog application**: Before tonemapping and encoding
- **Scene.backgroundIntensity**: Better scene control
- **Instanced color and morph target**: Via InstancedMesh
- **Int/uint textures**: Better support
- **BatchedMesh**: Enhanced support
- **Batching matrices**: Before instancing and multiDraw support
- **Scene.environmentIntensity**: Better sync
- **PMREMGenerator**: Reuse meshes and pmremVersion logic
- **Int/uint16 Support**: Enhanced data type support

### 📚 **Documentation & Examples**
- **Improved documentation**: Better AnimationMixer, BatchedMesh, InstancedMesh pages
- **Enhanced translations**: Chinese language support
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_refraction` example
  - Improved `webgpu_tsl_galaxy` example
  - Better `webgpu_multiple_rendertargets_readback` example

---

## r166 - July 2, 2024

### 🔥 **Major Changes**

#### **BatchedMesh**
- **Support for instanced rendering** - With sorting, frustum culling
- **Avoid primitive restart values** - Better index array handling
- **Update references to BatchedMesh.maxGeometryCount** - Better API consistency

#### **CompressedArrayTexture**
- **Rename addLayerUpdates() to addLayerUpdate()** - Better API consistency
- **Support all texture formats** - In addLayerUpdate()

#### **Light**
- **Ensure target can be serialized/deserialized** - Better serialization

#### **LightShadow**
- **Add intensity** - Enhanced shadow control

#### **Material**
- **Remove obsolete callbacks** - Cleaner API

#### **Object3D**
- **Respect matrixWorldAutoUpdate** - In matrix update methods

#### **TextureUtils**
- **Add contain(), cover() and fill()** - Better texture utilities

#### **WebGLRenderer**
- **Sort objects in clip space** - Better rendering performance
- **Add missing parameters** - To copyTextureToTexture()
- **WebGLUniforms**: Assign compareFunction lazily - Better tree-shaking

#### **WebXRManager**
- **Add access to WebXR depth texture** - Enhanced XR capabilities

### 🎨 **New Features**

#### **Enhanced Loaders**
- **3DMLoader**: Updating rhino3dm to 8.4.0
- **FBXLoader**: Support for more texture formats
- **GLTFExporter**: Better error handling when using invalid image data
- **GLTFLoader**: ImageBitmapLoader in Safari >= 17
- **GPUComputationRenderer**: Make use of FullScreenQuad
- **LDrawLoader**: Accept onError callback in parse()
- **MMDLoader**: Detect model extension from file content
- **USDZExporter**: Make including anchoring properties optional
- **VRMLLoader**: Make sure rotation axis is normalized

#### **Enhanced Materials**
- **BlendModeNode**: Added layout and texture fixes
- **CondNode**: Fixed duplicate conditional
- **Line2NodeMaterial**: Simplified extension
- **MaterialXLoader**: Improved onError handling and normal/emissive nodes
- **MeshGouraudMaterial**: Removed unused lightmap_fragment chunk
- **NodeMaterial**: Log warnings instead of throwing on redefinitions

#### **Enhanced Nodes**
- **Node**: Added increaseUsage(), fixed tangentView, removed ArrayUniformNode
- **OperatorNode**: Added unary operator support
- **StorageArrayElementNode**: New class for storage arrays
- **StorageInstancedBufferAttribute**: Clean up implementation

#### **Enhanced Utilities**
- **BufferGeometryUtils**: Support for interleaved buffers in mergeAttributes()
- **CameraNode**: Added missing cameraProjectionMatrixInverse
- **GaussianBlurNode**: Added alpha channel support
- **NodeBuilder**: Remove duplicate code, simplify createNodeMaterial()
- **Octree**: Add layers property for filtering objects
- **ProgressiveLightMap**: Fix uv regression
- **RenderTransitionPass**: Add new class for transition effects
- **SceneUtils**: Add generator-based traversal methods
- **SkeletonUtils**: Fix retargetClip() duration and last frame handling
- **StorageTexture**: Add mipmaps support
- **Timer**: Add Clock alternative
- **TransformControls**: Make events more coherent
- **ViewHelper**: Simplified and prettified

### 🔧 **WebGPU Enhancements**
- **WebGPURenderer**: Support reading external elements, fix storage buffers
- **Enhanced attribute handling**: Better vec2/vec3 support
- **Clipping support**: Better clipping implementation
- **Storage buffer support**: Non-instanced meshes support
- **Better skinning performance**: Enhanced skinning
- **LightMap support**: Enhanced lighting
- **SpecularColorMap support**: Better material support
- **ShadowMaterial support**: Enhanced shadow rendering
- **MRT support**: Better multi-render target handling
- **Timestamp queries**: WebGPU support
- **Anisotropy support**: WebGL backend improvements

### 📚 **Documentation & Examples**
- **Improved documentation**: Better GLTFLoader, GridHelper, Matrix Transformations guides
- **Enhanced translations**: Chinese language support
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_tsl_interoperability` example
  - Improved `webgpu_storage_buffer` example
  - Better `webgpu_instancing_morph` example

---

## r167 - August 1, 2024

### 🔥 **Major Changes**

#### **Global**
- **Add three.webgpu.js and three.webgpu.min.js builds** - Better WebGPU support
- **Fix code style** - Better code consistency

#### **BatchedMesh**
- **Correctly clone data textures** - Better texture cloning

#### **Box2, Box3**
- **Escape ternary condition** - In containsPoint() and intersectsBox()

#### **BloomNode**
- **Add FX class for Unreal bloom** - Enhanced bloom effects

#### **ColorAdjustmentNode**
- **Correct lumaCoeffs** - Better color adjustment

#### **ColorManagement**
- **Add getLuminanceCoefficients()** - Better color management

#### **CubeTextureNode**
- **Support CubeRefractionMapping** - Enhanced cube texture support

#### **DepthOfFieldNode**
- **Update API and example** - Better depth of field

#### **DenoiseNode**
- **Add FX class for applying poisson denoise** - Enhanced denoising

#### **DotScreenNode**
- **Fix updateBefore()** - Better dot screen effects

#### **FilmNode**
- **Add FX class for film grain effects** - Enhanced film effects

#### **FXAANode**
- **Add FX class for Fast approximate anti-aliasing** - Better anti-aliasing

#### **GLSLNodeBuilder**
- **Remove Int16Array check** - From getTypeFromAttribute()

#### **GTAONode**
- **Add FX class for Ground Truth Ambient Occlusion** - Enhanced AO

#### **InstancedMesh**
- **Add initial value to setColorAt()** - Better color setting

#### **LightingModel**
- **Refactor indirect lighting** - Better lighting model

#### **Lut3DNode**
- **Add FX class for using 3D LUTs** - For color grading

#### **MathNode**
- **Add rand()** - Random number generation

#### **MeshBasicNodeMaterial**
- **Add envMap support** - Enhanced environment mapping
- **Add lightMap support** - Better light mapping
- **Fix transformedNormalView** - Better normal transformation

#### **MRTNode**
- **Remove array support and add getNode()** - Better MRT handling

#### **NodeMaterial**
- **Fix envMap for lambert and phong** - Better material support
- **Honor lightMapIntensity** - Better light mapping
- **Honor aoMapIntensity** - Better ambient occlusion
- **Honor ambientOcclusion** - In basic, lambert, phong and toon
- **Honor emissiveIntensity** - Better emissive materials
- **Add setupOutgoingLight()** - Better light setup

#### **Nodes**
- **Add missing export** - Better node exports
- **Fix serialization/deserialization** - Better node handling

#### **ObjectLoader**
- **Add missing call in parseAsync()** - Better async parsing

#### **PixelationNode**
- **Add FX class for pixelation effects** - Enhanced pixelation

#### **PostProcessing**
- **Introduce renderOutput()** - Better post-processing
- **Add MSAA support** - Multi-sample anti-aliasing
- **Share context between RTT** - Better render target handling
- **Auto-MRT** - Automatic multi-render targets
- **Add missing dispose() methods** - Better resource cleanup
- **Honor pixel ratio in effects** - Better pixel ratio handling
- **Cache linear depth and viewZ** - Of depth textures in PassNode

#### **Renderer**
- **Move quad out of module scope** - Better quad handling
- **Use output color space conversion** - Only when rendering to screen

#### **RGBShiftNode**
- **Clean up** - Better RGB shift effects

#### **RTTNode**
- **Introduce node.toTexture() and rtt()** - Better render target handling

#### **ScriptableNode**
- **Fix getCacheKey()** - Better caching

#### **Shaders**
- **Improve packing** - Better shader packing

#### **TextureNode**
- **Add biasNode** - Better texture bias
- **Fix texture matrix reference** - Better texture matrix handling
- **Rename _matrixValue to _matrixUniform** - Better uniform naming

#### **TransitionNode**
- **Add FX class for scene transitions** - Enhanced transitions

#### **TSL**
- **Add matrix conversion** - Better matrix handling
- **Add missing types in wgslFn** - Better WGSL function support

#### **WebGLRenderer**
- **Revert the removal of redundant clear** - In transmission pass
- **Use warnOnce() for deprecation log** - Better deprecation warnings
- **Support GLBufferAttribute** - With InterleavedBufferAttribute

#### **WebGLUniformsGroups**
- **Fix buffer offset calculation** - Better uniform handling

#### **WebGPUBindingUtils**
- **Define sampleType for all data textures** - Consistently

#### **WebGPURenderer**
- **BatchMesh support** - For instanced rendering with sorting, frustum culling
- **Fix individual bind group cache** - Better caching
- **Extend max workgroups capabilities** - Better compute shader support
- **Fix calculation of instanceIndex** - In compute shaders
- **Fix shadows on objects** - With receiveShadow=false
- **Correct shadows on material rebuilding** - Better shadow handling
- **Fix edge case when video data is unavailable** - Better video handling
- **Remove deprecated Node.construct() method** - Cleaner API
- **Introduce renderer.transparent and renderer.opaque** - Better rendering
- **Add enable Directive, enable extension support** - Better extension support
- **Add background names** - Better background handling
- **Fix render target dispose and MRT** - Better render target handling
- **Align integer attribute check** - Of WebGL backend
- **Instance mesh use binding group** - Instead of attribute
- **Add PCFShadowMap support** - Better shadow mapping
- **Support to dynamic light.castShadow** - Better dynamic shadows
- **Add PCFSoftShadowMap support** - Enhanced soft shadows

### 🎨 **New Features**

#### **Enhanced Post-Processing**
- **BloomNode**: Removed redundant clears
- **GaussianBlurNode**: Introduced premultipliedGaussianBlur
- **GTAONode**: Fixed AO with WebGL backend
- **LensflareNode**: Added FX class for bloom-based lens flare effects
- **OutlineNode**: Added FX class for selective outlines
- **SMAANode**: Added FX class for Subpixel Morphological Anti-Aliasing
- **SSRNode**: Added FX class for Screen Space Reflections
- **TRAAPassNode**: Added FX class for Temporal Reprojection Anti-Aliasing

#### **Enhanced Loaders**
- **3MFLoader**: Preliminary support for Implicit Functions
- **FBXLoader**: Improved transparency handling
- **GLTFExporter**: Support for WebGPURenderer
- **GLTFLoader**: KTX2 mime type support
- **KTX2Exporter**: Fixed metadata and added examples
- **KTX2Loader**: Support for transcoding UASTC HDR to BC6H and RGBA16
- **LDrawLoader**: WebGPU support
- **USDZExporter**: Support for WebGPURenderer

#### **Enhanced Materials**
- **MaterialXNodes**: Improved import support
- **MeshPostProcessingMaterial**: Enhanced AO effects
- **MeshSSSNodeMaterial**: Subsurface scattering support

#### **Enhanced Controls**
- **TransformControls**: Added min/max constraints
- **OrbitControls**: Better orthographic support

#### **Enhanced Utilities**
- **ProgressiveLightMap**: WebGPU version
- **RectAreaLightTextureLib**: Fixed DataTexture usage
- **TextureHelper**: WebGPU version
- **Wireframe**: WebGPU version

### 🔧 **WebGPU Enhancements**
- **Enhanced WebGL backend**: Better compatibility and performance
- **Improved texture handling**: Better binding management
- **Enhanced post-processing**: Better WebGPU support
- **Better compute shader support**: Enhanced WebGL backend
- **Improved MSAA**: Better multi-sample anti-aliasing
- **Enhanced wireframe support**: Better WebGL backend compatibility

### 📚 **Documentation & Examples**
- **Improved documentation**: Better color management docs
- **Enhanced translations**: Chinese, Korean, and Japanese improvements
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_shadowmap` example
  - Improved `webgl_postprocessing_fxaa` example
  - Enhanced `webgpu_instancing_morph` example
  - Better `webgpu_particles` example
  - Enhanced `webgpu_tsl_procedural_terrain` example
  - Improved `webgpu_backdrop_area` example

---

## r168 - August 30, 2024

### 🔥 **Major Changes**

#### **Global**
- **Clean up** - Better code organization

#### **Audio**
- **Add delay parameter to stop()** - Better audio control

#### **BatchedMesh**
- **Add setGeometryIdAt() and getGeometryIdAt()** - Better geometry handling
- **Add deleteInstance()** - Better instance management
- **Add getGeometryRangeAt()** - Better geometry range handling

#### **CacheNode**
- **Fix parent reference** - Better caching

#### **Clock**
- **Drop fallback to Date.now()** - Better time handling

#### **Controls**
- **Add null as default parameter** - For domElement

#### **CylinderGeometry**
- **Don't add degenerate triangles** - Better geometry generation

#### **InstancedPoints**
- **Fix texture coordinates** - Better texture handling

#### **Loader**
- **Unpack colors to working color space** - Better color handling

#### **LOD**
- **Add removeLevel()** - Better LOD management

#### **Node**
- **Introduce static type** - Better node typing
- **Add AtomicFunctionNode** - Better atomic functions
- **Access remaining compute builtins** - Better compute shader support

#### **NodeBuilder**
- **Introduce addFlowCodeHierarchy() / NodeBlock** - Better node building

#### **NodeMaterial**
- **Clean up Line2NodeMaterial and InstancedPointsNodeMaterial** - Better material handling

#### **PMREMGenerator**
- **Fix compile methods and background usage** - Better PMREM generation

#### **Raycaster**
- **Add barycoord to intersection result** - Better intersection handling
- **Make attribution interpolation more convenient** - Better interpolation

#### **ReferenceNode**
- **Fix null reference using getNodeType()** - Better reference handling

#### **SpriteMaterial**
- **Simplify shader** - Better sprite rendering

#### **SpriteNodeMaterial**
- **Add sizeAttenuation** - Better sprite sizing

#### **StorageArrayElementNode**
- **Remove check for non-existent property** - Better storage handling

#### **ToonOutlinePassNode**
- **Add FX pass for toon outlines** - Enhanced toon rendering

#### **TSL**
- **Export color space, tone mapping methods** - Better TSL support
- **Remove redundancy in Normal.js** - Cleaner code
- **Introduce screenUV, screenSize, screenCoordinate** - Better screen handling
- **Add workingToColorSpace, colorSpaceToWorking** - Better color space conversion
- **Support uniformArrays from userData()** - Better uniform handling

#### **WebGPURenderer**
- **Sort objects in clip space** - Better rendering performance
- **Added basic three.webgpu.nodes.js** - Better WebGPU node support
- **Add BundleGroup** - Better bundle handling
- **Fix material arrays and geometry groups** - Better material handling
- **Fix normalView normalize applied at vertex stage** - Better normal handling
- **Fix getArrayBufferAsync() race condition** - Better async handling
- **Sort bind groups and minimize setBindGroup() commands** - Better performance
- **Compute modelViewMatrix using GPU** - Better matrix computation
- **Ignore diagnostic() method in Firefox** - Better browser compatibility
- **Add cube face to readRenderTargetPixelsAsync() parameters** - Better pixel reading
- **Fix viewportCoordinate in WebGLBackend** - Better viewport handling
- **Add support for VSM** - Variable Shadow Maps
- **Extract common draw call logic from backends** - Better code organization
- **Add depth/layer support to copyTextureToTexture()** - Better texture copying
- **Support stencil and depth config parameters** - Better depth handling
- **Workgroup Arrays and Barrier support** - Better compute shader support
- **Fix InstancedMesh init with zero instance** - Better instancing
- **Introduce NodeMaterialObserver and updates** - Better material observation
- **Fix renderGroup.needsUpdate logic** - Better render group handling
- **Fallback for alphaToCoverage** - If antialias is disabled
- **Use shared UBOs for common uniform groups** - For WebGL fallback
- **Add geometry in material cache key** - Better caching
- **Add rectangle parameter to copyFrameBufferTexture()** - Better framebuffer copying
- **Correct texelFetch() texel coordinates** - In WebGL fallback
- **Prevent out of bounds textureLoad access** - In WGSL
- **Reuse LightNode when available** - Better light handling
- **Introduce hash-based cache key** - Better caching
- **Respect the renderer.shadowMap.enabled property** - Better shadow handling

#### **WebGLRenderer**
- **Merge update ranges before issuing updates to the GPU** - Better performance
- **Remove deprecated code** - Cleaner API
- **Fix feedback loop with RTT read pixels async** - Better async pixel reading
- **Reduce readRenderTargetPixelsAsync() latency** - Better performance
- **Only compile renderable objects** - Better compilation
- **Improve support of integer formats** - Better integer handling
- **Add reverse-z depth buffer via EXT_clip_control** - Better depth handling

### 🎨 **New Features**

#### **Enhanced Post-Processing**
- **BloomNode**: Removed redundant clears
- **GaussianBlurNode**: Introduced premultipliedGaussianBlur
- **GTAONode**: Fixed AO with WebGL backend
- **LensflareNode**: Added FX class for bloom-based lens flare effects
- **OutlineNode**: Added FX class for selective outlines
- **SMAANode**: Added FX class for Subpixel Morphological Anti-Aliasing
- **SSRNode**: Added FX class for Screen Space Reflections
- **TRAAPassNode**: Added FX class for Temporal Reprojection Anti-Aliasing

#### **Enhanced Loaders**
- **3MFLoader**: Preliminary support for Implicit Functions
- **FBXLoader**: Improved transparency handling
- **GLTFExporter**: Support for WebGPURenderer
- **GLTFLoader**: KTX2 mime type support
- **KTX2Exporter**: Fixed metadata and added examples
- **KTX2Loader**: Support for transcoding UASTC HDR to BC6H and RGBA16
- **LDrawLoader**: WebGPU support
- **USDZExporter**: Support for WebGPURenderer

#### **Enhanced Materials**
- **MaterialXNodes**: Improved import support
- **MeshPostProcessingMaterial**: Enhanced AO effects
- **MeshSSSNodeMaterial**: Subsurface scattering support

#### **Enhanced Controls**
- **TransformControls**: Added min/max constraints
- **OrbitControls**: Better orthographic support

#### **Enhanced Utilities**
- **ProgressiveLightMap**: WebGPU version
- **RectAreaLightTextureLib**: Fixed DataTexture usage
- **TextureHelper**: WebGPU version
- **Wireframe**: WebGPU version

### 🔧 **WebGPU Enhancements**
- **Enhanced WebGL backend**: Better compatibility and performance
- **Improved texture handling**: Better binding management
- **Enhanced post-processing**: Better WebGPU support
- **Better compute shader support**: Enhanced WebGL backend
- **Improved MSAA**: Better multi-sample anti-aliasing
- **Enhanced wireframe support**: Better WebGL backend compatibility

### 📚 **Documentation & Examples**
- **Improved documentation**: Better color management docs
- **Enhanced translations**: Chinese, Korean, and Japanese improvements
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_shadowmap` example
  - Improved `webgl_postprocessing_fxaa` example
  - Enhanced `webgpu_instancing_morph` example
  - Better `webgpu_particles` example
  - Enhanced `webgpu_tsl_procedural_terrain` example
  - Improved `webgpu_backdrop_area` example

---

## r169 - September 26, 2024

### 🔥 **Major Changes**

#### **Global**
- **Clean up** - Better code organization

#### **Audio**
- **Add delay parameter to stop()** - Better audio control

#### **BatchedMesh**
- **Add setGeometryIdAt() and getGeometryIdAt()** - Better geometry handling
- **Add deleteInstance()** - Better instance management
- **Add getGeometryRangeAt()** - Better geometry range handling

#### **CacheNode**
- **Fix parent reference** - Better caching

#### **Clock**
- **Drop fallback to Date.now()** - Better time handling

#### **Controls**
- **Add null as default parameter** - For domElement

#### **CylinderGeometry**
- **Don't add degenerate triangles** - Better geometry generation

#### **InstancedPoints**
- **Fix texture coordinates** - Better texture handling

#### **Loader**
- **Unpack colors to working color space** - Better color handling

#### **LOD**
- **Add removeLevel()** - Better LOD management

#### **Node**
- **Introduce static type** - Better node typing
- **Add AtomicFunctionNode** - Better atomic functions
- **Access remaining compute builtins** - Better compute shader support

#### **NodeBuilder**
- **Introduce addFlowCodeHierarchy() / NodeBlock** - Better node building

#### **NodeMaterial**
- **Clean up Line2NodeMaterial and InstancedPointsNodeMaterial** - Better material handling

#### **PMREMGenerator**
- **Fix compile methods and background usage** - Better PMREM generation

#### **Raycaster**
- **Add barycoord to intersection result** - Better intersection handling
- **Make attribution interpolation more convenient** - Better interpolation

#### **ReferenceNode**
- **Fix null reference using getNodeType()** - Better reference handling

#### **SpriteMaterial**
- **Simplify shader** - Better sprite rendering

#### **SpriteNodeMaterial**
- **Add sizeAttenuation** - Better sprite sizing

#### **StorageArrayElementNode**
- **Remove check for non-existent property** - Better storage handling

#### **ToonOutlinePassNode**
- **Add FX pass for toon outlines** - Enhanced toon rendering

#### **TSL**
- **Export color space, tone mapping methods** - Better TSL support
- **Remove redundancy in Normal.js** - Cleaner code
- **Introduce screenUV, screenSize, screenCoordinate** - Better screen handling
- **Add workingToColorSpace, colorSpaceToWorking** - Better color space conversion
- **Support uniformArrays from userData()** - Better uniform handling

#### **WebGPURenderer**
- **Sort objects in clip space** - Better rendering performance
- **Added basic three.webgpu.nodes.js** - Better WebGPU node support
- **Add BundleGroup** - Better bundle handling
- **Fix material arrays and geometry groups** - Better material handling
- **Fix normalView normalize applied at vertex stage** - Better normal handling
- **Fix getArrayBufferAsync() race condition** - Better async handling
- **Sort bind groups and minimize setBindGroup() commands** - Better performance
- **Compute modelViewMatrix using GPU** - Better matrix computation
- **Ignore diagnostic() method in Firefox** - Better browser compatibility
- **Add cube face to readRenderTargetPixelsAsync() parameters** - Better pixel reading
- **Fix viewportCoordinate in WebGLBackend** - Better viewport handling
- **Add support for VSM** - Variable Shadow Maps
- **Extract common draw call logic from backends** - Better code organization
- **Add depth/layer support to copyTextureToTexture()** - Better texture copying
- **Support stencil and depth config parameters** - Better depth handling
- **Workgroup Arrays and Barrier support** - Better compute shader support
- **Fix InstancedMesh init with zero instance** - Better instancing
- **Introduce NodeMaterialObserver and updates** - Better material observation
- **Fix renderGroup.needsUpdate logic** - Better render group handling
- **Fallback for alphaToCoverage** - If antialias is disabled
- **Use shared UBOs for common uniform groups** - For WebGL fallback
- **Add geometry in material cache key** - Better caching
- **Add rectangle parameter to copyFrameBufferTexture()** - Better framebuffer copying
- **Correct texelFetch() texel coordinates** - In WebGL fallback
- **Prevent out of bounds textureLoad access** - In WGSL
- **Reuse LightNode when available** - Better light handling
- **Introduce hash-based cache key** - Better caching
- **Respect the renderer.shadowMap.enabled property** - Better shadow handling

#### **WebGLRenderer**
- **Merge update ranges before issuing updates to the GPU** - Better performance
- **Remove deprecated code** - Cleaner API
- **Fix feedback loop with RTT read pixels async** - Better async pixel reading
- **Reduce readRenderTargetPixelsAsync() latency** - Better performance
- **Only compile renderable objects** - Better compilation
- **Improve support of integer formats** - Better integer handling
- **Add reverse-z depth buffer via EXT_clip_control** - Better depth handling

### 🎨 **New Features**

#### **Enhanced Post-Processing**
- **BloomNode**: Removed redundant clears
- **GaussianBlurNode**: Introduced premultipliedGaussianBlur
- **GTAONode**: Fixed AO with WebGL backend
- **LensflareNode**: Added FX class for bloom-based lens flare effects
- **OutlineNode**: Added FX class for selective outlines
- **SMAANode**: Added FX class for Subpixel Morphological Anti-Aliasing
- **SSRNode**: Added FX class for Screen Space Reflections
- **TRAAPassNode**: Added FX class for Temporal Reprojection Anti-Aliasing

#### **Enhanced Loaders**
- **3MFLoader**: Preliminary support for Implicit Functions
- **FBXLoader**: Improved transparency handling
- **GLTFExporter**: Support for WebGPURenderer
- **GLTFLoader**: KTX2 mime type support
- **KTX2Exporter**: Fixed metadata and added examples
- **KTX2Loader**: Support for transcoding UASTC HDR to BC6H and RGBA16
- **LDrawLoader**: WebGPU support
- **USDZExporter**: Support for WebGPURenderer

#### **Enhanced Materials**
- **MaterialXNodes**: Improved import support
- **MeshPostProcessingMaterial**: Enhanced AO effects
- **MeshSSSNodeMaterial**: Subsurface scattering support

#### **Enhanced Controls**
- **TransformControls**: Added min/max constraints
- **OrbitControls**: Better orthographic support

#### **Enhanced Utilities**
- **ProgressiveLightMap**: WebGPU version
- **RectAreaLightTextureLib**: Fixed DataTexture usage
- **TextureHelper**: WebGPU version
- **Wireframe**: WebGPU version

### 🔧 **WebGPU Enhancements**
- **Enhanced WebGL backend**: Better compatibility and performance
- **Improved texture handling**: Better binding management
- **Enhanced post-processing**: Better WebGPU support
- **Better compute shader support**: Enhanced WebGL backend
- **Improved MSAA**: Better multi-sample anti-aliasing
- **Enhanced wireframe support**: Better WebGL backend compatibility

### 📚 **Documentation & Examples**
- **Improved documentation**: Better color management docs
- **Enhanced translations**: Chinese, Korean, and Japanese improvements
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_shadowmap` example
  - Improved `webgl_postprocessing_fxaa` example
  - Enhanced `webgpu_instancing_morph` example
  - Better `webgpu_particles` example
  - Enhanced `webgpu_tsl_procedural_terrain` example
  - Improved `webgpu_backdrop_area` example

---

## r170 - October 31, 2024

### 🔥 **Major Changes**

#### **Global**
- **Move some WebGPU modules from core to addons** - Better modularity
- **Introduce three.tsl.js** - New TSL (Three.js Shading Language) build

#### **BatchedMesh**
- **Add deleteGeometry()** - Better geometry management
- **Add optimize()** - Performance optimization
- **Fix renderer.info.render** - Better performance tracking
- **Add support for resizing instance count** - Dynamic instance management
- **Consolidate internal geometry information** - Better organization

#### **BufferGeometry**
- **Check for existing attribute in setFromPoints()** - Better attribute handling

#### **CDLNode**
- **Add node class for ASC Color Decision List (CDL) v1.2** - Enhanced color grading

#### **ColorManagement**
- **Add ColorManagement.define()** - Better color space configuration
- **Fix rendering to linear spaces** - Better color accuracy

#### **CompressedArrayTexture**
- **Fix failing on Android and Meta Quest** - Better mobile compatibility

#### **CylinderGeometry**
- **Fix case where triangles are missing** - Better geometry generation

#### **Nodes**
- **Avoid vector reuse in luminance()** - Better performance
- **Fixes and improvements for reflector and gaussianBlur** - Enhanced effects

#### **NodeMaterial**
- **Introduce .geometryNode and jelly example** - Enhanced material system
- **Add support for alphaHash** - Better transparency handling

#### **NodeMaterialObserver**
- **Fix buffer resize when transmission is used** - Better memory management

#### **PassNode**
- **Clean up** - Better organization

#### **PostProcessing**
- **Only request depth buffer when necessary** - Better performance
- **Harmonize node update type** - Better consistency
- **Add getScreenPosition()** - Enhanced screen space utilities
- **Add method for normal reconstruction** - Better normal handling

#### **PhysicalLightingModel**
- **Cleanup evalIridescence** - Better iridescence effects

#### **RectAreaLightNode**
- **Fix update()** - Better light updates

#### **ReflectorNode**
- **Remove getTextureNode()** - Cleaner API
- **Add getDepthNode()** - Better depth handling
- **Added missing nodeObject** - Better node integration
- **Fix projection matrix computation for WebGL** - Better WebGL compatibility

#### **Renderer**
- **Added sync compute() support** - Better compute shader integration

#### **ScriptableNode**
- **Rename global to ScriptableNodeResources** - Better naming

#### **ShadowNode**
- **Separate the shadow map creation and use** - Better shadow management

#### **SpriteNodeMaterial**
- **Size attenuation support orthographic camera** - Better sprite rendering

#### **Texture**
- **Always generate mipmaps when generateMipmaps is true** - Better texture quality

#### **TSL**
- **Deprecated temp()** - Cleaner API
- **Introduce pointer | WGSL ptr support** - Better WGSL integration
- **Introduce time** - Better time handling
- **Fix exponential float conversion** - Better number handling
- **Support defined color spaces in ColorSpaceNode** - Better color management
- **Add function for BPCEM** - Enhanced material support

#### **Vector4**
- **Add divide()** - Better vector operations

#### **WebGLBackend**
- **Fix type conversion in transform feedback** - Better transform handling
- **Bring back 3D functionality for copyTextureToTexture()** - Enhanced 3D support

#### **WebGLRenderer**
- **sRGB decoding for VideoTexture emissiveMap** - Better video texture handling
- **Correctly generate mipmaps for 3D & Array RenderTargets** - Better render targets
- **Support render target textures in copyTextureToTexture()** - Enhanced texture copying
- **Copy set of layers when copying 3d texture data** - Better 3D texture handling
- **Stable reversed Z buffer implementation** - Better depth handling
- **Allow for copying 2d targets to and from layers of 3d textures** - Enhanced texture operations

#### **WebGLTextures**
- **Ensure depth texture properties are deleted** - Better memory management

#### **WebGPURenderer**
- **Fix NodeLibrary logic for minified builds** - Better build support
- **Fixed shadows not rendering correctly with logarithmicDepthBuffer** - Better shadow rendering
- **Instance sprite example** - Better sprite support
- **Ignore diagnostic() method in Deno** - Better Deno compatibility
- **Add support for renderer without depth and stencil buffers** - Better flexibility
- **Fix premultiplied alpha with clear colors** - Better alpha handling
- **Add support for geometry without attributes** - Better geometry support
- **Introduce PostProcessingUtils** - Better post-processing utilities
- **Remove obsolete code** - Cleaner codebase
- **Fix missing updates to geometry attributes** - Better attribute handling
- **Introducing IndirectStorageBufferAttribute** - Enhanced storage support
- **Introduce indirect drawing support** - Better drawing performance
- **Fix uniform/texture index allocation for WebGL backend** - Better backend support
- **Remove useless call in WebGL fallback** - Better fallback handling
- **Introduce TiledLighting** - Enhanced lighting system
- **Fix pipeline cache key** - Better caching
- **Introduce waitForGPU** - Better GPU synchronization
- **Add double-side transmission** - Enhanced transmission effects
- **Add wgsl comment tag** - Better WGSL support
- **Support Scene.backgroundRotation** - Better scene control
- **Improve post-rendering usage of copyFramebufferToTexture()** - Better framebuffer handling
- **WebGPURenderer: Handle Device Lost Event** - Better error handling

#### **WebGPUTextureUtils**
- **Fix usage of Texture.anisotropy** - Better anisotropy support

#### **WGSLNodeFunction**
- **Ignore convertion of unknown types** - Better type handling

#### **WebXRManager**
- **Inherit active layers from camera** - Better XR layer handling

### 🎨 **New Features**

#### **Enhanced Post-Processing**
- **BloomNode**: Removed redundant clears
- **GaussianBlurNode**: Introduced premultipliedGaussianBlur
- **GTAONode**: Fixed AO with WebGL backend
- **LensflareNode**: Added FX class for bloom-based lens flare effects
- **OutlineNode**: Added FX class for selective outlines
- **SMAANode**: Added FX class for Subpixel Morphological Anti-Aliasing
- **SSRNode**: Added FX class for Screen Space Reflections
- **TRAAPassNode**: Added FX class for Temporal Reprojection Anti-Aliasing

#### **Enhanced Loaders**
- **3MFLoader**: Preliminary support for Implicit Functions
- **FBXLoader**: Improved transparency handling
- **GLTFExporter**: Support for WebGPURenderer
- **GLTFLoader**: KTX2 mime type support
- **KTX2Exporter**: Fixed metadata and added examples
- **KTX2Loader**: Support for transcoding UASTC HDR to BC6H and RGBA16
- **LDrawLoader**: WebGPU support
- **USDZExporter**: Support for WebGPURenderer

#### **Enhanced Materials**
- **MaterialXNodes**: Improved import support
- **MeshPostProcessingMaterial**: Enhanced AO effects
- **MeshSSSNodeMaterial**: Subsurface scattering support

#### **Enhanced Controls**
- **TransformControls**: Added min/max constraints
- **OrbitControls**: Better orthographic support

#### **Enhanced Utilities**
- **ProgressiveLightMap**: WebGPU version
- **RectAreaLightTextureLib**: Fixed DataTexture usage
- **TextureHelper**: WebGPU version
- **Wireframe**: WebGPU version

### 🔧 **WebGPU Enhancements**
- **Enhanced WebGL backend**: Better compatibility and performance
- **Improved texture handling**: Better binding management
- **Enhanced post-processing**: Better WebGPU support
- **Better compute shader support**: Enhanced WebGL backend
- **Improved MSAA**: Better multi-sample anti-aliasing
- **Enhanced wireframe support**: Better WebGL backend compatibility

### 📚 **Documentation & Examples**
- **Improved documentation**: Better color management docs
- **Enhanced translations**: Chinese, Korean, and Japanese improvements
- **Better examples**: Enhanced WebGPU examples
- **New examples**: 
  - Enhanced `webgpu_shadowmap` example
  - Improved `webgl_postprocessing_fxaa` example
  - Enhanced `webgpu_instancing_morph` example
  - Better `webgpu_particles` example
  - Enhanced `webgpu_tsl_procedural_terrain` example
  - Improved `webgpu_backdrop_area` example

---

## r171 - November 29, 2024

### 🔥 **Major Changes**
- **Codesplit WebGL/WebGPU entrypoints** - Better modularity
- **Introduce three.tsl.js** - New TSL build
- **Improve import style of MathUtils** - Better imports
- **Enhanced BatchedMesh** - Better error handling
- **BlendModes improvements** - Added blend* prefix
- **BufferGeometry fixes** - Better setFromPoints() handling
- **ColorManagement support** - Support treeshaking
- **GLSLNodeBuilder fixes** - Color space regression fixes
- **Line2NodeMaterial fixes** - Broken dash fixes, opacity support
- **Materials improvements** - Revert static types of builtins
- **NodeMaterial enhancements** - Better depth buffer handling, castShadowNode/receivedShadowNode
- **PMREMGenerator improvements** - fromSceneAsync(), optional renderTarget
- **PostProcessing fixes** - Fix PostProcessingUtils import
- **Renderer improvements** - Fix getShaderAsync(), hasInitialized(), initTexture()
- **RenderObjects improvements** - Force update if geometry changed
- **Spherical improvements** - Use MathUtils.clamp() for makeSafe()
- **TSL enhancements** - Add shadows, instance(), attributeArray(), instancedArray()
- **Vector2/3/4 improvements** - Use MathUtils.clamp() internally
- **WebGLBackground improvements** - Add dispose()
- **WebGLGeometries improvements** - Don't upload morph target attributes
- **WebGLRenderer improvements** - Support for copying mipmap data between textures
- **WebGPUAttributeUtils fixes** - Fix updateAttribute() when using range
- **WebGPUBackend improvements** - Simplify Timestamp Queries
- **WebGPURenderer major enhancements** - ClippingGroup, Animation WebXR compatibility, hardware clipping, storage buffer improvements, TiledLighting, waitForGPU, double-side transmission, Scene.backgroundRotation support
- **WebGPUTextureUtils fixes** - Fix dispose() of VideoTexture
- **WGSLNodeBuilder improvements** - Improve NearestFilter support

### 🎨 **New Features**
- **Enhanced Loaders**: FBXLoader improvements, GLTFExporter/GLTFLoader enhancements
- **Enhanced Materials**: MaterialXNodes improvements, MeshPostProcessingMaterial enhancements
- **Enhanced Controls**: TransformControls min/max constraints, OrbitControls improvements
- **Enhanced Utilities**: ProgressiveLightMap WebGPU version, TextureHelper WebGPU version

---

## r172 - December 31, 2024

### 🔥 **Major Changes**
- **Remove deprecated code** - Cleanup of legacy APIs
- **Clean up** - Better code organization
- **CameraHelper fixes** - Fix usage with WebGPU
- **ConditionalNode fixes** - Fix setup process
- **GaussianBlurNode fixes** - Fix custom uv
- **LightsNode fixes** - Fix cache key
- **Line2NodeMaterial fixes** - Fix usage of optional nodes
- **LineDashedNodeMaterial fixes** - Fix node references
- **Node improvements** - Add customCacheKey(), ensure child nodes processed first
- **Nodes improvements** - Ensure getBackgroundNode() and getEnvironmentNode() only return nodes
- **NodeUtils improvements** - Add getDataFromObject()
- **PMREMGenerator fixes** - Fix fromScene() back-side materials
- **PropertyBinding fixes** - Fix versioning scheme determination
- **ReflectorNode improvements** - Force autoClear, no cache event if bounces=false
- **RendererUtils improvements** - Honor fog
- **ShadowBaseNode fixes** - Fix CSM shadowWorldPosition
- **ShadowNode fixes** - Fix updateMatrices sequence, ensure background doesn't influence shadow map
- **SkinningNode fixes** - Fix previousBoneMatrices
- **TextureNode improvements** - Rename uv() to sample(), fix matrix update, improve error message
- **TSL improvements** - Improve fog approach, add texture_depth_multisampled_2d, fix positionWorld usage, vertex shader revision, add missing export, overloaded atan2 to atan, more consistent names, GLSL alias functions, add vertexStage() function
- **UniformArrayNode improvements** - Add support for mat2, mat3 and mat4 types, fix getNodeType()
- **UniformGroup cleanup** - Delete unused file
- **WebGLRenderer improvements** - Add transmission render target scale, allow binding and rendering into 2d render target mipmap
- **WebGLTextureUtils fixes** - Fix typo
- **WebGPURenderer major improvements** - Fix filterable depth textures, revert onSubmittedWorkDone usage, add onBeforeShadow()/onAfterShadow(), fix blending opacity in shadows, fix support for non-indexed BatchedMesh, fix hardware clipping issues, fix getArrayBufferAsync(), rename PostProcessingUtils to RendererUtils, introduce RenderTarget3D and RenderTargetArray, disable fog in shadow-material, fix depthTest with logarithmic depth buffer, respect TypedArray in StorageInstancedBufferAttribute
- **WebXRManager improvements** - Improve WebXR layers feature testing
- **WGSLNodeBuilder improvements** - Sampler for compute shader

### 🎨 **New Features**
- **Enhanced Documentation**: Improved post processing guide, updated material feature table
- **Enhanced Loaders**: DDSLoader 24 bit uncompressed RGB support, LineSegments2 raycast() fixes
- **Enhanced Controls**: OrbitControls keyRotateSpeed
- **Enhanced Utilities**: TiledLightsNode cache-key performance fixes

---

## r173 - January 31, 2025

### 🔥 **Major Changes**
- **Clean up** - Better code organization
- **BatchedMesh fixes** - Fix bug in deleteGeometry()
- **ChainMap improvements** - Avoid redundant internal weak map
- **ConstNode optimizations** - Optimize indexes
- **EventDispatcher improvements** - Obtain _listeners before if block
- **Geometries improvements** - Reuse arrayNeedsUint32() from core
- **GLSLNodeBuilder fixes** - Fix usage of flat qualifier
- **ImageUtils improvements** - Always use image/png in getDataURL()
- **Line fixes** - Fix index on intersection
- **NodeBuilder improvements** - Rename .monitor to .observer
- **NodeBuilderState improvements** - Update description
- **Nodes optimizations** - Optimize getCacheKey(), fix recursion with environment nodes
- **NodeMaterialObserver improvements** - Detect geometry exchange
- **NodeUtils improvements** - Simplify getCacheKey()
- **PMREMGenerator improvements** - Don't pollute node material scope
- **PointsNodeMaterial improvements** - Improve implementation, replace InstancedPointsNodeMaterial
- **PostProcessing improvements** - Allow usage with more than one instance
- **RenderContexts improvements** - Introduce getForClear(), add missing properties
- **Renderer improvements** - Fix viewport configuration of ArrayCamera, remove outdated comment, introduce colorBufferType
- **RenderObject improvements** - Fix geometry key for morph targets, improve cache key computation when rendering shadows
- **TSL improvements** - Fix optional parameter in Fn(), rename varying() to toVarying(), vertexStage() to toVertexStage(), add mat2 support, add missing atomicLoad support, add matrix operations support for floats, introduce array(), introduce struct()
- **VarNode fixes** - Fix getMemberType() reference
- **VideoFrameTexture improvements** - Add new class for WebCodecs API, add isVideoFrameTexture flag
- **WebGLBackend improvements** - Fix ArrayCamera pixel ratio, fix context parameter, fix depth formats
- **WebGLBackground improvements** - Reset meshes in dispose()
- **WebGPUAttributeUtils fixes** - Fix i16a/u16a patch
- **WebGPUBackend fixes** - Fix Timestamp Query
- **WebGPURenderer improvements** - Reduce memory churn when using chain maps, introduce .toConst(), Const(), Var(), rename timeStampQuerySet to timestampQuerySet, derives timestamp buffer size from BigUint64Array, fix Occlusion Query logic, fix shadow regression, add .outputType backend parameter, fix clear alpha in WebGLBackend, improve ArrayCamera performance and fix uniforms, enable dynamic resizing of cameras array of ArrayCamera, introduce TimestampQueryPool
- **WebGPUTextureUtils improvements** - Improve _copyImageToTexture()
- **WebXRManager improvements** - Do not try to init WebXRDepthSensing with cpu-optimized depth, further improvements to WebXR layers feature testing, safely check for XRWebGLBinding
- **XRManager improvements** - Add XR manager for WebGPURenderer, add layers support, add MSAA support
- **XRRenderTarget improvements** - Add new render target type for XR

### 🎨 **New Features**
- **Enhanced Documentation**: Add documentation of WebGPURenderer and related modules, improve BatchedMesh and InstancedMesh page, improve BlendModes module, improve ConvexGeometry page, improve LineMaterial page, improve Matrix4 page, improve RawShaderMaterial page, improve Scene page, improve Texture page, improve Color Management guide, make use of @deprecated tag in JSDoc, improve JSDoc types
- **Enhanced Examples**: Improve webgpu_lights_ies_spotlight example, fix glossy material in webgl_geometry_teapot example, add raycaster helper external demo, add webgpu_camera_array example, fix video decoder stalls issue in webgpu_video_frame example, combine LUT with coffee smoke demo
- **Enhanced Addons**: CCDIKSolver fix algorithm broken link, GLTFLoader remove redundant decay assignment, improve existing JSDoc, InteractiveGroup add disconnect(), MeshGouraudMaterial deprecate module, OutputPass support THREE.CustomToneMapping, TextGeometry remove deprecated code, TSLEncoder fix transpilation issues, WaterMesh improve lighting support

---

## r174 - February 27, 2025

### 🔥 **Major Changes**
- **Improve ESLint setup** - Better code quality
- **Animation improvements** - Rename frame parameter to xrFrame
- **BatchedMesh improvements** - Deprecate old instancing render paths
- **GLSLNodeBuilder improvements** - Check texture type when declaring usampler3D/sampler3D uniforms
- **MeshNormalNodeMaterial improvements** - Convert packed normal to working color space
- **PMREMGenerator improvements** - Add size and position options to fromScene()
- **PMREMNode improvements** - Manage own generator, fix caching
- **Renderer improvements** - Disable autoClear in output pass, return self in init()
- **RenderTarget fixes** - Fix copy of images
- **SpriteNodeMaterial improvements** - Set transparent=true as default, fix scaleNode type conversion
- **StructTypeNode fixes** - Fix inclusion when added to layout
- **TSL improvements** - Introduce RaymarchingBox and raymarchingTexture3D
- **WebGLBackend improvements** - Configure scissor/viewport before clear, fix depth regression, optimize vertex state definition, only invalidate framebuffers on supported devices
- **WebGLProgram improvements** - Assign currentRenderState in renderer.compile()
- **WebGPUBackend improvements** - Add support for setStencilReference(), fix clear()
- **WebGPURenderer improvements** - Fix clear for default framebuffer, add setOutputRenderTarget(), fix info metrics, simplify clear color generation, fix color space of clear colors, honor polygonOffset with WebGPU backend, add tone-mapping/output color space support for WebXR, fix output depth struct, fix storage buffer binding update and 4 bytes alignment, support rotation of env maps, fix storage buffer update range, fix mat2() arguments, add volumetric lighting, harmonize clear of MRT textures
- **XRManager improvements** - Simplify MSAA setup, mark XR rendertarget as needing resolve for depth or stencil

### 🎨 **New Features**
- **Enhanced Documentation**: Improve JSDoc setup, fix typos and types, improve dispose guide, add more JSDoc, add instructions for improving editor auto-completion, add Mattercraft to Wrappers and Frameworks guide, improve Chinese translation, improve LOD page, improve Raycaster page, improve displacementBias description
- **Enhanced Examples**: Clean up, update particle count to 500k in WebGPU compute example, adjust volume instances demo to write to depth, fix time usage
- **Enhanced Addons**: 3MFLoader fix parsing of assets with sub models, AfterImageNode refactor code and improve demo, CCDDIKSolver add blendFactor support, DDSLoader fix incorrect alpha when loading 24-bit uncompressed textures, FBXLoader handle out-of-bounds material assignments, MTLLoader add support for displacement maps, OutlinePass honor original overrideMaterial, Raymarching move raymarchingTexture3D to example and update webgpu_volume_perlin, Reflector add forceUpdate, SelectionHelper ensure DOM cleanup, Timer add connect()/disconnect(), TSL Transpiler support matrix types, support varying, support more matrix types and bool vectors, basic texture support, add support for discard

---

## r175 - March 28, 2025

### 🔥 **Major Changes**
- **Remove deprecated code** - Cleanup of legacy APIs
- **AnalyticLightNode fixes** - Fix call of setupShadowNode()
- **AnimationClip improvements** - Deprecate parseAnimation()
- **ArrayElementNode optimizations** - Optimize indexes
- **AtomicFunctionNode improvements** - Add inline support
- **Attributes fixes** - Fix null check
- **Backend improvements** - Move trackTimestamp to parent class
- **BufferGeometry fixes** - Fix clone index data copy
- **Controls improvements** - Require element in connect()
- **Earcut improvements** - Copy mapbox/earcut file into core libs
- **ExtrudeGeometry improvements** - Automatically clean shape data
- **FileLoader improvements** - Avoid undefined for members
- **ImageUtils improvements** - Add optional type parameter to getDataURL()
- **Material improvements** - Add allowOverride
- **MorphNode improvements** - Improve performance
- **NodeBuilder improvements** - Add abstract reference for buildFunctionCode()
- **NodeMaterial improvements** - Add support for compute() integrated into material
- **OperatorNode fixes** - Fix notEqual() redundant bool conversion
- **Renderer improvements** - Disallow render target resizing while in XR
- **ShadowMaskModel fixes** - Fix signatures
- **TextureNode improvements** - Add blur() check and warning
- **TSL improvements** - Simplify expression output, add samplerComparison, fix equal() inconsistent, allow max()/min() to take arbitrary number of arguments, avoid name collisions, improve warnings, deprecated modInt() and minor fixes, add debug(), add while to Loop(), simplified Fn() layout, improve vec* checks and warnings
- **WebGLBackend improvements** - Bring back 3D functionality for copyTextureToTexture()
- **WebGLRenderer improvements** - Refactor setRenderTargetTextures(), fixed readRenderTargetPixelsAsync() readability check, fix reference to drawingBufferColorSpace, fix setReversed() so reverseDepthBuffer: true works
- **WebGPUAttributeUtils improvements** - Use correct buffer offset for updateRanges, add int8/uint8 patch
- **WebGPUBackend improvements** - Make copyTextureToTexture() work with 3D textures
- **WebGPUConstants fixes** - Fix name of RG11B10UFloat
- **WebGPURenderer improvements** - Fix texture view caching and dispose event stacking, honor material.outputNode if used with MRT, RenderBundle support transparent objects, RenderBundle use correct LightsNode, revisions for release
- **WebGPUTextureUtils fixes** - Fix reference for BC4RSnorm
- **XRManager improvements** - Fix up AA for WebXR and use multisample extension only when needed, add more integrated support for WebXR Layers

### 🎨 **New Features**
- **Enhanced Documentation**: Move guides from old docs to manual, add more JSDoc, fix typings and typos, improve Chinese translation, improve French translation, fix links to homepage
- **Enhanced Examples**: Clean up, improve water demo, add BatchedMesh LOD and BVH example page, merge geometry demos, fix GUI colors in webgpu_compute_cloth example, fix instancedArray() usage of webgpu_compute_birds, fix texture path of webgpu_sandbox, merge OBJ demos, add new path demo, add webgpu_reflection_roughness, improve lottie example, add window resize event to webgl_geometry_extrude_shapes
- **Enhanced Addons**: ArcballControls add passive: false for wheel event, FBXLoader gracefully handle missing color data, RapierPhysics add removeMesh(), RoundedBoxGeometry fix parameters of parent class, TransformControls make gizmo colors configurable, TSL Transpiler add support for switch statements, fix unary negate after arithmetic operator, add simplified Fn() layout, introduce Linker and improvements, introduce WGSLEncoder

---

## r176 - April 23, 2025

### 🔥 **Major Changes**
- **Remove legacy code** - Cleanup of legacy APIs
- **Remove Luminance and LuminanceAlpha format** - Better format support
- **ArrowHelper improvements** - Replace cylinder with cone geometry
- **Animation fixes** - Fix ReferenceError in non-browser environment
- **Background improvements** - Make sure background nodes can be disposed of
- **BatchedMesh fixes** - Fix toJSON(), ObjectLoader integration
- **CapsuleGeometry improvements** - Add heightSegments parameter, change length param to height, fix UVs
- **ExtrudeGeometry fixes** - Fix regression introduced with last release
- **LightsNode improvements** - Honor spotlight maps in cache key
- **NodeMaterial fixes** - Fix alpha of vertex-color
- **NodeMaterialObserver improvements** - Force refresh when rendering velocity
- **RenderTarget fixes** - Fix depth texture assignment regression
- **ShadowNode improvements** - Inherit camera.layers only if shadow.camera.layers is not set
- **TSL improvements** - Don't flip normals when using flat shading, fix frontFacing when using material.flatShading, add dFdx and dFdy warnings, show shader stage in debug() message, fix blur() on Framebuffer, fix bitangent* when using material.flatShading, fix instance() optional parameter, introduce varying.setInterpolation(), fix optional Fn parameters, fix texture() matrix sync, fix early-z rejection, add increment() and decrement() and fix unusual for() expression syntax for transpiler, fix dispose() when using reflector(), fix and improve bvec operators, fix debug() changes the compiled code, add switch/case, add expression support for loop(), add Stack() and .toStack(), cache getShadowRenderObjectFunction(), fixes the return value of atomic* nodes, auto-cache atomic* nodes, fix denoise() sampler texture, improve debug() callback changing to (builder, code) signature
- **VelocityNode fixes** - Fix initial value of previous model matrix
- **WebGLRenderer improvements** - Fix binding __webglFramebuffer when mipmaps are used, support alphaToCoverage with shadows
- **WebGPURenderer improvements** - Introduce Shadow Map Array, introduce compatibilityMode, disable draw call when object.count = 0, make material.transparent behave as in WebGLRenderer, add Multiview support, introduce renderer.highPrecision
- **WGSLNodeBuilder improvements** - Improve isCustomStruct() checking
- **XRManager improvements** - Request reference space for both layers and non layers

### 🎨 **New Features**
- **Enhanced Documentation**: Clean up, simplify JSDoc output directory, fix typos and types, improve SkinningNode, JSDoc: Add import section for addons, improve Chinese translation
- **Enhanced Examples**: Clean up, added additional Rapier physics examples, fix AR hit-test, use InstancedMesh in webgl_clipping_advanced, fix WebXR Haptics example when entering VR from Oculus Browser button, add external "3d tiles" globe example, use post-processing and improve description in reverse depth buffer demo, add webgpu_caustics example and shadow revisions, call ImageBitmap.close() in webgl_loader_imagebitmap
- **Enhanced Addons**: Global fix SSAA/TRAA state reset, clean up, AfterImageNode fix usage of multiple nodes, GLTFLoader remove support detection for WebP and AVIF, IFFParser fix missing Debbuger attribute declarations, ImprovedNoise use MathUtils.lerp(), LottieLoader deprecated loader, inline library usage, MD2CharacterComplex fix frontDeceleration attribute name, OutlinePass fix using with BatchedMesh, PointerLockControls constant for mouse sensitivity, RapierPhysics add heightfield support, RoomEnvironment use InstancedMesh, TileShadowNode fix shadow manual update, TSLTranspiler add valid !=, fix typo, Water2Mesh fix missing material.transparent=true

---

## r177 - May 30, 2025

### 🔥 **Major Changes**
- **Remove deprecated code** - Cleanup of legacy APIs
- **Correct the blending formulas in all renderers** - Better blending
- **Upgrade monaco-editor** - Better editor support
- **Initial support for Float16Array in renderers** - Better data type support
- **Clock improvements** - Inline performance.now()
- **Frustum improvements** - Honor sprite offset in intersectsSprite()
- **GLBufferAttribute improvements** - Add normalized property
- **ImageLoader optimizations** - Optimize caching
- **Loader improvements** - Use unique cache keys per loader type
- **NodeBuilder fixes** - Fix interpolation specifier
- **NodeMaterial improvements** - Honor material.premultipliedAlpha in shader
- **Quaternion improvements** - Update epsilon in setFromUnitVectors()
- **RenderObject improvements** - Check attributes version of geometry
- **SampleNode improvements** - Remove PURE annotation
- **TSL improvements** - Fix Fn as parameter, introduce sample(), introduce textureBicubicLevel(), move TriplanarTexturesNode to triplanarTextures() Fn, move EquirectUVNode to equirectUV() Fn, move MatcapUVNode to matcapUV Fn constant, remove transformed* prefix, fix convertToTexture() auto resize, fix outgoingLight redeclaration, introduce Chromatic Aberration, fix inconsistent chaining for step(), rename premult to premultiplyAlpha, introduce tangentViewFrame and bitangentViewFrame, use node.nodeType instead of safeGetNodeType(), introduce subBuild()
- **WebGLPrograms improvements** - Don't use flat shading with enabled wireframe, fix cache key with gradient maps
- **WebGLRenderer improvements** - Correctly restore render target during transmission pass
- **WebGPUConstants improvements** - Add missing features
- **WebGPURenderer improvements** - Use correct invalidation array in WebGL backend, make MSAA with MRT work with WebGL backend, honor depth/stencil in blitFramebuffer(), add Storage3DTexture and StorageArrayTexture, allow storage buffer on Index attribute
- **XRManager improvements** - Silence opaque framebuffer warning
- **XRRenderTarget improvements** - Clean up

### 🎨 **New Features**
- **Enhanced Documentation**: Improve JSDoc, manual open external links in new tab, fix code typo in scene graph page, improve French translation, fix links to homepage
- **Enhanced Examples**: Clean up, improve water demo, add BatchedMesh LOD and BVH example page, merge geometry demos, fix GUI colors in webgpu_compute_cloth example, fix instancedArray() usage of webgpu_compute_birds, fix texture path of webgpu_sandbox, merge OBJ demos, add new path demo, add webgpu_reflection_roughness, improve lottie example, add window resize event to webgl_geometry_extrude_shapes
- **Enhanced Addons**: ArcballControls add passive: false for wheel event, FBXLoader gracefully handle missing color data, RapierPhysics add removeMesh(), RoundedBoxGeometry fix parameters of parent class, TransformControls make gizmo colors configurable, TSL Transpiler add support for switch statements, fix unary negate after arithmetic operator, add simplified Fn() layout, introduce Linker and improvements, introduce WGSLEncoder

---

## r178 - June 30, 2025

### 🔥 **Major Changes**
- **Remove deprecated code** - Cleanup of legacy APIs
- **Correct the blending formulas in all renderers** - Better blending
- **Upgrade monaco-editor** - Better editor support
- **Initial support for Float16Array in renderers** - Better data type support
- **Clock improvements** - Inline performance.now()
- **Frustum improvements** - Honor sprite offset in intersectsSprite()
- **GLBufferAttribute improvements** - Add normalized property
- **ImageLoader optimizations** - Optimize caching
- **Loader improvements** - Use unique cache keys per loader type
- **NodeBuilder fixes** - Fix interpolation specifier
- **NodeMaterial improvements** - Honor material.premultipliedAlpha in shader
- **Quaternion improvements** - Update epsilon in setFromUnitVectors()
- **RenderObject improvements** - Check attributes version of geometry
- **SampleNode improvements** - Remove PURE annotation
- **TSL improvements** - Fix Fn as parameter, introduce sample(), introduce textureBicubicLevel(), move TriplanarTexturesNode to triplanarTextures() Fn, move EquirectUVNode to equirectUV() Fn, move MatcapUVNode to matcapUV Fn constant, remove transformed* prefix, fix convertToTexture() auto resize, fix outgoingLight redeclaration, introduce Chromatic Aberration, fix inconsistent chaining for step(), rename premult to premultiplyAlpha, introduce tangentViewFrame and bitangentViewFrame, use node.nodeType instead of safeGetNodeType(), introduce subBuild()
- **WebGLPrograms improvements** - Don't use flat shading with enabled wireframe, fix cache key with gradient maps
- **WebGLRenderer improvements** - Correctly restore render target during transmission pass
- **WebGPUConstants improvements** - Add missing features
- **WebGPURenderer improvements** - Use correct invalidation array in WebGL backend, make MSAA with MRT work with WebGL backend, honor depth/stencil in blitFramebuffer(), add Storage3DTexture and StorageArrayTexture, allow storage buffer on Index attribute
- **XRManager improvements** - Silence opaque framebuffer warning
- **XRRenderTarget improvements** - Clean up

### 🎨 **New Features**
- **Enhanced Documentation**: Improve JSDoc, manual open external links in new tab, fix code typo in scene graph page, improve French translation, fix links to homepage
- **Enhanced Examples**: Clean up, improve water demo, add BatchedMesh LOD and BVH example page, merge geometry demos, fix GUI colors in webgpu_compute_cloth example, fix instancedArray() usage of webgpu_compute_birds, fix texture path of webgpu_sandbox, merge OBJ demos, add new path demo, add webgpu_reflection_roughness, improve lottie example, add window resize event to webgl_geometry_extrude_shapes
- **Enhanced Addons**: ArcballControls add passive: false for wheel event, FBXLoader gracefully handle missing color data, RapierPhysics add removeMesh(), RoundedBoxGeometry fix parameters of parent class, TransformControls make gizmo colors configurable, TSL Transpiler add support for switch statements, fix unary negate after arithmetic operator, add simplified Fn() layout, introduce Linker and improvements, introduce WGSLEncoder

---

## r179 - August 1, 2025

### 🔥 **Major Changes**
- **Optimize CI workflow** - Eliminate redundant setup steps
- **BatchedMesh fixes** - Fix setInstanceCount()
- **PassNode improvements** - Add compileAsync(), provide viewport and scissor API
- **ProjectorLight fixes** - Fix back-projection
- **Line2NodeMaterial improvements** - Remove unused lineWidth property
- **Line3 improvements** - Add method for computing closest squared distance between line segments
- **Loader improvements** - Add abort()
- **MaterialXNodes improvements** - Improved MaterialX import support to align with Blender's MaterialX exporter
- **Matrix4 improvements** - Rewrite makeOrthographic() for clarity
- **NodeMaterial improvements** - Make sure fog is applied only once
- **NodeMaterialObserver improvements** - Add checking the lights
- **NodeUtils improvements** - Ignore private sub properties in getNodeChildren()
- **Renderer improvements** - Make info log evaluation more robust
- **SkeletonHelper improvements** - Add setColors()
- **StorageTexture improvements** - Add .setSize()
- **Timer improvements** - Move into core
- **TSL improvements** - Double-check on parents of atomic functions to prevent errors, add load() function to texture(), introduce boolean for uniform(), sequential object as parameters for Fn(), rename label() to setName(), add debug() for stack when running outside code flow, introduce automatic use of toVar() to assign(), introduce computeKernel(), fix pass() build during sample() call using Mesh, viewportTexture() cache FramebufferTexture according to RenderTarget, introduce events, fix blocky gaussian blur
- **VideoTexture improvements** - Cancel rVFC on Dispose
- **WebGLRenderer improvements** - Improve reversed depth buffer support, support MRT for 2d array textures
- **WebGPUBackend improvements** - Remove obsolete argument from getDrawingBufferSize(), fix manual clear() regression
- **WebGPURenderer improvements** - Improve and fix texture bindings manager, SampledTexture extends of Sampler for bindings, persistent video texture approach, avoid hardcoding color spaces, explicitly set colorSpace for video textures
- **WebGPUUtils improvements** - Ensure sample count is valid
- **WebXRManager improvements** - Set glBinding separately from layer creation, disable left eye layer for right eye camera and vice versa, add Raw Camera Access module

### 🎨 **New Features**
- **Enhanced Documentation**: Clean up, add KTX2Exporter page, add USDZExporter page, improve AnimationClip page, improve KeyframeTrack page, improve Texture page, improve Korean translation, improve JSDoc
- **Enhanced Examples**: Clean up, improved webgpu_reflection example, add webgpu_postprocessing_dof_basic, upgrade meshopt_decoder.module.js to 0.22, switch to OrbitControls in webgl_shadowmap example, improve AA approach in WebGPU water demo, use onLoad() in webgpu_materials, add webgpu_compute_texture_3d example, rename import from three to three/webgpu in WebGPU demos, add GUI to webgpu_loader_materialx example, improve WebGPU SSR example, improve MaterialX example, improve WebGPU reflection example, improve transpiler example
- **Enhanced Addons**: EXRLoader added lossyDctChannelDecode, introduces output-format API, set color space to linear-sRGB, FBXLoader fix vertex color check, GTAOPass improve cache performance, exclude Line2 objects from AO calculation, HTMLMesh add support for email and password inputs, LensflareMesh use colorNode instead of fragmentNode, LightProbeGenerator support FloatType in fromCubeRenderTarget(), OutlinePass exclude Line2 objects from outline computation, RapierPhysics support RoundedBoxGeometry, RoomEnvironment set emissiveIntensity instead, RoundedBoxGeometry add type, parameters and toJSON(), SSAOPass improve cache performance, TRAANode new TRAA implementation, TTFLoader fix when TTF has different unicode assign to same glyph index, TSL Transpiler fix operator precedence of GLSLDecoder, USDZExporter add option for onlyVisible, export scene hierarchy, use object names, refactor to use two stages

---

## Key Features Summary

### 🚀 **Performance Improvements (r160-r179)**
- **Enhanced WebGPU support** with WebGL backend fallback
- **Better memory management** and resource cleanup
- **Improved rendering performance** with optimized pipelines
- **Enhanced mobile performance** and compatibility
- **Better compute shader support** with workgroup arrays and barriers
- **Optimized texture handling** with better binding management
- **Advanced TSL (Three.js Shading Language)** with compute kernels and events
- **Enhanced TiledLighting** for better lighting performance
- **Improved CI/CD workflow** with optimized build processes

### 🎨 **Graphics Enhancements (r160-r179)**
- **Advanced post-processing nodes** (Bloom, GTAO, SSR, SMAA, etc.)
- **Enhanced material system** with physically-based rendering
- **Improved shadow mapping** with PCF and PCFSoft support
- **Better WebXR support** with depth sensing and hand tracking
- **Enhanced lighting models** with indirect lighting refactoring
- **Better color management** with working color space support
- **Advanced TSL features** with raymarching, compute kernels, and events
- **Enhanced MaterialX support** with Blender integration
- **Improved volumetric lighting** and transmission effects

### 🔧 **Developer Experience (r160-r179)**
- **Better TypeScript support** with improved type definitions
- **Enhanced debugging tools** and error reporting
- **Improved documentation** and examples
- **Better development workflow** with optimized CI/CD
- **Enhanced TSL (Three.js Shading Language)** with better syntax
- **Better node material system** with improved caching
- **Advanced TSL transpiler** with WGSL support and matrix operations
- **Enhanced WebGPU debugging** with better error reporting
- **Improved build system** with modular entrypoints

### 🌐 **Web Standards (r160-r179)**
- **Enhanced WebXR support** with depth sensing and hand tracking
- **Better WebGPU integration** with improved performance
- **Enhanced WebGL compatibility** and fallback support
- **Improved mobile support** and touch controls
- **Better browser compatibility** with Firefox diagnostic fixes
- **Enhanced WebGL 2 support** with deprecated WebGL 1 removal
- **Advanced WebXR layers** with better camera access
- **Enhanced WebGPU features** with persistent video textures
- **Better WebCodecs integration** with VideoFrameTexture

---

## Migration Notes

### ⚠️ **Breaking Changes (r160-r179)**
- **WebGL 1 support removed** (r163) - Use WebGL 2 only
- **Deprecated APIs removed** - Update to new APIs across all versions
- **Float64BufferAttribute removed** (r162) - Use Float32BufferAttribute
- **WebGLMultipleRenderTargets deprecated** (r162) - Use RenderTarget with count option
- **useLegacyLights removed** (r165) - Use modern lighting system
- **Material property changes** - Update material configurations
- **Luminance and LuminanceAlpha format removed** (r176) - Use alternative formats
- **TSL API changes** - Update to new TSL syntax and functions
- **WebGPU module restructuring** (r170) - Some modules moved to addons

### 🔄 **Migration Steps**
1. **Update imports** - Use new module structure and three/addons/* aliases
2. **Replace deprecated APIs** - Use new equivalents (e.g., decodeText() deprecated)
3. **Update material configurations** - Use new property names and node materials
4. **Test WebGL compatibility** - Ensure WebGL 2 support and fallback
5. **Update WebXR code** - Use new depth sensing and hand tracking APIs
6. **Update WebGPU code** - Use new WebGPU renderer with WebGL fallback
7. **Update post-processing** - Use new FX node classes for effects
8. **Update TSL code** - Use new TSL syntax and functions
9. **Update WebGPU imports** - Some modules moved to addons in r170
10. **Update texture formats** - Replace removed Luminance formats

---

## Fire-Fest Implementation Notes

### 🎮 **Current Implementation (v0.01.3)**
- **Entity-Component System** with proper Three.js integration
- **Third-person camera system** with mouse look and smooth following
- **Physics integration** with Cannon.js for realistic movement
- **Input system** with pointer lock for responsive controls
- **Character rendering** with funny eyes and expressive features

### 🔥 **Battlefield Game Features (Planned)**
- **Advanced weapon systems** using Three.js raycasting and physics
- **Enhanced particle effects** using Three.js particle systems
- **Better terrain rendering** with instanced rendering for performance
- **Improved AI systems** with pathfinding and behavior trees

### 🚀 **Performance Optimizations (Using r160-r179 Features)**
- **LOD system implementation** using Three.js LOD class
- **Frustum culling** for efficient rendering
- **Instanced rendering** using InstancedMesh for large scenes
- **WebGPU support** for better performance on compatible devices
- **BatchedMesh** for efficient rendering of similar objects
- **TSL compute shaders** for advanced GPU computations
- **TiledLighting** for efficient lighting in large scenes
- **Enhanced WebXR layers** for better VR/AR performance

### 🎯 **Future Enhancements (Leveraging Latest Three.js)**
- **WebXR support** for VR/AR gameplay using WebXRManager
- **Advanced post-processing** using new FX node classes
- **Enhanced materials** using NodeMaterial system
- **Better shadows** using PCF and PCFSoft shadow mapping
- **Procedural generation** using Three.js geometry generators
- **Advanced TSL effects** using compute kernels and events
- **Enhanced MaterialX integration** for better material workflows
- **WebGPU compute shaders** for advanced game mechanics
- **Persistent video textures** for better video integration

---

**This knowledge base will be continuously updated as new Three.js versions are released and new features are discovered.**
