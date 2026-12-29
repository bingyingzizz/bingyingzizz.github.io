# 嵌套开集的限制映射与实值上链配对
`imp.compact-de-rham-betti` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.de-rham-pullback` de Rham 上同调的拉回 + `lem.poincare-lemma` Poincaré 引理 + `thm.de-rham-h0` 零次上同调 + `thm.mayer-vietoris` Mayer–Vietoris 正合列（de Rham） + `thm.de-rham` de Rham 定理 + `def.singular-cohomology` 奇异上同调 + `def.abelian-group-rank` 阿贝尔群的秩 + `def.module-localization` 模的局部化 + `thm.vsbasis` 基扩充定理 + `thm.cw-euler-characteristic` 胞腔 Euler 公式 + `thm.euler-characteristic` Euler 示性数 → `thm.compact-de-rham-betti` 紧光滑流形的 Betti 数

外球相应记作 $A',B'$ 和 $A'',B''$。设
$$W=\operatorname{im}\big(H^k(A''\cup B'')\to H^k(A'\cup B')\big).$$
将 $W$ 限制到 $H^k(A')\oplus H^k(B')$，其像由球数归纳有限维。此处可在中球和外球之间再插一层同心球。由 Mayer–Vietoris 正合列，限制在 $W$ 上

> 续见 proofs/imp.compact-de-rham-betti.7.md
