# 唯一分解：归纳 + Euclid 引理
`imp.nt-fta` · 推出 · strong 边 · 根 `../`

`lem.euclid-prime-divisor` Euclid 引理与素数的乘积判据 + `thm.induction` 归纳原理与递推定义 + `def.prime` 素数 + `prop.nat-well-order` 自然数的良序性 → `thm.fundamental-arithmetic` 算术基本定理

**存在性**：若有不能分解的整数 $n>1$，由自然数的良序性取最小者。$n$ 为素数时它已经给出分解；否则 $n=ab$，$1<a,b<n$，由最小性 $a,b$ 各有分解，相乘即得 $n$ 的分解（再按大小重排、合并同素因子），矛盾。



**唯一性**：设 $p_{1}\cdots p_{r} = q_{1}\cdots q_{s}$。

$p_{1}$ 整除右边，由 `lem.euclid-prime-divisor`（$p \mid xy \implies p \mid x$ 或 $p \mid y$，对乘积归纳）得 $p_{1} = q_{j}$ 对某个 $j$；

两边约掉 $p_{1}$，对 $r + s$ 归纳即得 $r = s$ 且两边的素因子多重集相同。归纳的终点是两边都为空积，因为非空的素数乘积严格大于一。
