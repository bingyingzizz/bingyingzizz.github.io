# Newman 解析定理　`lem.newman-tauberian`
Newman 解析定理：Laplace 变换的解析延拓推出原函数积分收敛
layer 41 · 引理 · 数论函数与素数分布 · 数论
[在星图里打开](../#n=lem.newman-tauberian)　·　[节点索引](../index.md)

设 $f:[0,\infty)\to\mathbb{C}$ 有界、局部可积，且其 Laplace 变换

$$g(z)=\int_{0}^{\infty}f(t)\,e^{-zt}\,\mathrm{d}t\qquad(\operatorname{Re}z>0)$$

解析延拓到包含闭半平面 $\{\operatorname{Re}z\ge0\}$ 的某个开集上。则反常积分 $\int_{0}^{\infty}f(t)\,\mathrm{d}t$ 收敛，且等于 $g(0)$。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./lem.newman-tauberian.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 5 页](./lem.newman-tauberian.5.md)

refs: Newman, Simple analytic proof of the prime number theorem, Amer. Math. Monthly 87 (1980), 693–696；Zagier, Newman's short proof of the prime number theorem, Amer. Math. Monthly 104 (1997), 705–708；Korevaar, Tauberian Theory: A Century of Developments, Springer 2004, Ch. II

> 说明见 `notes/lem.newman-tauberian.md`

引用：`lem.newman-tauberian`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
