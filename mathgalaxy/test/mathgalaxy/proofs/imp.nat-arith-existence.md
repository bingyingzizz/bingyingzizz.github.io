# 先递推得到每一行，再分离出二元运算图像
`imp.nat-arith-existence` · 推出 · strong 边 · 根 `../`

`def.nat-arith` 自然数的加法与乘法 + `thm.induction` 归纳原理与递推定义 + `thm.product` 笛卡尔积存在 + `ax.sep` 分离公理模式 + `prop.ordered-pair-equality` 有序对相等判据 → `prop.nat-arith-existence` 自然数加法与乘法的存在唯一性

由 `thm.product`，$\omega\times\omega$ 是集合。由后继封闭性，每个 $u\in\omega$ 都有 $S(u)\in\omega$。按 `ax.sep` 从积中分离出满足 $v=S(u)$ 的有序对 $(u,v)$，得到后继函数的图像。

固定 $m\in\omega$。在 `thm.induction` 的递推定理中取 $A=\omega$、初值 $m$、步进函数 $S$，得到唯一的行函数 $g_m$，满足 $g_m(0)=m$ 及 $g_m(S(n))=S(g_m(n))$。

> 续见 proofs/imp.nat-arith-existence.2.md
