# Zorn 引理：把延拓推到整个空间
`imp.hahn-banach-zorn` · 推出 · strong 边 · 根 `../`

`lem.zorn` Zorn 引理 + `thm.real-ordered-field` ℝ 是完备有序域 + `def.norm` 范数 + `prop.operator-norm` 算子范数与最小有界常数 → `thm.hahn-banach` Hahn–Banach 定理

设 $x_0\notin M$。因 $m+tx_0$ 的表示唯一，对任意实数 $c$ 都能定义线性延拓。要使 $g(m+tx_0)=f(m)+tc$ 满足 $g\le p$，由正齐次性，分别对正负 $t$ 归一化，只需选择

$$\sup_{m\in M}(f(m)-p(m-x_0))\le c\le\inf_{m\in M}(p(m+x_0)-f(m)).$$

对任意 $m,n\in M$，有 $f(m)+f(n)=f(m+n)\le p(m-x_0)+p(n+x_0)$，故每个下界候选都不超过每个上界候选。取 $n=0$ 可知左侧取上确界的集合有上界，取 $m=0$ 可知右侧取下确界的集合有下界。两集合都非空，由实数的确界原理，两端均存在且有限，取左端的值作为 $c$ 即可。

> 续见 proofs/imp.hahn-banach-zorn.2.md
