# 生成筛上的相容族就是等化子
`imp.sheaf-descent` · 推出 · strong 边 · 根 `../`

`def.sheaf` 层 + `def.pretopology` 预拓扑 + `def.sieve` 筛 + `def.grothendieck-topology` Grothendieck 拓扑 + `def.fibered-product` 纤维积 / 纤维余积 + `def.equalizer` 等化子 / 余等化子 + `def.natural-transformation` 自然变换 → `thm.sheaf-descent` 层的下降条件

$\alpha(g)=h^*s_i$。若还有 $g=f_j k$，则 $(h,k):Y\to X_i\times_X X_j$，相容性保证
$h^*s_i=(h,k)^*\operatorname{pr}_1^*s_i =(h,k)^*\operatorname{pr}_2^*s_j=k^*s_j.$
故定义良好。再预合成任意箭头只会在右侧再作一次限制，因而得到自然变换。在覆盖箭头上取值恢复原相容族，反过来由自然性恢复每个分解处的原值。

> 续见 proofs/imp.sheaf-descent.4.md
