# 对点与闭集用 Urysohn 引理
`imp.normal-completely-regular` · 推出 · strong 边 · 根 `../`

`def.normal-space` 正规空间 + `lem.urysohn` Урысон 引理 → `def.completely-regular-space` 完全正则空间

正规空间已满足 $T_{1}$，只需再证 $T_{3.5}$。

设 $F \subseteq X$ 闭、$x \notin F$。由 $T_{1}$，$\{x\}$ 是闭集，于是 $F$ 与 $\{x\}$ 是两个不交闭集。由 Urysohn 引理，存在连续函数 $f : X \to [0,1]$ 使

$$f(x)=0,\qquad f|_F\equiv1.$$

这给出点与闭集的连续函数分离，结合 $T_1$ 即得完全正则性。

> 正规空间中单点闭，对单点和不含它的闭集应用 Urysohn 引理即可得到完全正则性。
