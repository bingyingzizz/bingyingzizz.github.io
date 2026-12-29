# 数列的上、下极限　`def.limsup-liminf`　·　说明
根 `../`

取自然数的尾滤子（由各尾集生成），一般的上、下极限便成为上述两式，见 `prop.limsup-sequence-filter-specialization`。

$U_n$、$V_n$ 的存在性见 `def.extended-real`。实数列有界时它们都是实数。实数列无上界时每个 $U_n$ 都是 $+\infty$，例如 $x_n=n$ 的上、下极限都是 $+\infty$。

对实数列，尾部确界的极限与收敛判据见 `prop.limsup-criterion`。上极限忽略有限个初始项。例如 $x_1=1$、$x_n=0$（$n>1$）时，所有项的上确界为一，上极限为零。下极限也只取决于尾部。
