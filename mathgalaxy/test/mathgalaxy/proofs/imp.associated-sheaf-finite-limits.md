# 米田嵌入与层化保持已有有限极限
`imp.associated-sheaf-finite-limits` · 推出 · strong 边 · 根 `../`

`def.associated-sheaf` 关联层 + `thm.sheafification` 层化 + `prop.representable-preserves-limits` 可表函子保所有极限 + `thm.presheaf-limits-colimits` 预层范畴的极限与余极限 + `prop.yoneda-embedding` 米田嵌入 → `prop.associated-sheaf-finite-limits` 关联层函子保持已有的有限极限

关联层函子是米田嵌入 $h$ 与层化函子 $a$ 的复合。设有限图 $D:I\to\mathcal C$ 有极限 $X$。在任意测试对象 $T$ 处，由 `prop.representable-preserves-limits`，$\operatorname{Hom}(T,-)$ 保持该极限。由 `thm.presheaf-limits-colimits`，预层极限逐对象计算，故 $h_X\cong\lim_I h_{D(i)}$。此比较由极限锥诱导。由 `thm.sheafification` 中层化保持有限极限的性质，得到

$$X^\sharp=a(h_X)\cong a(\lim_I h_{D(i)})\cong\lim_I a(h_{D(i)})=\lim_I D^\sharp.$$

这就是关联层函子的极限比较同构，并不要求景中所有有限极限都存在。
