# 在陪集上定义模同态
`imp.quotient-module-universal` · 推出 · strong 边 · 根 `../`

`prop.quotient-module-construction` 商模的运算与自然投影 + `def.quotient-module` 商模 + `def.module-hom` 模同态 → `prop.quotient-module-universal` 商模的泛性质

若分解存在，则对任意 $n\in N$ 都有 $f(n)=\bar f(\pi(n))=\bar f(0)=0$，故 $N\subseteq\ker f$。反之，设 $N\subseteq\ker f$。若 $m-m'\in N$，则 $f(m)-f(m')=f(m-m')=0$，所以取值只依赖陪集，故 $\bar f(m+N)=f(m)$ 良定义。由 $f(m+m')=f(m)+f(m')$ 与 $f(am)=af(m)$ 得 $\bar f$ 保加法与数乘。该定义给出分解，且投影满射保证唯一性。

> 所证结论：模同态 $f$ 能经 $M\to M/N$ 分解，当且仅当 $N\subseteq\ker f$，此时分解唯一。
