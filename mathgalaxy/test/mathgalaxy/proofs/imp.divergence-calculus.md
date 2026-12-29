# Cartan 公式与坐标乘积展开
`imp.divergence-calculus` · 推出 · strong 边 · 根 `../`

`def.divergence` 散度 + `thm.cartan-formula` Cartan 公式 + `def.interior-product` 内乘 + `prop.riemannian-volume-form` 黎曼体积形式存在唯一性 + `prop.exterior-derivative-manifold` 外微分的良定性与运算律 + `prop.levi-civita-connection` Levi-Civita 联络存在唯一性 + `prop.levi-civita-christoffel-formula` Levi-Civita 联络的 Christoffel 公式 + `def.determinant` 行列式 + `prop.adjugate-identity` 古典伴随矩阵恒等式 → `prop.divergence-calculus` 散度的坐标式与乘积律

零维向量场为零。正维时，$\mathrm dV_g$ 为顶次形式，故 $\mathrm d(\mathrm dV_g)=0$。由 Cartan 公式，$\mathcal L_X\mathrm dV_g=\mathrm d(\iota_X\mathrm dV_g)$，得第一式。在定向符号为 $\varepsilon$ 的坐标片中，
$\iota_X\mathrm dV_g=\varepsilon\sum_i(-1)^{i-1}wX^i\,\mathrm dx^1\wedge\cdots\widehat{\mathrm dx^i}\cdots\wedge\mathrm dx^n.$
取外微分仅第 $i$ 个坐标的偏导不因重复因子消失。移动

> 续见 proofs/imp.divergence-calculus.2.md
