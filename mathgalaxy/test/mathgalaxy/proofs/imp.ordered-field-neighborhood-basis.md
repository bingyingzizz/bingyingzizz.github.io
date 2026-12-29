# 取到基本区间两端的较小距离
`imp.ordered-field-neighborhood-basis` · 推出 · strong 边 · 根 `../`

`def.ordered-field-topology` 有序域的序拓扑 + `prop.order-topology-basis` 序拓扑的标准基 + `def.ordered-field` 有序域 + `def.abs` 绝对值 |x| → `prop.ordered-field-neighborhood-basis` 有序域的对称邻域基

由绝对值的定义和加法保序，$|t-x|<\varepsilon$ 等价于 $-\varepsilon<t-x<\varepsilon$，也就是 $x-\varepsilon<t<x+\varepsilon$。所以 $B_\varepsilon(x)$ 的两种写法一致。它是含 $x$ 的开区间，故是 $x$ 的开邻域。

给定 $x$ 的邻域 $U$，它包含一个含 $x$ 的开集。由 `prop.order-topology-basis`，存在含 $x$ 的基元 $I\subseteq U$，其形状为 $(a,b)$、$(-\infty,b)$、$(a,+\infty)$ 或 $K$。依次取
$$\varepsilon=\min\{x-a,b-x\},\quad b-x,\quad x-a,\quad 1,$$
它们都是 $K$ 中的正元。若 $|t-x|<\varepsilon$，则在有左端点 $a$ 时 $t>x-\varepsilon\ge a$，在有右端点 $b$ 时 $t<x+\varepsilon\le b$。因此 $B_\varepsilon(x)\subseteq I\subseteq U$。
