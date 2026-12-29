# 投射对象沿自由满射有截面；自由对象的收缩核仍投射
`def-dep.gleason-retract` · 推出 · strong 边 · 根 `../`

`thm.gleason` Gleason 定理 + `prop.free-projective` 自由紧 Hausdorff 空间的投射性 + `prop.chaus-quotient-of-free` 自由紧 Hausdorff 空间的商 + `def.projective-object` 投射 / 内射对象 + `prop.homeomorphism-criteria` 连续双射的同胚判据 → `cor.stonean-retract` Stonean 是收缩核

**($\implies$)** 设 $A$ 是 Stonean 空间。由 `thm.gleason`，$A$ 投射。取自由紧 Hausdorff 空间 $F=\beta A^{\mathrm{disc}}$ 与满射 $p:F\twoheadrightarrow A$（`prop.chaus-quotient-of-free`）。把 $1_A$ 沿 $p$ 提升得连续映射 $s:A\to F$，$ps=1_A$。$s$ 是从紧空间到 Hausdorff 空间的连续单射，由 `prop.homeomorphism-criteria`，它是到 $s(A)$ 的同胚。映射 $sp:F\to s(A)$ 连续，又由 $sps=s$，它在 $s(A)$ 上是恒等映射。所以 $s(A)$ 是自由紧 Hausdorff 空间 $F$ 的

> 续见 proofs/def-dep.gleason-retract.2.md
