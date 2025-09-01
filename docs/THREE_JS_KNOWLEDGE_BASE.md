# Three.js Knowledge Base: r160 to r169

**Purpose**: Comprehensive documentation of Three.js advancements and changes from r160 to r169 for Fire-Fest development reference.

**Last Updated**: December 2024  
**Coverage**: Three.js r160 → r169 (Latest Stable)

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

## Key Features Summary

### 🚀 **Performance Improvements (r160-r169)**
- **Enhanced WebGPU support** with WebGL backend fallback
- **Better memory management** and resource cleanup
- **Improved rendering performance** with optimized pipelines
- **Enhanced mobile performance** and compatibility
- **Better compute shader support** with workgroup arrays and barriers
- **Optimized texture handling** with better binding management

### 🎨 **Graphics Enhancements (r160-r169)**
- **Advanced post-processing nodes** (Bloom, GTAO, SSR, SMAA, etc.)
- **Enhanced material system** with physically-based rendering
- **Improved shadow mapping** with PCF and PCFSoft support
- **Better WebXR support** with depth sensing and hand tracking
- **Enhanced lighting models** with indirect lighting refactoring
- **Better color management** with working color space support

### 🔧 **Developer Experience (r160-r169)**
- **Better TypeScript support** with improved type definitions
- **Enhanced debugging tools** and error reporting
- **Improved documentation** and examples
- **Better development workflow** with optimized CI/CD
- **Enhanced TSL (Three.js Shading Language)** with better syntax
- **Better node material system** with improved caching

### 🌐 **Web Standards (r160-r169)**
- **Enhanced WebXR support** with depth sensing and hand tracking
- **Better WebGPU integration** with improved performance
- **Enhanced WebGL compatibility** and fallback support
- **Improved mobile support** and touch controls
- **Better browser compatibility** with Firefox diagnostic fixes
- **Enhanced WebGL 2 support** with deprecated WebGL 1 removal

---

## Migration Notes

### ⚠️ **Breaking Changes (r160-r169)**
- **WebGL 1 support removed** (r163) - Use WebGL 2 only
- **Deprecated APIs removed** - Update to new APIs across all versions
- **Float64BufferAttribute removed** (r162) - Use Float32BufferAttribute
- **WebGLMultipleRenderTargets deprecated** (r162) - Use RenderTarget with count option
- **useLegacyLights removed** (r165) - Use modern lighting system
- **Material property changes** - Update material configurations

### 🔄 **Migration Steps**
1. **Update imports** - Use new module structure and three/addons/* aliases
2. **Replace deprecated APIs** - Use new equivalents (e.g., decodeText() deprecated)
3. **Update material configurations** - Use new property names and node materials
4. **Test WebGL compatibility** - Ensure WebGL 2 support and fallback
5. **Update WebXR code** - Use new depth sensing and hand tracking APIs
6. **Update WebGPU code** - Use new WebGPU renderer with WebGL fallback
7. **Update post-processing** - Use new FX node classes for effects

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

### 🚀 **Performance Optimizations (Using r160-r169 Features)**
- **LOD system implementation** using Three.js LOD class
- **Frustum culling** for efficient rendering
- **Instanced rendering** using InstancedMesh for large scenes
- **WebGPU support** for better performance on compatible devices
- **BatchedMesh** for efficient rendering of similar objects

### 🎯 **Future Enhancements (Leveraging Latest Three.js)**
- **WebXR support** for VR/AR gameplay using WebXRManager
- **Advanced post-processing** using new FX node classes
- **Enhanced materials** using NodeMaterial system
- **Better shadows** using PCF and PCFSoft shadow mapping
- **Procedural generation** using Three.js geometry generators

---

**This knowledge base will be continuously updated as new Three.js versions are released and new features are discovered.**
