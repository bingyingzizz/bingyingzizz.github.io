# 在紧立方体上检测有限性，再对偶自由群之间的映射
`imp.solid-matrix-kernel` · 推出 · strong 边 · 根 `../`

`lem.solid-ext-filtered` 凝聚态 Ext 与滤过余极限 + `thm.pid-free-submodule` 主理想整环上自由模的子模自由 + `thm.pid-injective-divisible` 内射等价于可除 + `prop.exact-sequence-topo-ab` 紧提升条件与凝聚态正合性 → `lem.solid-matrix-kernel` 整数矩阵的系数延拓

**核的结构。** 合并有限个目标直和项，写作 $\mathbb Z^J$。行有限性表示矩阵在系数 $D=\mathbb R,T$ 上给出由 $f:\mathbb Z^{(J)}\to\mathbb Z^{(K)}$ 对偶得到的映射 $D^K\to D^J$。实系数时其核为 $\operatorname{coker}(f\otimes\mathbb R)$ 的线性对偶，取基后即一族 $\mathbb R$ 的乘积（换基及其逆均逐坐标为有限和）。圆群情形令 $N=\operatorname{im} f$，它是自由阿贝尔群 $\mathbb Z^{(K)}$ 的子群，由 `thm.pid-free-submodule` 仍为自由阿贝尔群。限制映射 $T^K\to\operatorname{Hom}(N,T)$ 满射，因为 $T$ 可除，由 `thm.pid-injective-divisible` 知它内

> 续见 proofs/imp.solid-matrix-kernel.4.md
