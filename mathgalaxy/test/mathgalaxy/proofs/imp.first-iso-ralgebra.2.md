# 把双线性乘法一起传到商上
`imp.first-iso-ralgebra` · 推出 · strong 边 · 根 `../`

`thm.first-iso-algebra` 第一同构定理 + `prop.module-kernel-image` 核与像的子模性质 + `def.algebra-over-ring` 环上的代数 + `def.quotient-module` 商模 → `thm.first-iso-ralgebra` 代数的第一同构定理

在模运算之外加入二元乘法。由 $f(a)=f(b)$ 当且仅当 $a-b\in I$，核同余的类是 $I$ 的陪集，加法与数乘按商模的运算计算。由第一同构定理的一般形式，乘法也能按代表元计算，即 $(a+I)(b+I)=ab+I$。由代数的定义，原乘法对两个变量分别线性。逐项取陪集可知这些等式在商上仍成立，故诱导的同构是代数同构。若还指定单位元且 $f$ 保幺，则 $1_A+I$ 映到 $1_B$。

> 结论：保持乘法的 $R$-模同态 $f:A\to B$ 的核是双边理想，像是子代数。典范的 $R$-代数同构 $A/\ker f\cong f(A)$ 将 $a+\ker f$ 映到 $f(a)$，若 $f$ 保幺则此同构也保幺。
