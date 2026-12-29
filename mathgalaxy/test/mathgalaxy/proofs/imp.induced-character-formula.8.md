# 按左陪集分块，只对不动块取迹
`imp.induced-character-formula` · 推出 · strong 边 · 根 `../`

`def.induction-restriction-representation` 诱导表示与限制表示 + `def.group-ring` 群环 + `prop.tensor-preserves-direct-sums` 张量积保持直和 + `prop.tensor-unit` 张量积的左右单位同构 + `def.tensor-module` 张量积 + `def.group-character` 群特征标 + `def.trace` 迹 + `prop.character-class-function` 特征标的共轭不变性 → `prop.induced-character-formula` 诱导表示的特征标公式

项被重复 $|H|$ 次；当 $|H|$ 在域中可逆时方可除以它，得到第二式。

> 待证结论：设 $H\le G$ 为有限指数子群，$W$ 是域 $F$ 上的有限维 $H$-表示，$T$ 是一组左陪集代表。对每个 $g\in G$，
$$\chi_{\operatorname{Ind}_H^G W}(g)=\sum_{t\in T:\ t^{-1}gt\in H}\chi_W(t^{-1}gt).$$
若 $H$ 还有限且 $|H|\cdot1_F\ne0$，才可除以子群阶，将同一结论改写为
$$\chi_{\operatorname{Ind}_H^G W}(g)=\frac1{|H|}\sum_{x\in G:\ x^{-1}gx\in H}\chi_W(x^{-1}gx).$$
