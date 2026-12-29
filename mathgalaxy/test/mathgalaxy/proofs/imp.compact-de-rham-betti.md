# 嵌套开集的限制映射与实值上链配对
`imp.compact-de-rham-betti` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.de-rham-pullback` de Rham 上同调的拉回 + `lem.poincare-lemma` Poincaré 引理 + `thm.de-rham-h0` 零次上同调 + `thm.mayer-vietoris` Mayer–Vietoris 正合列（de Rham） + `thm.de-rham` de Rham 定理 + `def.singular-cohomology` 奇异上同调 + `def.abelian-group-rank` 阿贝尔群的秩 + `def.module-localization` 模的局部化 + `thm.vsbasis` 基扩充定理 + `thm.cw-euler-characteristic` 胞腔 Euler 公式 + `thm.euler-characteristic` Euler 示性数 → `thm.compact-de-rham-betti` 紧光滑流形的 Betti 数

**限制映射的像。** 先不要求流形紧，简记 $H^k=H^k_{\mathrm{dR}}$。对开集 $U,V$，写 $U\Subset V$ 表示 $\overline U$ 紧且为 $V$ 的子集（允许相等）。证明此时 $H^k(V)\to H^k(U)$ 的像有限维。由拉回的复合律，沿嵌套开集逐次限制就是直接限制

> 续见 proofs/imp.compact-de-rham-betti.2.md
