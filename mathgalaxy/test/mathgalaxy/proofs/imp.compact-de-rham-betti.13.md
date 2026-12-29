# 嵌套开集的限制映射与实值上链配对
`imp.compact-de-rham-betti` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.de-rham-pullback` de Rham 上同调的拉回 + `lem.poincare-lemma` Poincaré 引理 + `thm.de-rham-h0` 零次上同调 + `thm.mayer-vietoris` Mayer–Vietoris 正合列（de Rham） + `thm.de-rham` de Rham 定理 + `def.singular-cohomology` 奇异上同调 + `def.abelian-group-rank` 阿贝尔群的秩 + `def.module-localization` 模的局部化 + `thm.vsbasis` 基扩充定理 + `thm.cw-euler-characteristic` 胞腔 Euler 公式 + `thm.euler-characteristic` Euler 示性数 → `thm.compact-de-rham-betti` 紧光滑流形的 Betti 数

按奇异上同调的定义，闭上链在 $B_k$ 上为零，余边界在 $Z_k$ 上为零。故限制给出实线性映射
$$H^k_{\mathrm{sing}}(M;\mathbb R)\longrightarrow\operatorname{Hom}_{\mathbb Z}(Z_k/B_k,\mathbb R).$$
给定右端的同态，先拉回到 $Z_k$ 再延拓到 $C_k$，所得上链

> 续见 proofs/imp.compact-de-rham-betti.14.md
