# 本原单位根的互素次幂恰好遍历全部本原根
`imp.cyclotomic-irreducible` · 推出 · strong 边 · 根 `../`

`def.cyclotomic-polynomial` 分圆多项式 + `lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `lem.unity-root-coprime-powers` 互素次幂保持单位根的有理极小多项式 + `prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `prop.order-of-power` 幂的阶与循环群的生成元 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 → `thm.cyclotomic-irreducible` 分圆多项式在有理数域上不可约

由 `prop.roots-of-unity-cyclic` 和 `prop.order-of-power`，所有本原 $n$ 次单位根恰为 $\zeta^a$，其中 $1\le a\le n$ 且 $\gcd(a,n)=1$。由 `lem.unity-root-coprime-powers`，它们的极小多项式都是 $f$。因此 $f$ 包含 $\Phi_n$ 的全部互异一次因子。两者首一且 $f\mid\Phi_n$，只能有 $f=\Phi_n$，从而 $\Phi_n$ 不可约。最后由 `thm.simple-algebraic-degree`，

> 续见 proofs/imp.cyclotomic-irreducible.3.md
