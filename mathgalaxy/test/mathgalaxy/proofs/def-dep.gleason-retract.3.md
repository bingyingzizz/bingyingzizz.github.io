# 投射对象沿自由满射有截面；自由对象的收缩核仍投射
`def-dep.gleason-retract` · 推出 · strong 边 · 根 `../`

`thm.gleason` Gleason 定理 + `prop.free-projective` 自由紧 Hausdorff 空间的投射性 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `def.projective-object` 投射 / 内射对象 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `cor.stonean-retract` Stonean 是收缩核

**($\Leftarrow$)** 设 $A$ 同胚于某个自由紧 Hausdorff 空间 $F$ 的收缩核。把同胚分别与包含映射、收缩映射复合，得到连续映射 $i:A\to F$ 与 $r:F\to A$，$ri=1_A$。由 `prop.free-projective`，$F$ 投射。给定 $\mathbf{CHaus}$ 中的满态射 $e:E\twoheadrightarrow B$ 与 $g:A\to B$，对 $gr:F\to B$ 提升得 $h:F\to E$，$eh=gr$。于是 $hi:A\to E$ 满足 $ehi=gri=g$。所以 $A$ 投射，由 `thm.gleason` 它是 Stonean 空间。$\blacksquare$

> 由 Gleason 定理，Stonean 空间恰好是自由紧 Hausdorff 空间的**收缩核**（在同胚意义下）。
