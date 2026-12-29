# 有限单位群的循环子群与 Lagrange 定理
`imp.nt-order-phi` · 推出 · strong 边 · 根 `../`

`thm.lagrange` Lagrange 定理 + `prop.zmodn-units` 剩余类环的单位群 + `prop.cyclic-model` 循环子群与元素的阶 → `thm.order-divides-phi` 阶整除 Euler 函数

由 `prop.zmodn-units`，$G=(\mathbb Z/n\mathbb Z)^\times$ 是含 $\varphi(n)$ 个元素的有限群，且 $\gcd(a,n)=1$ 保证 $[a]\in G$。若 $n=1$，$G$ 为平凡群，$\operatorname{ord}_1(a)=\varphi(1)=1$。

若 $n\ge2$，$G$ 有限，故 $[a]$ 的两个不同的非负次幂相等；乘较低次幂的逆元，得到某个正次幂为单位元。最小这样的正指数 $k=\operatorname{ord}_n(a)$ 存在。由 `prop.cyclic-model`，循环子群 $H=\langle[a]\rangle$ 的阶为 $k$。Lagrange 定理给出 $|H|\mid |G|$，也就是 $k\mid\varphi(n)$。
