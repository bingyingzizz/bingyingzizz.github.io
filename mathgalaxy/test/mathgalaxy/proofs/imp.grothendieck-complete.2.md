# 从生成元出发的所有锥构造极限
`imp.grothendieck-complete` · 推出 · strong 边 · 根 `../`

`def.grothendieck-category` Grothendieck 范畴 + `prop.generator-coproduct-epi` 生成元的余积刻画 + `def.limit` 极限/余极限 + `def.abelian-category` 阿贝尔范畴 + `def.fibered-product` 纤维积 / 纤维余积 + `prop.abelian-epi-pullback` 满态射的拉回与单态射的推出 + `def.kernel-cokernel` 核与余核 + `def.mono` 单态射与满态射 + `def.product` 积 / 余积 → `prop.grothendieck-complete` Grothendieck 范畴的完备性

给定锥 $x_i:X\to D_i$，取满态射 $b:\bigoplus G\to X$。由每个分量的锥选择 $S$ 中对应的含入，得到 $a:\bigoplus G\to S$ 且 $p_i a=x_i b$。于是 $a\ker b$ 被所有 $p_i$ 消去，故 $qa$ 经 $b$ 分解为 $hb$，且 $l_i h=x_i$。

为证唯一性，若 $l_i k=0$，将 $q$ 沿 $k$ 拉回，记两投影为 $u,v$，其中 $qu=kv$。则 $p_i u=0$，故 $kv=0$。由满态射的拉回稳定性，$v$ 是满态射。所以 $k=0$，应用于两个分解之差即得唯一性。
