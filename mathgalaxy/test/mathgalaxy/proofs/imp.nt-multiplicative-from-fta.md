# 按互素的素数幂分解并逐因子赋值
`imp.nt-multiplicative-from-fta` · 推出 · strong 边 · 根 `../`

`thm.fundamental-arithmetic` 算术基本定理 + `def.multiplicative-function` 积性函数 + `thm.induction` 归纳原理与递推定义 → `prop.multiplicative-prime-powers` 积性函数的素数幂取值

由算术基本定理，每个大于一的整数都有标准素因子分解。每个素数幂因子与其余因子的积互素，故对因子个数归纳，任何满足条件的积性函数都必须取陈述中的值。在 $1$ 处也必须取值 $1$，所以延拓至多有一个。

反过来按该公式定义 $f$。标准分解的唯一性保证公式无歧义，单个素数幂恰取指定的值。若 $m,n$ 互素，则两者的素因子集合不交，合并两份分解便给出 $mn$ 的标准分解（只需重排）。因此 $f(mn)=f(m)f(n)$，且空积给出 $f(1)=1$，故延拓存在。
