# 经核对的余等化子比较
`imp.cond-epi-regular` · 推出 · strong 边 · 根 `../`

`def.condensed-set` 凝聚态集 + `def.condensed-set-category` 凝聚态集范畴 Cond + `prop.sheaf-epi-criterion` 满态射的局部判据 + `prop.cond-limits-colimits` Cond 的极限与余极限 → `prop.cond-epi-regular` Cond 的满态射都是正则的

设 $f:X\to Y$ 满，$g:X\to Z$ 在核对两投影上相等。任取 $y\in Y(T)$，由 `prop.sheaf-epi-criterion` 与 `def.condensed-set`在覆盖上提升为 $x_i$。由 `prop.cond-limits-colimits` 逐点计算核对，重叠处两提升组成核对的截面，故 $g(x_i)$ 相等，唯一粘合为 $z\in Z(T)$。对任意两组选择取公共拉回覆盖，同理得到相同的 $z$。把覆盖和提升一起拉回可知构造自然，由 `def.condensed-set-category` 得到态射 $h:Y\to Z$。对 $y=f(x)$ 用全局提升得到 $hf=g$，唯一性由满性即得。
