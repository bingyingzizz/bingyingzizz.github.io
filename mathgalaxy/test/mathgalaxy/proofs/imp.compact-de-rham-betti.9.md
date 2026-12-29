# 嵌套开集的限制映射与实值上链配对
`imp.compact-de-rham-betti` · 推出 · strong 边 · 根 `../`

`def.compact` 紧 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `prop.hausdorff-compact-closed` Hausdorff 空间的紧子集闭 + `prop.de-rham-pullback` de Rham 上同调的拉回 + `lem.poincare-lemma` Poincaré 引理 + `thm.de-rham-h0` 零次上同调 + `thm.mayer-vietoris` Mayer–Vietoris 正合列（de Rham） + `thm.de-rham` de Rham 定理 + `def.singular-cohomology` 奇异上同调 + `def.abelian-group-rank` 阿贝尔群的秩 + `def.module-localization` 模的局部化 + `thm.vsbasis` 基扩充定理 + `thm.cw-euler-characteristic` 胞腔 Euler 公式 + `thm.euler-characteristic` Euler 示性数 → `thm.compact-de-rham-betti` 紧光滑流形的 Betti 数

且前者是紧集的闭子集，次数归纳说明核限制后的像有限维。再加上前述有限维像的一组基的提升在 $A\cup B$ 上的限制，就张成 $W$ 限制后的像。两重归纳完成。取 $U=V=M$，紧致性使恒等映射也满足上述结论。

> 续见 proofs/imp.compact-de-rham-betti.10.md
