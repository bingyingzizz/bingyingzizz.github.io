# 比较代表元的乘积，再验证诱导映射保持乘法
`imp.quotient-ralgebra-universal` · 推出 · strong 边 · 根 `../`

`def.quotient-ralgebra` 商代数 + `def.algebra-over-ring` 环上的代数 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 + `def.equalizer` 等化子 / 余等化子 → `prop.quotient-ralgebra-universal` 商代数的良定义与泛性质

由商模的构造，投影是核为 $I$ 的满模同态。若 $i,j\in I$，则
$$(a+i)(b+j)-ab=aj+ib+ij\in I,$$
故乘法与代表元无关。对代表元分别应用两侧的线性等式再取陪集，得到商上的双线性。投影按定义保持乘法。若原乘法结合，则两种相乘顺序

> 续见 proofs/imp.quotient-ralgebra-universal.2.md
