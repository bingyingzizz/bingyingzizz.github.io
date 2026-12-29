# 在两种加细映射之间逐位换接
`imp.cech-refinement-map` · 推出 · strong 边 · 根 `../`

`def.cech-complex` Čech 复形 + `def.homotopy` 同伦 → `prop.cech-refinement-map` 加细映射诱导的 Čech 映射

省略一个因子的投影与各 $a_j$ 的纤维积交换，所以 $a^*$ 与微分交换。

**同伦公式。** 对 $p\ge1$ 及 $c\in\check C^p(\mathfrak U,P)$，令
$$(hc)_{j_0\ldots j_{p-1}}=\sum_{k=0}^{p-1}(-1)^k(a_{j_0},\ldots,a_{j_k},b_{j_k},\ldots,b_{j_{p-1}})^*c_{a(j_0)\ldots a(j_k)b(j_k)\ldots b(j_{p-1})}.$$
括号中的态射从 $V_{j_0}\times_X\cdots\times_XV_{j_{p-1}}$ 出发，各分量是先投影到相应的 $V_{j_l}$，再作用 $a_{j_l}$ 或 $b_{j_l}$。所有分量到 $X$ 的复合相同，故它确实落在 $c$ 的分量所在的纤维积。次数零取 $h=0$。

对 $J=(j_0,\ldots,j_p)$ 和 $0\le k\le p$，记指标组 $W_k(J)=(a(j_0),\ldots,a(j_k),b(j_k),\ldots,b(j_p))$。展开 $(hdc)_J$，在第 $k$ 项中删去 $W_k(J)$ 的第 $l$ 个位置，位置从零编号，符号为 $(-1)^{k+l}$。

> 续见 proofs/imp.cech-refinement-map.2.md
