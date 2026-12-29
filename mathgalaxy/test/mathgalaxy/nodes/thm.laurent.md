# Laurent 展开定理　`thm.laurent`
Laurent 展开定理
layer 41 · 定理 · Cauchy 理论 · 复变函数
[在星图里打开](../#n=thm.laurent)　·　[节点索引](../index.md)

环域上的全纯函数一定能展成 Laurent 级数，而且系数由积分**唯一**确定。

设 $f$ 在环域 $A_{r,R}(a)$ 上全纯（$0 \le r < R \le +\infty$）。则对每个 $n \in \mathbb{Z}$，取任意 $\rho \in (r, R)$ 定义

$$c_n := \frac{1}{2\pi i}\oint_{|\zeta - a| = \rho} \frac{f(\zeta)}{(\zeta - a)^{n+1}}\,\mathrm{d}\zeta,$$

这个值与 $\rho$ 的选取无关，且 $f(z) = \displaystyle\sum_{n=-\infty}^{\infty} c_n (z - a)^n$ 在 $A_{r,R}(a)$ 内成立（在每个紧子集上一致收敛）。

## 为什么成立（入边，证明在 proofs/）
- …另有入边，续页见 [第 2 页](./thm.laurent.2.md)

## 它能推出什么 / 谁在用它
- …另有出边，续页见 [第 4 页](./thm.laurent.4.md)

refs: 王晓光《复变函数》，高等教育出版社，2025，§21.2；Ahlfors, Complex Analysis, 3rd ed., Ch. 5, §1.3, pp. 184–186, Exercise 1（唯一性）

> 说明见 `notes/thm.laurent.md`

引用：`thm.laurent`（内容 v1.0.0）· CC BY 4.0 [LICENSE.txt](../LICENSE.txt)
