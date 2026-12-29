# 扩张的最大性与 σ-有限唯一性
`imp.carath-unique` · 推出 · strong 边 · 根 `../`

`prop.caratheodory-extension` Carathéodory 扩张定理 + `prop.measure-basic` 测度的基本性质 + `def.sigma-finite-measure` σ-有限测度 → `thm.caratheodory-uniqueness` Carathéodory 扩张的唯一性

由预测度扩张定理，$\mu$ 在环上等于 $\mu_0$。任一扩张 $\nu$ 满足 $\nu(E)\le\sum_j\mu_0(A_j)$，其中 $(A_j)$ 是环中任一覆盖。取下确界得 $\nu(E)\le\mu(E)$；无覆盖时亦然。

若 $\mu(E)<\infty$，取总代价有限的环中覆盖，记其并为 $B$。将覆盖依次减去前面各项的并，所得不交块仍在环内。两测度在各块上一致，故 $\mu(B)=\nu(B)<\infty$。又 $\nu(B\setminus E)\le\mu(B\setminus E)$，从相等的有限值中相减得到 $\nu(E)\ge\mu(E)$。

若 $\mu$ 为 $\sigma$ 有限测度，取 $\mu$ 的有限测度集 $X_n\in\sigma(\mathfrak A)$ 递增穷尽全集。由上一步，$\nu(E\cap X_n)=\mu(E\cap X_n)$，再用两测度的下连续性即得 $\nu(E)=\mu(E)$。
