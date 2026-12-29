# 比较整个扩张和单个元素生成的子域的次数
`imp.nonsimple-inseparable-extension` · 推出 · strong 边 · 根 `../`

`prop.frobenius-endomorphism` Frobenius 同态 + `prop.algebraic-minimal-polynomial` 代数元的极小多项式与求值核 + `thm.simple-algebraic-degree` 单生成代数扩张的次数公式 → `ex.nonsimple-inseparable-extension` 没有本原元的有限扩张

对任意 $u\in E$，多项式 $T^p-u^p\in F[T]$ 以 $u$ 为根。由求值核的刻画，$u$ 的极小多项式整除它。由单生成扩张的次数公式，$[F(u):F]\le p<p^2$，故 $u$ 不能生成 $E$。特别地，线性无关性给出 $X,Y\notin F$。分别取 $u=X,Y$ 时，极小多项式次数大于一，而 $T^p-u^p=(T-u)^p$ 只有一个互异根，故这两个元素都不可分。

> 设 $k$ 是特征 $p>0$ 的代数闭域。扩张 $k(X,Y)/k(X^p,Y^p)$ 的次数为 $p^2$，每个元素却至多生成 $p$ 次扩张，故它没有本原元，且 $X,Y$ 都不可分。
