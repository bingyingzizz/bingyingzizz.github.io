# 沿逗号范畴中的箭头延拓余锥
`imp.cofinal-colimit` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.cone` 锥 + `def.cofinal-functor` 共尾函子 + `prop.limit-cone-unique` 极限锥之间的唯一同构 → `thm.cofinal-colimit` 共尾函子不改变余极限

**延拓余锥。** 设 $g_j:D(Fj)\to N$ 是 $D\circ F$ 上的余锥。对每个 $i\in I$，由 `def.cofinal-functor`，在非空的 $i\downarrow F$ 中取对象 $(j,f:i\to Fj)$，令
$$p_i=g_j\circ D(f):D(i)\to N.$$
若 $u:(j,f)\to(j',f')$ 是逗号范畴中的箭头，则 $F(u)f=f'$，故
$$g_{j'}D(f')=g_{j'}D(Fu)D(f)=g_jD(f).$$
沿连通性给出的任意有限条正反向箭头链重复这一等式，知 $p_i$ 与选择无关。

给定 $h:i\to i'$，取 $f':i'\to Fj'$。用 $(j',f'h)$ 计算 $p_i$，便得 $p_{i'}D(h)=p_i$。故 $(p_i)$ 是 $D$ 上的余锥。又用恒等箭头 $1_{Fj}$ 计算，可知 $p_{Fj}=g_j$，故这个余锥沿 $F$ 限制后恰好是原余锥。

> 续见 proofs/imp.cofinal-colimit.2.md
