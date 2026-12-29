# 按阶计数并比较 Euler 函数的因数和
`imp.cyclic-by-power-count` · 推出 · strong 边 · 根 `../`

`thm.lagrange` Lagrange 定理 + `prop.cyclic-model` 循环子群与元素的阶 + `prop.order-of-power` 幂的阶与循环群的生成元 + `prop.euler-phi-divisor-sum` Euler 函数的因数和 → `prop.cyclic-by-power-count` 用幂方程的解数判别循环群

记 $\psi(d)$ 为阶为 $d$ 的元素个数。由 Lagrange 定理，每个元素的阶整除 $n$，故 $\sum_{d\mid n}\psi(d)=n$。

若存在阶为 $d$ 的元素 $x$，由 `prop.cyclic-model`，子群 $\langle x\rangle$ 已给出 $x^0,\ldots,x^{d-1}$ 共 $d$ 个不同的解。依假设这就是全部解，故所有阶为 $d$ 的元素都在这个循环子群中。由 `prop.order-of-power`，它们恰为 $\gcd(k,d)=1$ 的 $x^k$，其中 $1\le k\le d$。因此 $\psi(d)$ 只能等于 $0$ 或 $\varphi(d)$。

由 `prop.euler-phi-divisor-sum`，$\sum_{d\mid n}\varphi(d)=n$。各项满足 $\psi(d)\le\varphi(d)$ 且总和相等，故 $\psi(n)=\varphi(n)\ge1$。取一个阶为 $n$ 的元素，它生成整个群。
