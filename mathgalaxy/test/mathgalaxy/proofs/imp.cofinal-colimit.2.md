# 沿逗号范畴中的箭头延拓余锥
`imp.cofinal-colimit` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.cone` 锥 + `def.cofinal-functor` 共尾函子 + `prop.limit-cone-unique` 极限锥之间的唯一同构 → `thm.cofinal-colimit` 共尾函子不改变余极限

**限制是双射。** 若 $D$ 上的余锥 $(q_i)$ 沿 $F$ 限制后也是 $(g_j)$，则对上面的 $(j,f)$ 有 $q_i=q_{Fj}D(f)=g_jD(f)=p_i$。所以延拓唯一，限制给出保持顶点的双射。对 $v:N\to N'$，先限制再与 $v$ 复合，和先与 $v$ 复合再限制，结果相同，这就是对顶点的自然性。

**比较余极限。** 设 $(M,g_j)$ 是 $D\circ F$ 的余极限，$(p_i)$ 是 $(g_j)$ 的延拓。对 $D$ 上任一余锥 $q_i:D(i)\to N$，由双射性，态射 $v:M\to N$ 满足 $vp_i=q_i$（对一切 $i$），当且仅当它满足 $vg_j=q_{Fj}$（对一切 $j$）。按 `def.limit`，后一条件恰有一个解，所以 $(M,p_i)$ 是 $D$ 的余极限。

> 续见 proofs/imp.cofinal-colimit.3.md
