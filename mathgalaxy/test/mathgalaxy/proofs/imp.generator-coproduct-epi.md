# 取全体态射的余积
`imp.generator-coproduct-epi` · 推出 · strong 边 · 根 `../`

`def.generator` 生成元集 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 → `prop.generator-coproduct-epi` 生成元的余积刻画

按 `def.generator`，若 $G$ 是生成元，取 $I=\operatorname{Hom}(G,M)$。令 $e:\coprod_{u\in I}G\to M$ 的第 $u$ 个分量为 $u$。若 $f,g:M\to N$ 满足 $fe=ge$，逐个预合成余积的含入即得 $fu=gu$ 对所有 $u:G\to M$ 成立。由生成性，$f=g$，由 `def.mono` 知 $e$ 为满态射。

反之，选取满态射 $e:\coprod_{i\in I}G\to M$。给定不同的 $f,g:M\to N$，满性给出 $fe\ne ge$。由 `def.product` 中余积的泛性质，存在含入 $\iota_i$ 使 $fe\iota_i\ne ge\iota_i$。因此从 $G$ 出发的态射 $e\iota_i$ 区分了 $f$ 和 $g$，这就证明了生成性。
