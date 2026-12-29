# 比较正负变差的和与差
`imp.signed-finiteness` · 推出 · strong 边 · 根 `../`

`def.signed-measure` 符号测度 + `thm.jordan-decomposition` Jordan 分解定理 + `prop.total-variation-basics` 全变差的基本性质 + `def.finite-measure` 有限测度 + `def.sigma-finite-measure` σ-有限测度 → `prop.signed-finiteness` 符号测度与全变差的有限性

令 $a=\nu^+(E)$、$b=\nu^-(E)$。由 Jordan 分解，至少有一个变差在全集上有限，所以 $a,b$ 至少一个有限。于是 $|a-b|$ 有限当且仅当二者都有限，也就是 $a+b=|\nu|(E)$ 有限。对全集应用此结论并用全变差的单调性得到有限性的等价。对覆盖中的每一项应用它，即得 $\sigma$-有限性的等价。
