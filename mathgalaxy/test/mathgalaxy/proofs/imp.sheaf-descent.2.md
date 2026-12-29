# 生成筛上的相容族就是等化子
`imp.sheaf-descent` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `def.pretopology` 预拓扑 + `def.sieve` 筛 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 + `def.natural-transformation` 自然变换 → `thm.sheaf-descent` 层的下降条件

**生成筛上的截面。** 对任一覆盖族 $U$，有自然双射
$$\operatorname{Hom}(S_U,F)\cong \operatorname{Eq}\!\left( \prod_i F(X_i)\rightrightarrows \prod_{i,j}F(X_i\times_X X_j) \right), \tag{*}$$
其中 $\operatorname{Eq}$ 是集合范畴中的等化子。给定 $\alpha:S_U\to F$，令 $s_i=\alpha(f_i)$；两个投影满足 $f_i\operatorname{pr}_1=f_j\operatorname{pr}_2\in S_U$，故 $\operatorname{pr}_1^*s_i=\operatorname{pr}_2^*s_j$。反过来，给定相容族 $(s_i)$，对 $g=f_i h\in S_U(Y)$ 令 $\alpha(g)=h^*s_i$。若还有

> 续见 proofs/imp.sheaf-descent.3.md
