# 证明全部根构成一个域
`imp.mg4h1-finite-field-existence` · 推出 · strong 边 · 根 `../`

`prop.zmodn-field` 剩余类环的域判据 + `thm.splitting-field-exists` 分裂域的存在性 + `def.formal-derivative` 形式导数 + `thm.multiple-root-gcd` 重根的最大公因式判据 + `prop.frobenius-endomorphism` Frobenius 同态 → `thm.finite-field-existence` 有限域的存在性

由 Frobenius 同态的迭代公式，$x\mapsto x^q$ 是保幺域同态。它固定零和一，并保持差、积和非零元的逆。因此不动点集 $\{x\in L:x^q=x\}$ 是含素域的子域。这个集合恰是全部根，而 $L$ 由这些根生成，故它就是 $L$。

> 给定素数 $p$ 及 $n\ge1$，$X^{p^n}-X$ 在 $\mathbb F_p$ 上的分裂域恰有 $p^n$ 个元素，因而存在这个基数的有限域。
