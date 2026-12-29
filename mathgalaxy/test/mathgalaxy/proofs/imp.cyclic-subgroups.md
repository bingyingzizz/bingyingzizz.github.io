# 寻找落入子群的最小正指数
`imp.cyclic-subgroups` · 推出 · strong 边 · 根 `../`

`prop.cyclic-model` 循环子群与元素的阶 + `thm.int-division` 整数的带余除法 + `prop.nat-well-order` 自然数的良序性 → `prop.cyclic-subgroups` 循环群的子群

设 $G=\langle g\rangle$，取子群 $H\le G$，令 $D=\{k\in\mathbb Z:g^k\in H\}$。因为 $H$ 对乘法与逆封闭，$D$ 对减法封闭，且含零。若 $D=\{0\}$，则 $H=\{e\}$ 也循环。

否则由取负封闭性知其中有正整数，由自然数的良序性取 $D$ 中最小正整数 $d$。对 $k\in D$，由整数带余除法写 $k=qd+r$，其中 $0\le r<d$。此时 $r=k-qd\in D$，故 $r=0$。因而 $D=d\mathbb Z$，$H=\langle g^d\rangle$。

> 续见 proofs/imp.cyclic-subgroups.2.md
