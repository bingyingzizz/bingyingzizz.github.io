# 用 Bernstein 多项式一致逼近绝对值
`imp.subalgebra-lattice-proof` · 推出 · strong 边 · 根 `../`

`def.algebra-over-ring` 环上的代数 + `def.closed-set` 闭集与闭包 + `thm.bernstein-approximation` Bernstein 多项式逼近 + `prop.ck-uniform-metric` 连续映射空间的一致度量 → `lem.closed-subalgebra-lattice` 闭子代数是格

由 `def.algebra-over-ring`，$A$ 对实线性运算和逐点乘法封闭；含单位意味着常值函数 $1$ 属于 $A$，因而所有实常值函数属于 $A$。

任取 $f\in A$。若 $M=\|f\|_\infty=0$，则 $|f|=0\in A$。否则取 $u=(f/M+1)/2\in A$，它的值落在 $[0,1]$。由 `thm.bernstein-approximation`，存在实多项式 $P_n$ 在 $[0,1]$ 上一致逼近 $h(t)=|2t-1|$。由于 $A$ 含常数并对乘法封闭，$MP_n(u)\in A$，且
$$\|MP_n(u)-|f|\|_\infty\le M\sup_{0\le t\le1}|P_n(t)-h(t)|\to0.$$
由闭性 $|f|\in A$。对 $f,g\in A$ 用
$$\max(f,g)=(f+g+|f-g|)/2,\qquad\min(f,g)=(f+g-|f-g|)/2$$
即得结论。
