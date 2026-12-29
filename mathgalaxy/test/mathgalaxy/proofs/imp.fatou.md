# MCT $\implies$ Fatou 引理
`imp.fatou` · 推出 · strong 边 · 根 `../`

`prop.measurable-level-sets` 实值与扩充实值函数的水平集判据 + `prop.nonnegative-integral-order` 非负积分的单调性与零集不变性 + `thm.mct` 单调收敛定理 → `lem.fatou` Fatou 引理

设 $g_n = \inf_{k \ge n} f_k$。它非负，且对每个实数 $a$，$\{g_n<a\}=\bigcup_{k\ge n}\{f_k<a\}$，故对每个有理数 $q$，集合 $\{g_n>q\}=\bigcup_{j\ge1}\{g_n<q+1/j\}^{c}$ 可测。由水平集判据，$g_n$ 可测。

$\cdot$ $g_n \le f_k$ 对一切 $k \ge n$ 成立，由非负积分的单调性，$\int g_n \le \inf_{k\ge n} \int f_k$；
$\cdot$ $\{g_n\}$ 是 $L^{+}$ 中的**递增**列（下确界取的集合越来越少），且 $\lim_n g_n = \liminf_k f_k$。

对递增列 $\{g_n\}$ 用 MCT：

> 续见 proofs/imp.fatou.2.md
