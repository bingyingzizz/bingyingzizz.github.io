# 用各度的极限投影检验链映射条件
`imp.complex-limits` · 推出 · strong 边 · 根 `../`

`def.category-of-complexes` 复形范畴 + `def.limit` 极限/余极限 + `def.kernel-cokernel` 核与余核 + `def.equalizer` 等化子 / 余等化子 → `prop.complex-limits` 复形的逐项极限与余极限

对图 $D$ 记第 $n$ 度的极限投影为 $p_i^n:L^n\to D_i^n$。因图中箭头是链映射，$d_i^np_i^n$ 构成锥，唯一诱导 $d^n:L^n\to L^{n+1}$。将 $d^{n+1}d^n$ 与所有 $p_i^{n+2}$ 复合均得零，故它为零。投影由构造是链映射。任意锥 $X\to D_i$ 逐项给出唯一的 $u^n:X^n\to L^n$，而 $d^nu^n$ 与 $u^{n+1}d_X^n$ 复合每个投影都相同，故相等。这给出复形中的极限。反向使用余极限的结构箭头作预合成检验即得对偶结论。核为给定映射与零映射的等化子，余核为余等化子，故均为上述特例。
