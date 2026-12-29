# 层化伴随与米田引理
`imp.associated-sheaf-sections` · 推出 · strong 边 · 根 `../`

`def.associated-sheaf` 关联层 + `lem.yoneda` 米田引理 + `thm.sheafification` 层化 + `prop.representable-preserves-limits` 可表函子保所有极限 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `def.representable` 表示函子 → `prop.associated-sheaf-sections` 关联层表示截面

由 `thm.sheafification` 的伴随同构及 `lem.yoneda`，对含入函子 $i$ 有
$$\operatorname{Hom}(X^\sharp,F)\cong\operatorname{Hom}(h_X,iF)\cong F(X).$$
两步都对 $X,F$ 自然。对景中存在极限的有限图，在测试对象 $T$ 处用 `prop.representable-preserves-limits`，可知 $\operatorname{Hom}(T,-)$ 保持该极限。由 `thm.presheaf-limits-colimits`，预层极限逐项计算，故米田嵌入保持此极限。再用层化的左正合性即可。
