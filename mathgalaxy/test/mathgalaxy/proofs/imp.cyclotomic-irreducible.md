# 本原单位根的互素次幂恰好遍历全部本原根
`imp.cyclotomic-irreducible` · 推出 · strong 边 · 根 `../`

`def.cyclotomic-polynomial` 分圆多项式 + `lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.unity-root-coprime-powers` 互素次幂保持单位根的有理极小多项式 + `prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.order-of-power` 幂的阶与循环群的生成元 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 → `thm.cyclotomic-irreducible` 分圆多项式在有理数域上不可约

设 $f$ 是 $\zeta$ 在 $\mathbb Q$ 上的首一极小多项式。由 `lem.cyclotomic-factorization`，$\Phi_n$ 是整系数首一多项式。由分圆多项式的定义，$\Phi_n(\zeta)=0$，故 `prop.algebraic-minimal-polynomial` 给出 $f\mid\Phi_n$。

> 续见 proofs/imp.cyclotomic-irreducible.2.md
