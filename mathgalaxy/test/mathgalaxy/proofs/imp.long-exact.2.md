# 对上链复形用两次蛇引理
`imp.long-exact` · 推出 · strong 边 · 根 `../`

`prop.complex-limits` 复形的逐项极限与余极限 + `thm.snake-lemma` 蛇引理 + `prop.cohomology-exact-sequence` 相邻上同调的正合列 + `prop.cohomology-on-homotopy` 上同调的加法性 → `thm.long-exact` 长正合列

**第一次。** 对每个 $n$，对两行 $0 \to K^{m} \to L^{m} \to M^{m} \to 0$（$m = n, n+1$）和竖直的微分用`thm.snake-lemma`：核给出正合列 $0 \to Z^{n}(K) \to Z^{n}(L) \to Z^{n}(M)$（首项单来自 $K^{n} \to L^{n}$ 单），余核给出正合列 

> 续见 proofs/imp.long-exact.3.md
