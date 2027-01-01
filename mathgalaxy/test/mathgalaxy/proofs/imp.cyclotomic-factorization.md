# 按单位根的阶分组，再对 n 归纳
`imp.cyclotomic-factorization` · 推出 · strong 边 · 根 `../`

`def.cyclotomic-polynomial` 分圆多项式 + `prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.cyclic-model` 循环子群与元素的阶 + `thm.division-algorithm` 带余除法 + `thm.unit-leading-polynomial-division` 首项系数为单位的多项式带余除法 → `lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性

由 `prop.roots-of-unity-cyclic`，$x^n-1$ 在复数域中有 $n$ 个互异根，且本原 $n$ 次单位根有 $\varphi(n)$ 个。按分圆多项式的定义，每个本原根贡献一个一次因子，故 $\deg\Phi_n=\varphi(n)$。

由 `prop.cyclic-model`，$\zeta^n=1$ 当且仅当 $\zeta$ 的有限阶整除 $n$。把 $x^n-1$ 的一次因子按根的阶分组，即得 $x^n-1=\prod_{d\mid n}\Phi_d(x)$。

> 续见 proofs/imp.cyclotomic-factorization.2.md
