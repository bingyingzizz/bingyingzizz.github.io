# 让一列开集逐点覆盖，却始终漏掉指定邻域的一部分
`imp.top-no-exponential` · 推出 · strong 边 · 根 `../`

`ex.sierpinski-space` Sierpiński 空间 + `def.cartesian-closed-category` 笛卡尔闭范畴 + `def.product-topology` 积拓扑 → `ex.top-no-exponential` 有理数空间上的指数对象反例

**构造违反此要求的连续族。** 取 $\delta>0$ 使 $(-\delta,\delta)\cap\mathbb Q\subseteq V$，再取无理数 $0<a<\delta$，例如充分大的整数 $m$ 给出 $a=\sqrt2/m$。令
$$U_n=\{q\in\mathbb Q:|q-a|>1/n\},\qquad n\ge1.$$
这些开集递增且并为 $\mathbb Q$，但没有一个包含 $V$，因为 $V$ 中有任意靠近 $a$ 的有理数。

在子空间 $T=\{0\}\cup\{1/n:n\ge1\}$ 上，令 $U(0)=\mathbb Q$，$U(1/n)=U_n$。集合
$$D=\{(t,q)\in T\times\mathbb Q:q\in U(t)\}$$
是开的。事实上 $1/n$ 是孤立点，而对 $(0,q)$ 取 $N$ 使 $q\in U_N$，则 $(\{0\}\cup\{1/n:n\ge N\})\times U_N$ 是包含该点且落在 $D$ 内的开矩形。

> 续见 proofs/imp.top-no-exponential.3.md
