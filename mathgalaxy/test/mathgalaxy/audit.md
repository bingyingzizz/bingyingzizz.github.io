# 数学星图 · 内容体检（警告级）

由 `tools/build.mjs` 生成。**不是硬门**：这三类都会误报，先看，别急着改数据。

## 一、正文引用了不存在的 id（0 个）

（没有）

## 二、近同名却没有任何边（69 对）

判据：label 去掉括注/空格后相同或前缀相近（与 `_tools/_nov15.mjs` 同口径），且两颗星之间一条边都没有。

- Jordan 块（`def.jordan-block` L10）⇸ Jordan 引理（`lem.jordan` L37）
- 开映射定理（`thm.open-mapping` L47）⇸ 开映射定理（Banach 版）（`thm.open-mapping-banach` L25）
- 足够多内射对象（`def.enough-injectives` L10）⇸ 足够多内射层（`thm.pushforward-enough-injectives` L30）
- Poisson 核（`def.poisson-kernel` L20）⇸ Poisson 括号（`def.poisson-bracket` L35）
- 笛卡尔积（`def.cartesian-product` L1）⇸ 笛卡尔闭范畴（`def.cartesian-closed-category` L15）
- 拓扑向量丛（`def.topological-vector-bundle` L23）⇸ 拓扑向量空间（`def.topological-vector-space` L9）
- Riesz 表示定理（Lᵖ 空间）（`thm.riesz-representation-lp` L40）⇸ Riesz 表示定理（Hilbert 空间）（`thm.riesz-hilbert` L27）
- 阿贝尔群的 Ext（`prop.ext-abelian-groups` L30）⇸ 阿贝尔群的秩（`def.abelian-group-rank` L17）
- 自由阿贝尔层平坦（`prop.free-abelian-sheaf-flat` L28）⇸ 自由阿贝尔群（`def.free-abelian-group` L16）
- Euler 函数（`def.euler-phi` L18）⇸ Euler 类（`def.euler-class` L30）
- 阿贝尔范畴（`def.abelian-category` L17）⇸ 阿贝尔群（`def.abelian-group` L6）
- Riesz 表示定理（Lᵖ 空间）（`thm.riesz-representation-lp` L40）⇸ Riesz 表示定理（完美配对）（`thm.riesz-perfect-pairing` L30）
- Jordan 曲线（`def.jordan-curve` L20）⇸ Jordan 块（`def.jordan-block` L10）
- 阿贝尔层（`def.abelian-sheaf` L16）⇸ 阿贝尔群（`def.abelian-group` L6）
- Pontryagin 对偶（`def.pontryagin-dual` L21）⇸ Pontryagin 类（`def.pontryagin-class` L31）
- 阿贝尔群对象（`def.abelian-group-object` L16）⇸ 阿贝尔群（`def.abelian-group` L6）
- Euler 公式（`thm.euler-formula-surface` L40）⇸ Euler 类（`def.euler-class` L30）
- Euler 定理（`thm.euler-theorem` L20）⇸ Euler 类（`def.euler-class` L30）
- 特征标的运算（`prop.character-operations` L25）⇸ 特征标表（`def.character-table` L15）
- Lebesgue 集（`def.lebesgue-set` L29）⇸ Lebesgue 数（`def.lebesgue-number` L20）
- 切片范畴（`def.slice-category` L15）⇸ 切片范畴（`def.object-slice-category` L6）
- 阿贝尔群预层（`def.abelian-presheaf` L15）⇸ 阿贝尔群（`def.abelian-group` L6）
- Lebesgue 外测度（`def.lebesgue-outer-measure` L21）⇸ Lebesgue 集（`def.lebesgue-set` L29）
- Lebesgue 集（`def.lebesgue-set` L29）⇸ Lebesgue 数引理（`lem.lebesgue-number` L21）
- Euler 判别法（`thm.euler-criterion` L22）⇸ Euler 类（`def.euler-class` L30）
- Lebesgue 分解（`def.lebesgue-decomposition` L27）⇸ Lebesgue 数（`def.lebesgue-number` L20）
- 阿贝尔群的有理化（`prop.abelian-rationalization` L24）⇸ 阿贝尔群的秩（`def.abelian-group-rank` L17）
- 对称群的阶（`prop.symmetric-group-order` L18）⇸ 对称群的可解性（`prop.sn-solvable` L24）
- 张量积（向量空间）（`def.tensor-product-vs` L11）⇸ 张量积（`def.tensor-module` L16）
- Lebesgue 可测（`def.lebesgue-measurable` L24）⇸ Lebesgue 数（`def.lebesgue-number` L20）
- 阿贝尔层（`def.abelian-sheaf` L16）⇸ 阿贝尔扩张（`def.abelian-extension` L20）
- 特征标分离点（`prop.character-cogenerator` L19）⇸ 特征标表（`def.character-table` L15）
- 不可约元（`def.irreducible-element` L9）⇸ 不可约表示（`def.irreducible-representation` L13）
- Galois 群（`def.galois-group` L15）⇸ Galois 扩张（`def.galois-extension` L19）
- 标准单纯集（`def.standard-simplicial-set` L17）⇸ 标准单纯形（`def.standard-simplex` L20）
- 有限可表示对象（`def.finitely-presented` L16）⇸ 有限可表示模（`def.finitely-presented-module` L13）
- 自由阿贝尔群层（`def.free-abelian-sheaf` L19）⇸ 自由阿贝尔群（`def.free-abelian-group` L16）
- Taylor 公式（`thm.taylor` L30）⇸ Taylor 公式（积分余项）（`thm.taylor-integral-remainder` L33）
- Riemann 和（`def.riemann-sum` L21）⇸ Riemann ζ 函数（`def.riemann-zeta` L24）
- Riesz 表示定理（Hilbert 空间）（`thm.riesz-hilbert` L27）⇸ Riesz 表示定理（完美配对）（`thm.riesz-perfect-pairing` L30）
- Lebesgue 分解（`def.lebesgue-decomposition` L27）⇸ Lebesgue 集（`def.lebesgue-set` L29）
- 比值判别法（d'Alembert）（`thm.ratio-test` L29）⇸ 比值判别法（最终控制与上下极限形式）（`prop.ratio-test-eventual` L27）
- 切空间（`def.tangent-space-manifold` L25）⇸ 切空间（含边界点）（`def.tangent-space-with-boundary` L27）
- 全纯函数（`def.holomorphic` L24）⇸ 全纯函数芽（`def.holomorphic-germ` L26）
- 中国剩余定理（整数）（`thm.crt` L19）⇸ 中国剩余定理（环论形式）（`thm.crt-rings` L21）
- Euler 乘积（`thm.euler-product` L32）⇸ Euler 类（`def.euler-class` L30）
- Lebesgue 外测度（`def.lebesgue-outer-measure` L21）⇸ Lebesgue 数（`def.lebesgue-number` L20）
- 阿贝尔范畴（`def.abelian-category` L17）⇸ 阿贝尔层（`def.abelian-sheaf` L16）
- 阿贝尔层（`def.abelian-sheaf` L16）⇸ 阿贝尔群的秩（`def.abelian-group-rank` L17）
- Taylor 公式（Peano 余项）（`prop.taylor-peano` L32）⇸ Taylor 公式（积分余项）（`thm.taylor-integral-remainder` L33）
- Euler 公式（`thm.euler-formula` L31）⇸ Euler 类（`def.euler-class` L30）
- 线性映射的运算（`prop.linear-hom-operations` L11）⇸ 线性映射的核（`def.kernel-image-vs` L10）
- 线性映射的运算（`prop.linear-hom-operations` L11）⇸ 线性映射的像（`def.image-vs` L10）
- 不可约多项式（`def.irreducible-poly` L10）⇸ 不可约元（`def.irreducible-element` L9）
- Euler 示性数（`thm.euler-characteristic` L31）⇸ Euler 类（`def.euler-class` L30）
- 子对象的交（`def.intersection-subobject` L15）⇸ 子对象的原像（`def.preimage-subobject` L15）
- 自由紧 Hausdorff 空间的商（`prop.chaus-quotient-of-free` L31）⇸ 自由紧 Hausdorff 空间的投射性（`prop.free-projective` L31）
- 阿贝尔层（`def.abelian-sheaf` L16）⇸ 阿贝尔群对象（`def.abelian-group-object` L16）
- 群同态的核（`def.group-kernel` L7）⇸ 群同态的像（`def.group-image` L7）
- 模同态的核（`def.module-kernel` L10）⇸ 模同态的像（`def.module-image` L10）
- 线性映射的核（`def.kernel-image-vs` L10）⇸ 线性映射的像（`def.image-vs` L10）
- 交换环上模的对称幂（`def.symmetric-power-module` L18）⇸ 交换环上模的对称代数（`def.symmetric-algebra-module` L18）
- 双线性型（`def.bilinear-form` L10）⇸ 双线性映射（`def.bilinear-map` L10）
- 逆映射定理（`thm.inverse-function` L32）⇸ 逆映射定理（Banach 版）（`thm.inverse-function-banach` L32）
- 隐函数定理（`thm.implicit-function` L33）⇸ 隐函数定理（Banach 版）（`thm.implicit-function-banach` L33）
- 交换环上模的外代数（`def.exterior-algebra-module` L18）⇸ 交换环上模的外幂（`def.exterior-power-module` L18）
- 特征标配对（`def.character-inner-product` L15）⇸ 特征标表（`def.character-table` L15）
- Noether 环（`def.noetherian-ring` L10）⇸ Noether 模（`def.noetherian-module` L10）
- 有限生成模（`def.finitely-generated-module` L9）⇸ 有限生成理想（`def.finitely-generated-ideal` L9）

## 三、黑边子图上的环（0 个）

判据见审计 §9-H2：**环里有 equivalence 边 = 合法**（等价类本来就会缩成一个 SCC）；**白名单 = 多前提假环**（`src/data/gaps.js` 的 `cycleOk`，每条都写了理由）；**其余 = 可疑**（要么改 `equivalence`，要么标 `layer:false`，要么这条边就是错的）。

（没有）

## 四、证明完成度标注（status）

值只许 `complete`（缺省）/ `skeleton` / `external-input`。正文自己说「骨架 / 未展开 / 外部输入」却没标注的，列在下面。

- 该标未标：`def.condensed-set`
- 该标未标：`prop.cond-projectives`
- 该标未标：`prop.condab-generated`
- 该标未标：`prop.cond-epi-regular`
- 该标未标：`prop.cond-equivalence-effective`
- 该标未标：`def.discrete-huber-pair`
- 该标未标：`def.cw-complex`


## 五、假设标注（hypotheses）

值必须来自 `src/data/hypotheses.js` 的受控词表。第二条**只是提醒**：陈述里命中「假设关键词」却没标注 —— ⛔ 不自动打标（「注里提到」不等于「陈述里的假设」）。

- ⚠️ 不在词表里：thm.metric-compact-equiv → 距离空间
- ⚠️ 不在词表里：thm.urysohn-metrization → 正则（含 T₁）
- ⚠️ 不在词表里：thm.complemented-subspace-criterion → 仅第一条比较闭性时要求环境空间完备
- 陈述里出现假设关键词、但没标注：**552** 处

  - prop.no-descent-foundation  ‹依赖选择›
  - def.dependent-choice  ‹依赖选择›
  - prop.choice-implies-dc  ‹选择公理›
  - def.countable-choice  ‹选择公理›
  - prop.choice-implies-countable-choice  ‹选择公理›
  - prop.dependent-choice-implies-countable-choice  ‹选择公理›
  - prop.choice-forms  ‹选择公理›
  - def.complete  ‹完备›
  - def.metric-completion  ‹完备›
  - thm.metric-completion  ‹完备›
  - def.compact  ‹紧›
  - prop.subset-compact-equiv  ‹完备›
  - prop.metric-ball-basis  ‹Hausdorff›
  - prop.complete-subspace  ‹完备›
  - cor.borel-product  ‹可分›
  - def.radon-measure  ‹Hausdorff›
  - prop.borel-local-finite  ‹Hausdorff›
  - def.complete-measure  ‹完备›
  - thm.completion  ‹完备›
  - prop.lebesgue-outer-measure  ‹完备›
  - thm.caratheodory  ‹完备›
  - prop.caratheodory-extension  ‹完备›
  - prop.complete-measurable  ‹完备›
  - prop.completion-measurable-function  ‹完备›
  - prop.finite-integral-consequences  ‹σ-有限›
  - prop.L1-support-sigma-finite  ‹σ-有限›
  - thm.approximation-L1  ‹完备›
  - thm.fubini-complete  ‹完备›
  - prop.product-incomplete  ‹完备›
  - def.lebesgue-measure-euclidean  ‹完备›
  - prop.lebesgue-euclidean-boxes  ‹完备›
  - cor.integral-is-ac-nbv  ‹选择公理›
  - lem.ac-subset-bv  ‹选择公理›
  - def.quasi-norm  ‹完备›
  - ex.l1-dual-semifinite  ‹σ-有限›
  - thm.lp-banach  ‹完备›
  - prop.bounded-functional-gives-lq  ‹σ-有限›
  - prop.countable-union  ‹选择公理›
  - prop.infinite-countable-subset  ‹选择公理›
  - prop.compact-hausdorff-closed-map  ‹Hausdorff›
  - …还有 512 处

