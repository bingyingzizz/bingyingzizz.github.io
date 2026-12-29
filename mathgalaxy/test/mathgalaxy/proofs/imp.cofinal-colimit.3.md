# 沿逗号范畴中的箭头延拓余锥
`imp.cofinal-colimit` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.cone` 锥 + `def.cofinal-functor` 共尾函子 + `prop.limit-cone-unique` 极限锥之间的唯一同构 → `thm.cofinal-colimit` 共尾函子不改变余极限

反过来，设 $(L,\lambda_i)$ 是 $D$ 的余极限。对 $D\circ F$ 上任一余锥 $(g_j)$，取其延拓 $(p_i)$。态射 $v:L\to N$ 满足 $v\lambda_{Fj}=g_j$（对一切 $j$），当且仅当它满足 $v\lambda_i=p_i$（对一切 $i$），后一条件也恰有一个解。所以 $(L,\lambda_{Fj})$ 是 $D\circ F$ 的余极限。

两者都存在时，由 $(\lambda_{Fj})$ 诱导的典范态射 $\varinjlim_jD(Fj)\to\varinjlim_iD(i)$ 是同一张图的两个极限余锥之间的比较，由 `prop.limit-cone-unique`，它是同构。∎
