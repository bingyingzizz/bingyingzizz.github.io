# 秩-零化度 $\implies$ 线性方程组的解结构
`imp.linear-system-solutions` · 推出 · strong 边 · 根 `../`

`thm.rank-nullity` 秩-零化度定理 + `def.column-space` 列空间 + `def.kernel-image-vs` 线性映射的核 + `def.image-vs` 线性映射的像 → `thm.linear-system-solutions` 线性方程组的解结构

记 $T:K^n\to K^m$，$T(x)=Ax$。

**有解判据。** $Ax=b$ 有解当且仅当 $b$ 在 $T$ 的像中。因为 $Ax$ 是以 $x$ 的各分量为系数的列向量线性组合，$\operatorname{im}T$ 恰为 $A$ 的列空间，其维数是列秩。

若 $b$ 已在列空间内，添加这一列不改变列空间。否则把 $b$ 添到原列空间的一组基后得到新列空间的一组基，维数增加一。因此有解当且仅当 $\operatorname{rank} A = \operatorname{rank}(A \mid b)$。

**解的结构**：若 $x_0$ 是一个解，则对任意 $u \in \ker T$，$A(x_0 + u) = b$，所以 $x_0 + \ker T \subseteq$ 解集。

> 续见 proofs/imp.linear-system-solutions.2.md
