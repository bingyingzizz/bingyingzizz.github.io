# 约去指数与阶的最大公因数
`imp.order-of-power` · 推出 · strong 边 · 根 `../`

`prop.cyclic-model` 循环子群与元素的阶 + `thm.bezout` Bézout 恒等式 + `def.euler-phi` Euler 函数 → `prop.order-of-power` 幂的阶与循环群的生成元

记 $d=\gcd(n,k)$，写 $n=dn_0,\ k=dk_0$。由循环子群与元素的阶的关系，$(g^k)^m=e$ 当且仅当 $n\mid km$，即 $n_0\mid k_0m$。由于 $\gcd(n_0,k_0)=1$，由整数 Bézout 等式，取 $u,v$ 使 $un_0+vk_0=1$。乘以 $m$ 可知 $n_0\mid k_0m$ 蕴含 $n_0\mid m$，逆向显然。最小正指数就是 $n_0$。

子群 $\langle g^k\rangle$ 等于整个 $\langle g\rangle$ 恰好当两者同阶，即 $d=1$。指数取 $1,\ldots,n$ 恰好遍历每个元素一次，按欧拉函数的定义，其中与 $n$ 互素的指数共有 $\varphi(n)$ 个。

> 若 $g$ 的阶为 $n<\infty$，则对每个整数 $k$，
$$\operatorname{ord}(g^k)=\frac n{\gcd(n,k)}.$$
所以 $g^k$ 生成 $\langle g\rangle$ 当且仅当 $\gcd(n,k)=1$。这样的生成元恰有 $\varphi(n)$ 个。
