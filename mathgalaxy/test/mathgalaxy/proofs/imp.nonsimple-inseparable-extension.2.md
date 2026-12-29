# 比较整个扩张和单个元素生成的子域的次数
`imp.nonsimple-inseparable-extension` · 推出 · strong 边 · 根 `../`

`prop.frobenius-endomorphism` Frobenius 同态 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 → `ex.nonsimple-inseparable-extension` 没有本原元的有限扩张

单项式 $X^iY^j$（$0\le i,j<p$）在 $F$ 上线性无关。事实上，把线性关系中的系数通分并清掉分母后，不同的 $(i,j)$ 对应的单项式指数对模 $p$ 分属不同的剩余类，不能相互抵消。它们也张成 $E$，因为 $A/B=AB^{p-1}/B^p$ 的分母在 $F$ 中，分子中的每个单项式都可提出 $X^p,Y^p$ 的幂。这就得到 $[E:F]=p^2$。

> 续见 proofs/imp.nonsimple-inseparable-extension.3.md
