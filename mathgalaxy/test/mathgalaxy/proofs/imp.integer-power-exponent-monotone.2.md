# 相邻幂作差，底数小于一时用倒数反序
`imp.integer-power-exponent-monotone` · 推出 · strong 边 · 根 `../`

`def.power` 整数幂 + `prop.power-rules` 整数指数律 + `prop.order-rules` 序与四则运算 → `prop.integer-power-exponent-monotone` 正底数整数幂关于指数的单调性

当 $0<a<1$ 时，$1/a>1$。对底数 $1/a$ 应用刚证结论，用 $(1/a)^k=1/a^k$（$k$ 为整数）及正数取倒数反序，得 $m<n\iff a^m>a^n$。当 $a=1$ 时，由整数幂定义，所有整数次幂均为 $1$。

> 设 $K$ 是有序域，固定 $a\in K$ 且 $a>0$。对于任意整数 $m,n$：
- 若 $a>1$，则 $m<n\iff a^m<a^n$；
- 若 $0<a<1$，则 $m<n\iff a^m>a^n$；
- 若 $a=1$，则 $a^n=1$。
这些整数幂均有定义，因为正元素在域中可逆。
