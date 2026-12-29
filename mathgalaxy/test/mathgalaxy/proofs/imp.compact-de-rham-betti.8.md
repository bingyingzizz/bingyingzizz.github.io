# 嵌套开集的限制映射与实值上链配对
`imp.compact-de-rham-betti` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.de-rham-pullback` de Rham 上同调的拉回 + `lem.poincare-lemma` Poincaré 引理 + `thm.de-rham-h0` 零次上同调 + `thm.mayer-vietoris` Mayer–Vietoris 正合列（de Rham） + `thm.de-rham` de Rham 定理 + `def.singular-cohomology` 奇异上同调 + `def.abelian-group-rank` 阿贝尔群的秩 + `def.module-localization` 模的局部化 + `thm.vsbasis` 基扩充定理 + `thm.cw-euler-characteristic` 胞腔 Euler 公式 + `thm.euler-characteristic` Euler 示性数 → `thm.compact-de-rham-betti` 紧光滑流形的 Betti 数

把 $\delta'$ 的值限制到 $A\cup B$，等于先限制到 $A\cap B$ 再取连接同态。事实上，把交上的闭形式提升为两块上的一对形式，再取外微分并拼合，逐步限制仍是同一构造。因 $\overline{A\cap B}\subseteq\overline A\cap\overline B\subseteq A'\cap B'$ 

> 续见 proofs/imp.compact-de-rham-betti.9.md
