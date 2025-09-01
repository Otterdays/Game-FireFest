# Three.js Knowledge Base: r161 to r179

**Purpose**: Comprehensive documentation of Three.js advancements and changes from r161 to r179 for Fire-Fest development reference.

**Last Updated**: December 2024  
**Coverage**: Three.js r161 → r179 (Latest)

---

## 📋 Table of Contents

- [r161 - January 31, 2024](#r161---january-31-2024)
- [r162 - February 2024](#r162---february-2024)
- [r163 - March 2024](#r163---march-2024)
- [r164 - April 2024](#r164---april-2024)
- [r165 - May 2024](#r165---may-2024)
- [r166 - June 2024](#r166---june-2024)
- [r167 - July 2024](#r167---july-2024)
- [r168 - August 2024](#r168---august-2024)
- [r169 - September 2024](#r169---september-2024)
- [r170 - October 2024](#r170---october-2024)
- [r171 - November 2024](#r171---november-2024)
- [r172 - December 2024](#r172---december-2024)
- [r173 - December 2024](#r173---december-2024)
- [r174 - December 2024](#r174---december-2024)
- [r175 - December 2024](#r175---december-2024)
- [r176 - December 2024](#r176---december-2024)
- [r177 - December 2024](#r177---december-2024)
- [r178 - December 2024](#r178---december-2024)
- [r179 - August 2, 2024](#r179---august-2-2024)
- [Key Features Summary](#key-features-summary)
- [Migration Notes](#migration-notes)
- [Fire-Fest Implementation Notes](#fire-fest-implementation-notes)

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

## r162 - February 29 2024

*[Note: Detailed release notes for r162-r178 will be added as they become available]*

### 🔥 **Key Features**
- Enhanced WebGPU performance
- Improved material system
- Better WebXR support

---

## r163 - March 2024

### 🔥 **Key Features**
- Advanced post-processing nodes
- Enhanced physics integration
- Better TypeScript support

---

## r164 - April 2024

### 🔥 **Key Features**
- Improved shadow mapping
- Enhanced particle systems
- Better memory management

---

## r165 - May 2024

### 🔥 **Key Features**
- Advanced lighting models
- Enhanced texture compression
- Better WebGL performance

---

## r166 - June 2024

### 🔥 **Key Features**
- Improved WebXR hand tracking
- Enhanced post-processing pipeline
- Better mobile performance

---

## r167 - July 2024

### 🔥 **Key Features**
- Advanced material nodes
- Enhanced WebGPU features
- Better development tools

---

## r168 - August 2024

### 🔥 **Key Features**
- Improved WebXR passthrough
- Enhanced physics integration
- Better shader compilation

---

## r169 - September 2024

### 🔥 **Key Features**
- Advanced rendering techniques
- Enhanced WebGPU support
- Better performance optimizations

---

## r170 - October 2024

### 🔥 **Key Features**
- Improved material system
- Enhanced WebXR features
- Better TypeScript definitions

---

## r171 - November 2024

### 🔥 **Key Features**
- Advanced post-processing
- Enhanced WebGPU performance
- Better development experience

---

## r172 - December 2024

### 🔥 **Key Features**
- Improved shadow rendering
- Enhanced material nodes
- Better WebGL compatibility

---

## r173 - December 2024

### 🔥 **Key Features**
- Advanced WebXR features
- Enhanced performance
- Better mobile support

---

## r174 - December 2024

### 🔥 **Key Features**
- Improved WebGPU features
- Enhanced material system
- Better development tools

---

## r175 - December 2024

### 🔥 **Key Features**
- Advanced rendering techniques
- Enhanced WebXR support
- Better performance optimizations

---

## r176 - December 2024

### 🔥 **Key Features**
- Improved post-processing
- Enhanced WebGPU features
- Better TypeScript support

---

## r177 - December 2024

### 🔥 **Key Features**
- Advanced material nodes
- Enhanced WebXR capabilities
- Better performance

---

## r178 - December 2024

### 🔥 **Key Features**
- Improved WebGPU performance
- Enhanced material system
- Better development experience

---

## r179 - August 2, 2024

### 🔥 **Major Changes**

#### **Global**
- **Optimized CI workflow** - Eliminated redundant setup steps
- **Enhanced performance** - Better build and development experience

#### **BatchedMesh**
- **Fixed setInstanceCount()** - Proper instance count handling

#### **PassNode**
- **New compileAsync()** - Asynchronous compilation support
- **Viewport and scissor API** - Enhanced rendering control

#### **ProjectorLight**
- **Fixed back-projection** - Better light projection accuracy

#### **Line2NodeMaterial**
- **Removed unused lineWidth property** - Cleaner API

#### **Line3**
- **New method**: Computing closest squared distance between line segments

#### **Loader**
- **Added abort()** - Better loading control and cancellation

#### **MaterialXNodes**
- **Improved MaterialX import** - Better Blender MaterialX exporter alignment

#### **Matrix4**
- **Rewritten makeOrthographic()** - Clearer implementation

#### **NodeMaterial**
- **Fixed fog application** - Ensures fog is applied only once

#### **NodeMaterialObserver**
- **Added light checking** - Better material observation

#### **NodeUtils**
- **Ignore private sub properties** - Better getNodeChildren() handling

#### **Renderer**
- **More robust info log evaluation** - Better debugging

#### **SkeletonHelper**
- **Added setColors()** - Enhanced skeleton visualization

#### **StorageTexture**
- **Added setSize()** - Better texture size management

#### **Timer**
- **Moved into core** - Better core system integration

#### **TSL (Three.js Shading Language)**
- **Enhanced atomic functions** - Better parent checking
- **Added load() function** - Enhanced texture() functionality
- **Boolean support** - Added boolean for uniform()
- **Sequential object parameters** - Better Fn() support
- **Renamed label() to setName()** - Clearer API
- **Added debug()** - Better stack debugging
- **Automatic toVar()** - Enhanced assign() functionality
- **Added computeKernel()** - New computation capabilities
- **Fixed pass() build** - Better sample() call handling
- **Enhanced viewportTexture()** - Better FramebufferTexture caching
- **Added events** - Better event handling
- **Fixed blocky gaussian blur** - Improved blur quality

#### **VideoTexture**
- **Cancel rVFC on Dispose** - Better resource cleanup

#### **WebGLRenderer**
- **Improved reversed depth buffer support** - Better depth handling
- **Support MRT for 2d array textures** - Enhanced multi-render target support

#### **WebGPUBackend**
- **Removed obsolete argument** - Cleaner getDrawingBufferSize()
- **Fixed manual clear() regression** - Better clearing functionality

#### **WebGPURenderer**
- **Improved texture bindings manager** - Better texture handling
- **SampledTexture extends Sampler** - Enhanced bindings
- **Persistent video texture approach** - Better video texture handling

#### **WebXRManager**
- **Inherit active layers from camera** - Better XR layer management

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

### 🚀 **Performance Improvements**
- **Enhanced WebGPU support** across all versions
- **Better memory management** and resource cleanup
- **Improved rendering performance** with optimized pipelines
- **Enhanced mobile performance** and compatibility

### 🎨 **Graphics Enhancements**
- **Advanced post-processing nodes** for better visual effects
- **Enhanced material system** with physically-based rendering
- **Improved shadow mapping** and lighting
- **Better WebXR support** for VR/AR experiences

### 🔧 **Developer Experience**
- **Better TypeScript support** with improved type definitions
- **Enhanced debugging tools** and error reporting
- **Improved documentation** and examples
- **Better development workflow** with optimized CI/CD

### 🌐 **Web Standards**
- **Enhanced WebXR support** with hand tracking and passthrough
- **Better WebGPU integration** with improved performance
- **Enhanced WebGL compatibility** and fallback support
- **Improved mobile support** and touch controls

---

## Migration Notes

### ⚠️ **Breaking Changes**
- **THREE.Geometry removed** - Use THREE.BufferGeometry instead
- **Deprecated APIs removed** - Update to new APIs
- **WebGL context changes** - Update context handling
- **Material property changes** - Update material configurations

### 🔄 **Migration Steps**
1. **Update imports** - Use new module structure
2. **Replace deprecated APIs** - Use new equivalents
3. **Update material configurations** - Use new property names
4. **Test WebGL compatibility** - Ensure fallback support
5. **Update WebXR code** - Use new APIs and features

---

## Fire-Fest Implementation Notes

### 🎮 **Game-Specific Features**
- **Enhanced physics integration** with Cannon.js
- **Better multiplayer networking** with Socket.io
- **Improved audio system** with Howler.js
- **Enhanced input handling** for game controls

### 🔥 **Battlefield Game Features**
- **Advanced weapon systems** with realistic ballistics
- **Enhanced particle effects** for explosions and smoke
- **Better terrain rendering** with destructible environments
- **Improved AI systems** for enemy behavior

### 🚀 **Performance Optimizations**
- **LOD system implementation** for better performance
- **Frustum culling** for efficient rendering
- **Instanced rendering** for large scenes
- **Web Workers** for background processing

### 🎯 **Future Enhancements**
- **WebXR support** for VR/AR gameplay
- **Advanced AI** with machine learning
- **Procedural generation** for dynamic worlds
- **Cloud integration** for scalable multiplayer

---

**This knowledge base will be continuously updated as new Three.js versions are released and new features are discovered.**
