# 按代表元定义诱导映射
`imp.quotient-ring-universal` · 推出 · strong 边 · 根 `../`

`prop.quotient-ring-construction` 商环的运算与自然投影 + `def.quotient-ring` 商环 + `def.ring-hom` 环同态 → `prop.quotient-ring-universal` 商环的泛性质

若 $a-b\in I$，则 $f(a)=f(b)+f(a-b)=f(b)$，故可令 $\bar f(a+I)=f(a)$。对代表元应用 $f(a+b)=f(a)+f(b)$ 与 $f(ab)=f(a)f(b)$，即得所需两条运算律。投影满射保证分解唯一。保幺情形下 $\bar f(1_A+I)=f(1_A)=1_B$。

> 设 $I$ 是环 $A$ 的双边理想。若 $f:A\to B$ 保持加法和乘法且 $f(I)=\{0\}$，则存在唯一保持这两种运算的 $\bar f:A/I\to B$ 满足 $\bar f\circ\pi=f$，即 $\bar f(a+I)=f(a)$。若 $f$ 是保幺环同态且 $I\ne A$，则 $\bar f$ 也保幺。
