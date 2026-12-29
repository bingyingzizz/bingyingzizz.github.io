# 沿领口加厚后计算交错秩
`imp.eulerchar-connected-sum` · 推出 · strong 边 · 根 `../`

`prop.abelian-group-rank-sum` 直和与挠群的秩 + `prop.connected-sum-seam` 连通和的接缝邻域 + `thm.rado` Radó 定理 + `thm.euler-characteristic` Euler 示性数 + `thm.homotopy-invariance` 同伦不变性 + `thm.sphere-homology` 球面的同调 + `prop.mv-euler-additivity` 开覆盖下的 Euler 示性数 → `prop.eulerchar-connected-sum` 连通和的 Euler 示性数

**切去圆盘。** 由`thm.rado`，上述曲面及带边界的去盘部分都有有限剖分。由`thm.euler-characteristic`的交错和公式，可用整奇异同调的自由秩计算示性数。把 $M^\circ$ 和闭盘各自沿领口加厚成开覆盖，两块分别形变收缩到原来的部分，交收缩到圆。由`thm.homotopy-invariance`和`thm.sphere-homology`，盘只有零次同调为 $\mathbb Z$，圆的零次和一次同调都是 $\mathbb Z$，其余均为零。每个无限循环群贡献秩一，故盘与圆的示性数分别为一和零。由 `prop.mv-euler-additivity` 得


> 续见 proofs/imp.eulerchar-connected-sum.3.md
