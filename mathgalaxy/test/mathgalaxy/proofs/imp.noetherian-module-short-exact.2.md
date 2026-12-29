# 提升像的生成元，再补上核中的生成元
`imp.noetherian-module-short-exact` · 推出 · strong 边 · 根 `../`

`prop.noetherian-module-equivalences` Noether 模的等价刻画 + `def.exact-sequence` 一般正合列 + `prop.module-kernel-image` 核与像的子模性质 → `prop.noetherian-module-short-exact` Noether 性与短正合列

反过来，若两端都是 Noether 模，任取子模 $W\subseteq M$。在 $M'$ 中取 $i^{-1}(W)$ 的有限生成元 $x_j$。在 $M''$ 中取 $p(W)$ 的有限生成元，并为每个生成元选取一个原像 $y_k\in W$。对任意 $w\in W$，写 $p(w)=\sum_k a_kp(y_k)$。则 $w-\sum_k a_ky_k$ 属于 $W\cap\ker p=i(i^{-1}(W))$，因而是各 $i(x_j)$ 的线性组合。故 $i(x_j)$ 和 $y_k$ 一起生成 $W$。
