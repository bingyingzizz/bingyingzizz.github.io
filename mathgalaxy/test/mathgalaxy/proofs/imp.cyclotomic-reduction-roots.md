# 用无重根性排除较低的阶
`imp.cyclotomic-reduction-roots` · 推出 · strong 边 · 根 `../`

`def.formal-derivative` 形式导数 + `lem.cyclotomic-factorization` 分圆分解与分圆多项式的整系数性 + `prop.zmodn-field` 剩余类环的域判据 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `prop.cyclic-model` 循环子群与元素的阶 → `prop.cyclotomic-reduction-roots` 模素数约化后的分圆多项式与根的阶

在域 $\mathbb F_p$ 上，$X^n-1$ 的形式导数为 $nX^{n-1}$。由 $p\nmid n$，有 $X\cdot n^{-1}(nX^{n-1})-(X^n-1)=1$，故由 `thm.multiple-root-gcd` 知无重根。

> 续见 proofs/imp.cyclotomic-reduction-roots.2.md
