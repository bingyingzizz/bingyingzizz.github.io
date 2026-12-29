# 沿领口加厚后计算交错秩
`imp.eulerchar-connected-sum` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.connected-sum-seam` 连通和的接缝邻域 + `thm.rado` Radó 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.mv-euler-additivity` 开覆盖下的 Euler 示性数 → `prop.eulerchar-connected-sum` 连通和的 Euler 示性数

**领口与连通性。** 从 $M$ 挖去开坐标盘得到 $M^\circ$。边界圆连通，若剩下的空间有分离，补回闭盘到含边界圆的一侧就会给出 $M$ 的分离。对 $N$ 同理。沿边界圆粘合后，商空间紧且连通。由 `prop.connected-sum-seam`，以给定同胚对齐两侧领口，接缝便有开环带邻域。接缝上两点可在环带内分离，内部点可用内部开集与较窄领口同接缝分离，两内部点则在相应内部区分。因此商是无边界 Hausdorff 曲面，有限图卡覆盖保证第二可数性。

> 续见 proofs/imp.eulerchar-connected-sum.2.md
