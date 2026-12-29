# 比较代表元的乘积，再验证诱导映射保持乘法
`imp.quotient-ralgebra-universal` · 推出 · strong 边 · 根 `../`

`def.quotient-ralgebra` 商代数 + `def.algebra-over-ring` 环上的代数 + `prop.quotient-module-construction` 商模的运算与自然投影 + `prop.quotient-module-universal` 商模的泛性质 + `def.coequalizer` 余等化子 → `prop.quotient-ralgebra-universal` 商代数的良定义与泛性质

把 $f$ 看作模同态。由商模的泛性质，$f$ 唯一分解成 $g\pi$ 的充要条件是 $I\subseteq\ker f$，其中 $g(a+I)=f(a)$。于是
$$g((a+I)(b+I))=f(ab)=f(a)f(b)=g(a+I)g(b+I).$$
若 $f$ 保幺，则 $g(1_A+I)=1_B$。理想本身对乘法封闭，包含映射和零映射都保持乘法。$f$ 与

> 续见 proofs/imp.quotient-ralgebra-universal.4.md
