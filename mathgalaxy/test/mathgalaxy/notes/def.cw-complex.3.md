# CW 复形　`def.cw-complex`　·　说明
根 `../`

**Euler 示性数。** 对有限 CW 复形，记 $c_n$ 为 $n$-胞腔个数，胞腔计数 $\sum_n(-1)^nc_n$ 按给定胞腔结构计算，此时尚不预设与选择无关。另一方面，若各整同调秩 $\operatorname{rank}H_p(X;\mathbb Z)$ 有限且只有有限多个非零，交错和 $\sum_p(-1)^p\operatorname{rank}H_p(X;\mathbb Z)$ 只依赖于 $X$ 的同伦型。`thm.cw-euler-characteristic` 证明有限 CW 复形满足这两个有限性条件且两数相等，因此胞腔计数与胞腔分解无关，记作 $\chi(X)=\sum_{n}(-1)^{n}c_{n}$。数单形的情形见 `thm.euler-characteristic`。

**例子**：$S^{n}$（$n\ge1$）是一个 $0$-胞腔加一个 $n$-胞腔；$\mathbb{R}P^{n}$ 在 $0,1,\ldots,n$ 每一维各有一个胞腔；环面是 $1$ 个 $0$-胞腔、$2$ 个 $1$-胞腔、$1$ 个 $2$-胞腔。

闭包有限约束的是单个胞腔的闭包与多少胞腔相交，并不要求一个点的某个邻域只与有限多个胞腔相交。例如无穷多个圆的楔和带有自然的 CW 结构，楔点的每个邻域都遇到所有圆。
