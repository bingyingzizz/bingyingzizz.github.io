# 把同态写成有限方程，再让恒等映射两次经有限阶段分解
`imp.finitely-presented-module-criterion` · 推出 · strong 边 · 根 `../`

`def.finitely-presented-module` 有限可表示模 + `def.exact-sequence` 一般正合列 + `prop.free-module-standard-universal` 标准自由模的坐标与泛性质 + `prop.module-category-properties` 模范畴的正合性与生成元 + `prop.filtered-finite-cocones` 滤过性的有限余锥判据 + `prop.filtered-exact` 滤过余极限正合 + `def.finitely-generated-module` 有限生成模 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 → `prop.finitely-presented-module-criterion` 有限可表示模的有限自由表示判据

再次对恒等映射用比较条件，得到某个阶段的自然满射 $u:F/K_i\to M$ 和模同态 $s:M\to F/K_i$，满足 $us=1_M$。于是
$$K/K_i=\ker u=\operatorname{im}(1_{F/K_i}-su).$$
右端落在核中，且括号内的映射在核上是恒等映射。因此这个直和因子由 $F$ 的有限个标准基向量先取

> 续见 proofs/imp.finitely-presented-module-criterion.12.md
