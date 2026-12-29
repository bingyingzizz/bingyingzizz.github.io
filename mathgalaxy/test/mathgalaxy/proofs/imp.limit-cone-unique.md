# 极限锥之间的唯一同构
`imp.limit-cone-unique` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.isomorphism` 同构 → `prop.limit-cone-unique` 极限锥之间的唯一同构

由第二个锥的泛性质，有唯一态射 $u:L\to L'$ 满足 $q_i u=p_i$。反过来，有唯一态射 $v:L'\to L$ 满足 $p_i v=q_i$。于是 $p_i vu=p_i$ 与 $q_i uv=q_i$，由相应泛性质的唯一性得 $vu=1_L$、$uv=1_{L'}$。在反范畴中应用同一论证即得余极限的结论。
