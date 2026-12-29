# 逐点归并余极限中的代表元
`imp.density` · 推出 · strong 边 · 根 `../`

`prop.natural-iso-pointwise` 自然变换的逐点可逆判据 + `lem.yoneda` 米田引理 + `def.slice-category` 切片范畴 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 → `thm.density` 稠密性定理

预层余极限逐点计算。在 $Y$ 处，比较映射把代表元 $[(X,s),u]$ 送到 $t=T(u)(s)$。逆映射把 $t\in T(Y)$ 送到 $[(Y,t),1_Y]$。先作逆映射再比较，得到 $T(1_Y)(t)=t$。反过来，$u$ 本身就是从 $(Y,t)$ 到 $(X,s)$ 的切片态射，后复合把 $1_Y$ 送到 $u$，故这两个代表元在余极限中相等。这证明比较映射处处是双射，从而是同构。

> 由米田引理，从 $h_{X}$ 到 $T$ 的箭头对应于 $T$ 在 $X$ 处的元素。沿元素范畴 $\mathcal{C}_{T}$ 到原范畴的投影取相应的可表示预层，所得图的余极限恢复 $T$。
