# 比较两种开球
`imp.metric-subspace-topology` · 推出 · strong 边 · 根 `../`

`def.metric-space` 距离空间 + `def.subspace-topology` 子空间拓扑 + `prop.metric-ball-basis` 度量开球基与分离性 + `def.compact` 紧 → `prop.metric-subspace-topology` 限制度量与子空间拓扑

距离的三条公理对 $A$ 中的点仍成立，故 $d|_A$ 是距离。对 $a\in A$ 和 $r>0$，有 $B_A(a,r)=A\cap B_X(a,r)$。因此 $A$ 中若干开球之并，等于 $A$ 与 $X$ 中相应开球之并的交，在子空间拓扑中开。

反过来，设 $U$ 在 $X$ 中开。对每个 $a\in A\cap U$，由 `prop.metric-ball-basis` 存在 $r>0$ 使 $B_X(a,r)\subseteq U$，于是 $B_A(a,r)\subseteq A\cap U$。所以 $A\cap U$ 等于它所含的全体这类开球之并，对 $d|_A$ 也是开集。两种拓扑的开集相同。

子集 $A$ 的紧性是指它在子空间拓扑下紧。这一拓扑就是 $d|_A$ 诱导的拓扑，故最后一句成立。
