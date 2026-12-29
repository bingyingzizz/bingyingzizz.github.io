# 直接相乘，再由子空间对交换子封闭得到 Lie 代数
`imp.sl2-commutator` · 推出 · strong 边 · 根 `../`

`def.matrix-operations` 矩阵的加法与乘法 + `prop.commutator-lie-algebra` 交换子 Lie 代数 → `ex-sl2-commutator` sl₂ 的交换子

由矩阵乘法，$EF=\operatorname{diag}(1,0)$、$FE=\operatorname{diag}(0,1)$，相减得 $[E,F]=H$。又 $HE=E$、$EH=-E$，故 $[H,E]=2E$。同样 $HF=-F$、$FH=F$，故 $[H,F]=-2F$。

设 $aE+bF+cH=0$，比较矩阵元得 $a=b=c=0$，所以三个矩阵线性无关，张成三维空间。交换子双线性且反对称，任意两个线性组合的括号都是上述三个括号的线性组合，因此这个空间对括号封闭。实矩阵的乘法结合，由 `prop.commutator-lie-algebra`，它配以交换子是实 Lie 代数。∎
