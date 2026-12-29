# 用整环的消去律化简局部化
`imp.fraction-field-universal` · 推出 · strong 边 · 根 `../`

`prop.commutative-ring-localization` 环局部化的良定义与泛性质 + `def.int-domain` 整环 + `def.multiplicative-subset` 乘性子集 + `def.field` 域 → `prop.fraction-field-universal` 分式域的构造与泛性质

整环中非零元之积仍非零，故 $S=A\setminus\{0\}$ 是乘性子集。由交换环局部化定理，分式构成交换环，运算为
$$\frac a s+\frac b t=\frac{at+bs}{st},\qquad \frac a s\frac b t=\frac{ab}{st}.$$
相等条件是存在 $u\in S$ 使 $u(at-bs)=0$。消去非零的 $u$ 即得交叉相乘的判据。特别地 $a/1=b/1$ 强制 $a=b$，于是自然映射是单射，且 $1/1\ne0/1$。每个非零分式 $a/s$ 都有 $a\ne0$，故有逆 $s/a$。

> 续见 proofs/imp.fraction-field-universal.2.md
