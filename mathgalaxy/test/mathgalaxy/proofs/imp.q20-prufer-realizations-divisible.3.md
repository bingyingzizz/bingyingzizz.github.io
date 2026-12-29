# 逐层嵌入、根群相容性与整数倍原像
`imp.q20-prufer-realizations-divisible` · 推出 · strong 边 · 根 `../`

`def.prufer-group` Prüfer p-群 + `thm.bezout` Bézout 恒等式 + `prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `thm.fundamental-algebra` 代数基本定理 + `thm.pid-injective-divisible` 内射等价于可除 → `prop.prufer-realizations-divisible` Prüfer 群的模型与可除性

给定元素与 $n = p^{s} u$（$p \nmid u$）：元素来自某一层 $\mathbb{Z}/p^{k}$，若 $x=a/p^k+\mathbb Z$，在第 $k+s$ 层取 $z=a/p^{k+s}+\mathbb Z$，便有 $p^s z=x$，再由 `thm.bezout` 知 $u$ 在模 $p^{k+s}$ 中可逆，故可将 $z$ 乘以这个逆元得到所求的 $n$ 倍原像。

由 `thm.pid-injective-divisible`，它是内射整数模。
