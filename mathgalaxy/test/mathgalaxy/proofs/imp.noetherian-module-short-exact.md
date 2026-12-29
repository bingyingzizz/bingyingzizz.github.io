# 提升像的生成元，再补上核中的生成元
`imp.noetherian-module-short-exact` · 推出 · strong 边 · 根 `../`

`prop.noetherian-module-equivalences` Noether 模的等价刻画 + `def.exact-sequence` 一般正合列 + `prop.module-kernel-image` 核与像的子模性质 → `prop.noetherian-module-short-exact` Noether 性与短正合列

将短正合列的两个映射记作 $i:M'\to M$ 和 $p:M\to M''$。由正合性，$i$ 单射，$p$ 满射，$\ker p=i(M')$。以下使用 Noether 模的等价刻画，逐个证明子模有限生成。子模的像是限制同态的像，因而仍是子模。子模的原像含零，且由线性性可知它对减法与左数乘封闭，也是子模。

若 $M$ 是 Noether 模，对子模 $U\subseteq M'$，$i(U)$ 的有限生成元可沿单射 $i$ 拉回，生成 $U$。对任意子模 $V\subseteq M''$，原像 $p^{-1}(V)$ 是 $M$ 的子模。由于 $p$ 满射，它的有限生成元的像生成 $V$。

> 续见 proofs/imp.noetherian-module-short-exact.2.md
