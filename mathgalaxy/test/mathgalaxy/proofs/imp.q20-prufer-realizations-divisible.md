# 逐层嵌入、根群相容性与整数倍原像
`imp.q20-prufer-realizations-divisible` · 推出 · strong 边 · 根 `../`

`def.prufer-group` Prüfer p-群 + `thm.bezout` Bézout 恒等式 + `prop.roots-of-unity-cyclic` 单位根群的阶与本原根 + `thm.fundamental-algebra` 代数基本定理 + `thm.pid-injective-divisible` 内射等价于可除 → `prop.prufer-realizations-divisible` Prüfer 群的模型与可除性

**Prüfer $p$-群**：$\mathbb{Z}[1/p]/\mathbb{Z} = \varinjlim_{k}\mathbb{Z}/p^{k}$，第 $k$ 层的嵌入为 $[a]\mapsto a/p^k+\mathbb Z$，层间乘 $p$ 保持这个分数，且各层像的并正是全群。相容的一族同态可逐层取值，相容性保证重叠处一致，故唯一拼成全群上的同态。这验证了余极限性质。由 `prop.roots-of-unity-cyclic` 取一枚本原 $p$ 次单位根 $z_1$，由 `thm.fundamental-algebra` 递取 $z_{k+1}^p=z_k$。若 $z_k$ 的阶为 $p^k$，则 $z_{k+1}$ 的 $p^{k+1}$ 次幂为一而 $p^k$ 次幂不为一，故其阶为 $p^{k+1}$。于是 $a/p^k+\mathbb Z\mapsto z_k^a$ 逐层同构且与层间映射

> 续见 proofs/imp.q20-prufer-realizations-divisible.2.md
