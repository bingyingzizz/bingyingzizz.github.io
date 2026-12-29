# 先递推得到每一行，再分离出二元运算图像
`imp.nat-arith-existence` · 推出 · strong 边 · 根 `../`

`def.nat-arith` 自然数的加法与乘法 + `thm.induction` 归纳原理与递推定义 + `thm.product` 笛卡尔积存在 + `ax.sep` 分离公理模式 + `prop.ordered-pair-equality` 有序对相等判据 → `prop.nat-arith-existence` 自然数加法与乘法的存在唯一性

由 `thm.product`，$(\omega\times\omega)\times\omega$ 是集合。在其中用 `ax.sep` 分离出所有 $((m,n),z)$，条件是存在符合上述递推式的行函数 $g$ 且 $g(n)=z$。有序对的分量唯一，每行存在且唯一，故每个输入恰有一个输出。这就构成加法的图像，记输出为 $m+n$。

加法已定义，对固定 $m$ 可从 $\omega\times\omega$ 中分离出映射 $u\mapsto u+m$ 的图像。现在以 $0$ 为初值、$u\mapsto u+m$ 为步进函数，得到唯一乘法行 $h_m$，满足 $h_m(S(n))=h_m(n)+m$。同样的分离构造给出乘法图像。满足这些公式的任意运算逐行相同，故全局唯一。
