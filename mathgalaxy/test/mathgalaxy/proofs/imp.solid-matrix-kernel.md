# 在紧立方体上检测有限性，再对偶自由群之间的映射
`imp.solid-matrix-kernel` · 推出 · strong 边 · 根 `../`

`lem.solid-ext-filtered` 凝聚态 Ext 与滤过余极限 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 → `lem.solid-matrix-kernel` 整数矩阵的系数延拓

**延拓微分。** 任意同态 $\mathbb Z^K\to\bigoplus_j\mathbb Z^{K_j}$ 都经过有限个目标直和项，且每个输出坐标只用有限个输入坐标。事实上，限制到紧立方体 $\{0,1\}^K$ 后，取值落在有限子和中（以此立方体为 $U$，用 `lem.solid-ext-filtered` 对有限子和所成滤过图的零次结论），每个整数坐标连续，因而只依赖有限个变量。这确定了各单位向量的像，故确定了有限支撑向量的像。对任意 $x\in\mathbb Z^K$，再限制到 $t\mapsto(t_kx_k)_k$ 所给的立方体，利用有限支撑点稠密便得同一矩阵公式。逐点核对足够，因为直

> 续见 proofs/imp.solid-matrix-kernel.2.md
