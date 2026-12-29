# 每次只有一个奇异单形，边界交替为零与恒等
`imp.point-homology` · 推出 · strong 边 · 根 `../`

`def.singular-homology` 奇异同调群 + `def.reduced-homology` 约化同调 → `prop.point-homology` 一点的奇异同调

按 `def.singular-homology`，每个 $p\ge0$ 恰有一个奇异单形 $\sigma_p:\Delta^p\to P$，故 $S_p(P)=\mathbb Z\sigma_p$。当 $p\ge1$ 时，$\sigma_p$ 的各个面都是 $\sigma_{p-1}$，所以
$$\partial_p\sigma_p=\Bigl(\sum_{i=0}^p(-1)^i\Bigr)\sigma_{p-1}.$$
$p$ 为正偶数时系数为 $1$，$p$ 为奇数时系数为 $0$。

若 $p$ 是正偶数，则 $\partial_p$ 单，没有非零闭链。若 $p$ 是奇数，则 $\partial_{p+1}$ 满，每条 $p$-链都是边界。两种情形都有 $H_p(P)=0$。又 $\partial_1=0$，故 $H_0(P)=\mathbb Z\sigma_0$。按 `def.reduced-homology`，增广把 $\sigma_0$ 送到 $1$，因而是同构，其核 $\widetilde H_0(P)$ 为零。
