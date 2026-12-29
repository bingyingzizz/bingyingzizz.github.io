# 两次 Čech 构造与层化的泛性质
`imp.sheafification` · 推出 · strong 边 · 根 `../`

`def.cech-functor` Čech 函子 + `prop.cech-properties` Čech 函子的性质 + `def.adjoint` 伴随函子 + `def.sheaf` 层 + `def.separated-presheaf` 分离预层 → `thm.sheafification` 层化

对 $\widehat{H}T$ 再用一次，得 $\operatorname{Hom}(T^{\sharp},F)\cong\operatorname{Hom}(T,F)$。该双射由沿两次典范映射的复合限制给出，故对两个变量都自然。这正是所需的伴随，层范畴因而是预层范畴的反射子范畴。

**保有限极限。** 由 Čech 函子的左正合性，两次复合仍保有限极限。层的有限极限在预层中逐对象计算，因为相容族逐分量粘合后，由粘合唯一性仍满足图中各箭头规定的关系。因此即使将目标改为层范畴，所得函子也保有限极限。

> 第一次 Čech 构造使预层分离，第二次使相容的局部截面能粘合。集合中滤过余极限与有限极限的交换用于证明 Čech 函子的左正合性。
