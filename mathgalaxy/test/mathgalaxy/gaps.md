# 数学星图 · 缺口清单（提到了，但没节点 / 没边）

规模：3433 节点 / 14232 连线。本文件由 `tools/build.mjs` 生成，**警告级**，不是硬门。

怎么读：
- **第一节**：`src/data/gaps.js` 里的候选词，正文提到了 N 次，却没有任何节点的名字/别名对得上 ⇒ 这是个洞。
- **第二节**：某节点陈述里出现了定义 `X` 的名字，却没有通向 `X` 的边 —— 读者顺着这个词会掉下去。
- **第三节**：候选词表里**一次都没提到**的词（真空白：连「提过」都没有）。

⚠️ 第二节会误报（「顺嘴提一句」也算），所以只列出来给人看，不做断言。

## 一、提到了但没有节点（10 个）

### 角度　出现 7 次
`prop.conformal-iff` · `def.exponential-map` · `def.riemannian-metric` · `ex.h1-circle` · `thm.constant-gauss-curvature` · `def.inverse-trig`

### 概率　出现 6 次
`def.convergence-in-measure` · `def.measure-space` · `lem.fatou` · `thm.cauchy-in-measure` · `def.tangent-distribution`

### 自然对数　出现 4 次
`thm.monotone-inverse` · `prop.log-properties` · `def.log-function` · `thm.elementary-derivatives`

### 幂函数　出现 4 次
`prop.standard-maps` · `thm.elementary-derivatives` · `def.logarithm-branch`

### 调和形式　出现 2 次
`thm.divergence-theorem` · `def.hodge-laplacian`

### 弧度　出现 1 次
`def.inverse-trig`

### 求根公式　出现 1 次
`thm.quintic-unsolvable`

### Hodge 理论　出现 1 次
`thm.divergence-theorem`

### 表示论　出现 1 次
`thm.schur-sectional-curvature`

### 图论　出现 1 次
`def.graph`

## 二、陈述用到更深的定义却没有边（134 处）

- `def.lie-algebra`（Lie 代数 · L10）用到 `def.left-invariant-field`（左不变向量场 · L28）　落差 18
- `def.lie-algebra`（Lie 代数 · L10）用到 `def.vector-field`（向量场 · L27）　落差 17
- `def.lie-algebra`（Lie 代数 · L10）用到 `def.tangent-space-with-boundary`（切空间（含边界点） · L27）　落差 17
- `def.lie-algebra`（Lie 代数 · L10）用到 `def.tangent-space-manifold`（切空间 · L25）　落差 15
- `def.algebraic-perfect-pairing`（代数完美配对 · L11）用到 `def.perfect-pairing`（完美配对 · L25）　落差 14
- `def.topological-convergence`（极限（滤子/网） · L7）用到 `def.function-limit`（函数极限 · L21）　落差 14
- `def.separable-space`（可分空间 · L8）用到 `def.normed-space`（赋范空间 · L22）　落差 14
- `def.form-orthogonal-complement`（双线性型的正交补 · L11）用到 `def.orthogonal-complement`（正交补 · L22）　落差 11
- `def.topological-manifold-with-boundary`（带边拓扑流形 · L9）用到 `def.topological-manifold`（拓扑流形 · L19）　落差 10
- `def.object-slice-category`（切片范畴 · L6）用到 `def.slice-category`（切片范畴 · L15）　落差 9
- `def.object-coslice-category`（余切片范畴 · L6）用到 `def.slice-category`（切片范畴 · L15）　落差 9
- `def.lagrangian-subspace`（Lagrange 子空间 · L13）用到 `def.orthogonal-complement`（正交补 · L22）　落差 9
- `def.mobius-band`（莫比乌斯带 · L6）用到 `def.quotient-vs`（商空间 · L15）　落差 9
- `def.group-normal-closure`（群中子集的正规闭包 · L8）用到 `def.normal-closure`（正规闭包 · L16）　落差 8
- `prop.bernoulli-identities`（Bernoulli 数的生成函数与多项式恒等式 · L15）用到 `def.power-series`（幂级数 · L22）　落差 7
- `prop.relative-homotopy-equivalence`（相对同伦是等价关系 · L8）用到 `def.path-homotopy`（道路同伦 · L15）　落差 7
- `def.subspace-topology`（子空间拓扑 · L3）用到 `def.subspace`（子空间 · L9）　落差 6
- `def.category-of-topological-spaces`（拓扑空间范畴 Top · L7）用到 `def.equalizer`（等化子 · L13）　落差 6
- `def.category-of-topological-spaces`（拓扑空间范畴 Top · L7）用到 `def.coequalizer`（余等化子 · L13）　落差 6
- `def.sequential-space`（序列空间 · L8）用到 `def.column-space`（列空间 · L13）　落差 5
- `def.connected`（连通与连通分量 · L4）用到 `def.subspace`（子空间 · L9）　落差 5
- `def.triangulated-category`（三角范畴 · L17）用到 `def.distinguished-triangle`（导出三角 · L22）　落差 5
- `def.additive-functor`（加法函子 · L10）用到 `def.additive-category`（加法范畴 · L15）　落差 5
- `prop.quotient-of-compact`（紧空间的商紧 · L10）用到 `def.quotient-vs`（商空间 · L15）　落差 5
- `def.tensor-product-vs`（张量积（向量空间） · L11）用到 `def.tensor-module`（张量积 · L16）　落差 5
- `def.smooth-scheme-morphism`（概形的光滑态射 · L19）用到 `def.partial-derivative`（偏导数 · L24）　落差 5
- `def.closed-discrete-subgroup`（闭离散子群 · L4）用到 `def.subspace`（子空间 · L9）　落差 5
- `prop.hausdorff-reflective`（Hausdorff 空间是反射子范畴 · L11）用到 `def.quotient-vs`（商空间 · L15）　落差 4
- `def.singular-cube`（奇异方块 · L21）用到 `def.smooth-map`（光滑映射 · L25）　落差 4
- `def.simplicial-complex`（单纯复形 · L21）用到 `def.weak-topology`（弱拓扑 · L25）　落差 4
- `def.topological-fiber-bundle`（拓扑纤维丛 · L22）用到 `def.fiber-bundle`（纤维丛 · L26）　落差 4
- `def.topological-vector-bundle`（拓扑向量丛 · L23）用到 `def.vector-bundle`（向量丛 · L27）　落差 4
- `thm.baire-open-subset`（Baire 的开子集是 Baire · L5）用到 `def.subspace`（子空间 · L9）　落差 4
- `def.tensor-representation`（张量积表示 · L12）用到 `def.tensor-module`（张量积 · L16）　落差 4
- `prop.subspace-continuity`（子空间拓扑的映射判据 · L6）用到 `def.subspace`（子空间 · L9）　落差 3
- `def.object-slice-category`（切片范畴 · L6）用到 `def.forgetful-functor`（遗忘函子 · L9）　落差 3
- `def.object-coslice-category`（余切片范畴 · L6）用到 `def.forgetful-functor`（遗忘函子 · L9）　落差 3
- `prop.stone-reflective`（Stone 空间是紧 Hausdorff 空间的反射子范畴 · L12）用到 `def.quotient-vs`（商空间 · L15）　落差 3
- `prop.closed-normal-subspace`（正规空间的闭子空间正规 · L6）用到 `def.subspace`（子空间 · L9）　落差 3
- `def.kappa-compactly-generated`（界内紧生成空间 · L10）用到 `def.compactly-generated`（紧生成空间 · L13）　落差 3
- `prop.zmod-is-ab`（Z-模就是阿贝尔群 · L12）用到 `def.category-of-rings`（环范畴 · L15）　落差 3
- `def.fine-sheaf`（细层 · L17）用到 `def.partition-of-unity`（单位分解 · L20）　落差 3
- `def.intrinsic-quantity`（内蕴量 · L30）用到 `def.geodesic-curvature`（测地曲率 · L33）　落差 3
- `prop.pasting-closed-cover`（有限闭覆盖的粘贴引理 · L6）用到 `def.subspace`（子空间 · L9）　落差 3
- `def.cw-complex`（CW 复形 · L22）用到 `def.weak-topology`（弱拓扑 · L25）　落差 3
- `def.riemann-sphere`（扩充复平面与球极投影 · L20）用到 `def.unit-sphere`（单位球面 · L23）　落差 3
- `def.topological-vector-bundle`（拓扑向量丛 · L23）用到 `def.fiber-bundle`（纤维丛 · L26）　落差 3
- `def.completely-normal-space`（完全正规空间 · L6）用到 `def.subspace`（子空间 · L9）　落差 3
- `def.transition-function`（转移函数 · L24）用到 `def.vector-bundle`（向量丛 · L27）　落差 3
- `def.topological-bundle-operations`（拓扑向量丛的逐纤维运算 · L24）用到 `def.vector-bundle`（向量丛 · L27）　落差 3
- `def.continuous-bundle-section`（丛的连续截面 · L24）用到 `def.vector-bundle`（向量丛 · L27）　落差 3
- `def.closed-discrete-subgroup`（闭离散子群 · L4）用到 `def.topological-group`（拓扑群 · L7）　落差 3
- `def.category-of-groups`（群范畴 Grp · L7）用到 `def.forgetful-functor`（遗忘函子 · L9）　落差 2
- `def.category-of-topological-spaces`（拓扑空间范畴 Top · L7）用到 `def.subspace`（子空间 · L9）　落差 2
- `def.elementary-topos`（初等拓扑斯 · L16）用到 `def.topos`（拓扑斯 · L18）　落差 2
- `def.internal-hom-complex`（内部 Hom 复形 · L17）用到 `def.internal-hom`（内 Hom · L19）　落差 2
- `def.convex-function`（凸函数 · L21）用到 `def.strictly-convex`（严格凸 · L23）　落差 2
- `def.curvature-tensor`（Riemann 曲率张量 · L29）用到 `def.levi-civita-connection`（Levi-Civita 联络 · L31）　落差 2
- `def.retraction`（收缩核 · L7）用到 `def.subspace`（子空间 · L9）　落差 2
- `def.singular-homology`（奇异同调群 · L21）用到 `def.simplicial-boundary`（边缘算子 · L23）　落差 2
- `def.transition-function`（转移函数 · L24）用到 `def.fiber-bundle`（纤维丛 · L26）　落差 2
- `def.annihilator-element`（模元素的零化子 · L9）用到 `def.annihilator`（零化子 · L11）　落差 2
- `def.oriented-vector-bundle`（定向向量丛 · L25）用到 `def.vector-bundle`（向量丛 · L27）　落差 2
- `def.complexified-bundle`（复化丛 · L25）用到 `def.vector-bundle`（向量丛 · L27）　落差 2
- `def.continuous-bundle-section`（丛的连续截面 · L24）用到 `def.fiber-bundle`（纤维丛 · L26）　落差 2
- `def.compact`（紧 · L8）用到 `def.subspace`（子空间 · L9）　落差 1
- `def.quasi-norm`（拟范数与 p-Banach 空间 · L22）用到 `def.banach-space`（Banach 空间 · L23）　落差 1
- `def.category-of-abelian-groups`（阿贝尔群范畴 Ab · L8）用到 `def.forgetful-functor`（遗忘函子 · L9）　落差 1
- `prop.object-slice-terminal`（切片范畴的终对象 · L14）用到 `def.slice-category`（切片范畴 · L15）　落差 1
- `prop.object-coslice-initial`（余切片范畴的始对象 · L14）用到 `def.slice-category`（切片范畴 · L15）　落差 1
- `def.semi-normed-ab-group`（半范数阿贝尔群 · L19）用到 `def.seminorm`（半范数 · L20）　落差 1
- `prop.convex-secant-slopes`（凸函数的割线斜率判据 · L22）用到 `def.strictly-convex`（严格凸 · L23）　落差 1
- `prop.bernoulli-identities`（Bernoulli 数的生成函数与多项式恒等式 · L15）用到 `def.quotient-representation`（商表示 · L16）　落差 1
- `def.multilinear-form`（多重线性型 · L9）用到 `def.multilinear-map`（多线性映射 · L10）　落差 1
- `def.alternating-form`（交错型 · L10）用到 `def.alternating-map`（交错多线性映射 · L11）　落差 1
- `def.moving-frame`（活动标架 · L28）用到 `def.form-on-manifold`（微分形式 · L29）　落差 1
- `prop.surface-induced-connection`（曲面的切向投影联络 · L30）用到 `def.levi-civita-connection`（Levi-Civita 联络 · L31）　落差 1
- `def.affine-connection`（仿射联络 · L26）用到 `def.vector-field`（向量场 · L27）　落差 1
- `prop.curvature-tensor-symmetries`（曲率张量的对称性 · L30）用到 `def.levi-civita-connection`（Levi-Civita 联络 · L31）　落差 1
- `def.biholomorphic`（双全纯映射 · L25）用到 `def.riemann-surface`（Riemann 曲面 · L26）　落差 1
- `def.volume-form`（体积形式 · L30）用到 `def.integral-form`（形式的积分 · L31）　落差 1
- `def.volume-density`（体积密度 · L29）用到 `def.volume-form`（体积形式 · L30）　落差 1
- `def.gateaux-derivative`（Gâteaux 导数 · L24）用到 `def.directional-derivative`（方向导数 · L25）　落差 1
- `def.relative-algebraic-closure`（相对代数闭包 · L14）用到 `def.algebraic-closure`（代数闭包 · L15）　落差 1
- `prop.topological-bundle-operations`（逐纤维运算的连续换图 · L26）用到 `def.vector-bundle`（向量丛 · L27）　落差 1
- `def.polynomial-ring-over-ring`（交换环上的多项式环 · L8）用到 `def.polynomial-ring`（多项式环 · L9）　落差 1
- `def.sigma-finite-measure`（σ-有限测度 · L21）用到 `def.finite-measure`（有限测度 · L21）
- `def.semifinite-measure`（半有限测度 · L21）用到 `def.finite-measure`（有限测度 · L21）
- `def.lebesgue-measure-euclidean`（欧氏空间的 Lebesgue 测度 · L24）用到 `def.lebesgue-measurable`（Lebesgue 可测 · L24）
- `prop.subspace-transitive`（子空间拓扑的传递性 · L9）用到 `def.subspace`（子空间 · L9）
- `prop.connected-components`（连通分量的极大性与划分 · L5）用到 `def.connected-component`（连通分量 · L5）
- `prop.hausdorff-compact-closed`（Hausdorff 空间的紧子集闭 · L9）用到 `def.subspace`（子空间 · L9）
- `def.forgetful-functor`（遗忘函子 · L9）用到 `def.concrete-category`（具体范畴 · L9）
- `def.coequalizer`（余等化子 · L13）用到 `def.equalizer`（等化子 · L13）
- `def.regular-monomorphism`（正则单态射 · L15）用到 `def.additive-category`（加法范畴 · L15）
- `def.object-coslice-category`（余切片范畴 · L6）用到 `def.object-slice-category`（切片范畴 · L6）
- `prop.pre-abelian-finite-limits`（预阿贝尔范畴的有限极限判据 · L17）用到 `def.abelian-category`（阿贝尔范畴 · L17）
- `def.amalgamated-free-product`（融合自由积 · L16）用到 `def.normal-closure`（正规闭包 · L16）
- `prop.localization-paths`（小范畴的局部化存在 · L9）用到 `def.functor-category`（函子范畴 · L9）
- `def.totally-disconnected`（完全不连通空间 · L5）用到 `def.connected-component`（连通分量 · L5）
- `def.bounded-seminormed-ab-hom`（半范数阿贝尔群的有界同态 · L20）用到 `def.seminorm`（半范数 · L20）
- `def.kernel-cokernel-sequence`（核–余核列 · L15）用到 `def.additive-category`（加法范畴 · L15）
- `prop.compact-basic-operations`（紧性的基本操作 · L9）用到 `def.subspace`（子空间 · L9）
- `def.multilinear-form`（多重线性型 · L9）用到 `def.linear-map`（线性映射 · L9）
- `def.alternating-form`（交错型 · L10）用到 `def.multilinear-map`（多线性映射 · L10）
- `def.bilinear-form`（双线性型 · L10）用到 `def.bilinear-map`（双线性映射 · L10）
- `def.bilinear-map`（双线性映射 · L10）用到 `def.multilinear-map`（多线性映射 · L10）
- `def.stable-infinity-category`（稳定无穷范畴 · L19）用到 `def.homotopy-category`（同伦范畴 · L19）
- `def.tensor-module`（张量积 · L16）用到 `def.free-abelian-group`（自由阿贝尔群 · L16）
- `def.connection-form`（联络形式 · L29）用到 `def.form-on-manifold`（微分形式 · L29）
- `def.curvature-tensor`（Riemann 曲率张量 · L29）用到 `def.riemannian-manifold`（黎曼流形 · L29）
- `thm.bianchi-identity`（Bianchi 恒等式 · L31）用到 `def.levi-civita-connection`（Levi-Civita 联络 · L31）
- `def.related-vector-fields`（相关向量场 · L28）用到 `def.lie-bracket`（Lie 括号 · L28）
- `def.tensor-field`（张量场 · L29）用到 `def.form-on-manifold`（微分形式 · L29）
- `def.lie-algebra`（Lie 代数 · L10）用到 `def.bilinear-map`（双线性映射 · L10）
- `def.volume-density`（体积密度 · L29）用到 `def.riemannian-manifold`（黎曼流形 · L29）
- `def.strong-deformation-retraction`（强形变收缩 · L9）用到 `def.subspace`（子空间 · L9）
- `def.fundamental-groupoid`（基本群胚 · L17）用到 `def.fundamental-group`（基本群 · L17）
- `def.compact-uniform-convergence`（紧子集上的一致收敛 · L23）用到 `def.compact-interval-uniform-convergence`（内闭一致收敛 · L23）
- `prop.tychonoff-cube`（完全正则空间的方体嵌入判据 · L9）用到 `def.subspace`（子空间 · L9）
- `def.closed-form`（闭形式 · L32）用到 `def.exact-form`（恰当形式 · L32）
- `def.compactification`（紧化 · L9）用到 `def.subspace`（子空间 · L9）
- `def.net`（网 · L4）用到 `def.directed-preorder`（有向预序集 · L4）
- `prop.separable-image`（可分空间的连续像可分 · L9）用到 `def.subspace`（子空间 · L9）
- `def.orthonormal-set`（完备标准正交族 · L24）用到 `def.hilbert-space`（Hilbert 空间 · L24）
- `def.uniformly-convex`（一致凸 · L23）用到 `def.unit-sphere`（单位球面 · L23）
- `def.strictly-convex`（严格凸 · L23）用到 `def.unit-sphere`（单位球面 · L23）
- `def.uniformly-equicontinuous`（一致等度连续 · L23）用到 `def.equicontinuous`（等度连续 · L23）
- `def.form-pointwise-inner-product`（形式的逐点内积 · L29）用到 `def.riemannian-manifold`（黎曼流形 · L29）
- `def.dual-representation`（对偶表示 · L12）用到 `def.dual-basis`（对偶基 · L12）
- `prop.exterior-complementary-perfect-pairing`（互补次数外幂的完美配对 · L25）用到 `def.perfect-pairing`（完美配对 · L25）
- `def.inverse-limit-sets`（集合的有向逆向极限 · L6）用到 `def.directed-poset`（有向偏序集 · L6）
- `def.finitely-generated-ideal`（有限生成理想 · L9）用到 `def.principal-ideal`（主理想 · L9）
- `def.compact-open-subgroup`（紧开子群 · L9）用到 `def.subspace`（子空间 · L9）

## 二·补　白名单里的（38 条，已判「不是缺边」）

每条都写了为什么。⛔ 为了让这一节变短而加条目 = 刷绿，审阅时逐条看理由。

- `def.invariant-polynomial` 提到 `def.characteristic-class` —— 方向相反：不变多项式是**输入**，示性类是它的产物；本节点只在「用途」一句里点了示性类。
- `thm.chern-weil` 提到 `def.characteristic-class` —— 示性类在本图是陈类的上位概念，而陈–Weil 直接造的是**陈类**（已有 `thm.chern-weil → def.chern-class`）。
- `def.bundle-section` 提到 `def.vector-field` —— 「向量场是截面的特例」是**比喻式对照**，定义本身不用向量场。
- `def.bundle-section` 提到 `def.form-on-manifold` —— 只是举例「微分形式也是截面」，不是依赖。
- `def.bundle-section` 提到 `def.differential-form` —— 同上（举例），且指向的是 $\mathbb{R}^n$ 版，容易连错口径。
- `def.lie-algebra` 提到 `def.lie-group` —— Lie 代数独立定义；提到 Lie 群只是解释「它从哪来」（线性化）。
- `def.connection-form` 提到 `def.second-fundamental-form` —— 「第二基本形式由它算出」是**后果**，定义不用它。
- `def.connection-form` 提到 `def.gauss-curvature` —— 同上（Gauss 曲率是它的产物）。
- `def.curvature-tensor` 提到 `def.second-fundamental-form` —— 原句是「**没有**法向、没有第二基本形式」—— 否定式提及。
- `prop.syzygy-stability` 提到 `def.projective-dimension` —— 原句是「这正是投射维数能良定义的原因」—— 后果，不是前提。
- `def.affine-connection` 提到 `def.geodesic` —— 「进而谈加速度、测地线」是**前瞻**，定义不用测地线。
- `prop.mobius-classification` 提到 `def.geodesic` —— 「沿测地线平移」是双曲型的**几何解释**，分类本身只用矩阵。
- `thm.darboux` 提到 `def.riemannian-metric` —— 原句是「Riemann 度量**做不到**这一点」—— 尖锐对照，不是依赖。
- `prop.pretopos-factorization` 提到 `def.topos` —— 命中的是「预拓扑斯」的子串。
- `def.precanonical-topology` 提到 `def.topos` —— 命中的是「预拓扑斯」的子串。
- `def.bound` 提到 `def.ordered-field` —— 原句是「见『$\mathbb{R}$ 是完备有序域』」—— 导航式提醒。
- `def.ac-function` 提到 `def.absolute-continuity` —— **同名不同物**：这里是「绝对连续**函数**」，那个节点是「测度的绝对连续性（$\mu \ll \nu$）」。
- `def.t35-space` 提到 `def.regular-space` —— 「加了 $T_1$ 之后叫完全正则空间」是**命名备注**，不是依赖。
- `prop.spectral-sequence-page-picture` 提到 `def.vector-field` —— 「同一张图上不同的『向量场』」是**比喻**（打引号的）。
- `prop.pullback-forms` 提到 `def.vector-field` —— 「向量场只能正着推」是**对照**（说形式能力更强）。
- `def.riemannian-metric` 提到 `def.geodesic` —— 「也才有测地线与曲率」是**前瞻**（度量是它们的来源）。
- `prop.subobject-lattice` 提到 `def.topos` —— 命中的是「预拓扑斯」的子串（本命题的前提就是预拓扑斯）。
- `prop.geodesic-existence` 提到 `def.exponential-map` —— 原句是「下一站的指数映射」—— 明确的前向指路。
- `thm.symplectic-normal-form` 提到 `def.inertia-index` —— 与实对称型分类的**对照**，不是前提。
- `def.quotient-topology` 提到 `def.quotient-vs` —— **同名不同物**：这里是拓扑的**商空间**，那个节点是向量空间的商 $V/U$。
- `prop.module-tensor-universal` 提到 `def.tensor-product-vs` —— **同名不同物**：这里是**模**的张量积，那个节点是向量空间的张量积。
- `def.fiber-bundle` 提到 `def.lie-group` —— 纤维丛本身不需要 Lie 群：只有「结构群」那一层才需要，而结构群已由 `def.fiber-bundle → def.structure-group` 覆盖（结构群节点自己连到 Lie 群）。硬连会把 fiber-bundle 从 L10 抬到 L29，整条丛的链一起虚高。
- `def.smooth-manifold` 提到 `def.partial-derivative` —— $C^{\infty}$ 的定义在 `def.smooth-map` 那一层（真源），本节点只是括注「用偏导数检验」。已改为在 smooth-map 上补根边，避免把整个流形团从 L8 抬到 L16。
- `def.manifold-chart` 提到 `def.partial-derivative` —— 同上（同一个括注，真源在 `def.smooth-map`）。
- `def.exterior-derivative` 提到 `def.closed-form` —— 外微分的陈述只是**命名**「$mathrm{d}omega = 0$ 的叫闭形式」；本图闭形式的定义边已经指向流形版 `prop.exterior-derivative-manifold`，不指坐标模型版。
- `def.exterior-derivative` 提到 `def.exact-form` —— 同上（命名「恰当形式」）。
- `def.cauchy-null` 提到 `def.cauchy-sequence` —— **同名不同物**：这里是**有理**数列版的 Cauchy 列（构造 $mathbb{R}$ 用，$arepsilon$ 取有理数），那个节点是**实**数列版。
- `def.real` 提到 `def.cauchy-sequence` —— **同名不同物**：$mathbb{R}$ 的构造用的是有理 Cauchy 列，已有 `def.cauchy-null → def.real`。
- `prop.cg-kclosed-quotient` 提到 `def.quotient-vs` —— **同名不同物**：这里是拓扑的**商空间**（$k$-闭商），那个节点是向量空间的商 $V/U$。
- `def.separable-extension` 提到 `def.minimal-poly` —— **同名不同物**：可分扩张里的「极小多项式」是**代数元**的（`def.algebraic-element`，已连），不是**算子**的 `def.minimal-poly`（$\mu_{T}$）。
- `prop.tensor-functor-properties` 提到 `def.tensor-product-vs` —— **同名不同物**：本命题讲的是**模**的张量积（`def.tensor-module`，已连），不是向量空间的张量积。
- `ex.ab-of-categories` 提到 `def.lie-group` —— 例子行「Ab(Manifold) = 阿贝尔 Lie 群」是**列答案**，不是依赖。
- `def.injective-dimension` 提到 `def.projective-dimension` —— 陈述用的是平坦维数 fd（图里还没有 `def.flat-dimension`）；pd 只是对偶侧的类比，不是定义依赖 —— 陈述里提到 pd 的那句恰好是「不能写成 pd」的反例。

⚠️ **过期白名单 29 条**（对应的缺口已经不存在了：改了陈述或加了边）—— 该清：`def.invariant-polynomial>def.characteristic-class` · `thm.chern-weil>def.characteristic-class` · `def.bundle-section>def.vector-field` · `def.bundle-section>def.form-on-manifold` · `def.bundle-section>def.differential-form` · `def.connection-form>def.second-fundamental-form` · `def.connection-form>def.gauss-curvature` · `def.curvature-tensor>def.second-fundamental-form` · `prop.syzygy-stability>def.projective-dimension` · `prop.mobius-classification>def.geodesic` · `thm.darboux>def.riemannian-metric` · `def.bound>def.ordered-field` · `def.t35-space>def.regular-space` · `prop.spectral-sequence-page-picture>def.vector-field` · `prop.pullback-forms>def.vector-field` · `def.riemannian-metric>def.geodesic` · `prop.subobject-lattice>def.topos` · `prop.geodesic-existence>def.exponential-map` · `thm.symplectic-normal-form>def.inertia-index` · `prop.module-tensor-universal>def.tensor-product-vs` · `def.fiber-bundle>def.lie-group` · `def.exterior-derivative>def.closed-form` · `def.exterior-derivative>def.exact-form` · `def.real>def.cauchy-sequence` · `prop.cg-kclosed-quotient>def.quotient-vs` · `def.separable-extension>def.minimal-poly` · `prop.tensor-functor-properties>def.tensor-product-vs` · `ex.ab-of-categories>def.lie-group` · `def.injective-dimension>def.projective-dimension`

## 三、候选词表里从没被提到的（29 个）

换底公式 · 反正弦 · 反三角函数 · 三角剖分存在性 · zeta 函数 · ζ 函数 · 黎曼猜想 · 解析数论 · 狄利克雷级数 · 模形式 · 伽罗瓦群 · 正规扩张 · 尺规作图 · 可证明性 · 紧致性定理 · 命题逻辑 · 一阶逻辑的完备性 · 组合数学 · 偏微分方程 · 超积 · 咖啡杯 · 甜甜圈 · 负负得正 · 除以零 · 芝诺 · 费马大定理 · 哥德巴赫猜想 · 连续统假设 · 哥德尔不完备定理
