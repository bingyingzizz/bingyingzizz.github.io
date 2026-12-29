# 对上链复形用两次蛇引理
`imp.long-exact` · 推出 · strong 边 · 根 `../`

`prop.complex-limits` 复形的逐项极限与余极限 + `thm.snake-lemma` 蛇引理 + `prop.cohomology-exact-sequence` 相邻上同调的正合列 + `prop.cohomology-on-homotopy` 上同调的加法性 → `thm.long-exact` 长正合列

记 $Z^{n}, B^{n}$ 为上闭链与上边缘，短正合列的箭头为 $i:K\to L$ 与 $p:L\to M$。由 `prop.complex-limits`，复形范畴中的核与余核逐项计算，故 $0\to K^m\to L^m\to M^m\to0$ 对每个 $m$ 都是短正合列。

> 续见 proofs/imp.long-exact.2.md
