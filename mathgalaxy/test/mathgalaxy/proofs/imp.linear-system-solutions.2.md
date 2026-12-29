# 秩-零化度 $\implies$ 线性方程组的解结构
`imp.linear-system-solutions` · 推出 · strong 边 · 根 `../`

`thm.rank-nullity` 秩-零化度定理 + `def.column-space` 列空间 + `def.kernel-image-vs` 线性映射的核 + `def.image-vs` 线性映射的像 → `thm.linear-system-solutions` 线性方程组的解结构

反之若 $x$ 也是解，则 $A(x - x_0) = 0$，即 $x - x_0 \in \ker T$，故 $x \in x_0 + \ker T$。

两边相等。

**维数**：由秩与零化度公式，$\dim \ker T = n - \operatorname{rank} A$；仿射维数是解集的方向空间的维数。两个解之差都在核里，且每个核中的向量 $u$ 都是解 $x_0+u$ 与 $x_0$ 的差，所以方向空间恰为 $\ker T$。

> 一个非空纤维是核的平移，这一步只用到了加法群同态的性质。
