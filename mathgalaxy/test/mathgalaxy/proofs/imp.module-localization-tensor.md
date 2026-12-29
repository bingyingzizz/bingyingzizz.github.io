# 将两个典范映射分别延拓
`imp.module-localization-tensor` · 推出 · strong 边 · 根 `../`

`prop.module-localization-universal` 模局部化的良定义与泛性质 + `prop.scalar-extension-adjunction` 标量扩张与限制互为伴随 → `prop.module-localization-tensor` 模局部化与标量扩张

若 $0\in S$，则每个分式为零，左侧张量积也由零张量生成，结论成立。以下设 $0\notin S$。由标量扩张的泛性质，$m\mapsto m/1$ 唯一延拓为 $S^{-1}R$-线性映射 $F$，满足 $F((a/s)\otimes m)=(am)/s$。由模局部化的泛性质，$m\mapsto1\otimes m$ 唯一延拓为 $G$。对任一分式 $m/s$，有 $G(m/s)=(1/s)\otimes m$。

复合 $FG$ 固定每个 $m/1$，$GF$ 固定每个 $1\otimes m$，由各自延拓的唯一性，两者都是恒等映射。对任一模同态 $h:M\to N$，两种次序都把 $(a/s)\otimes m$ 送到 $ah(m)/s$，故同构自然。

> 所证结论：$S^{-1}R\otimes_RM$ 与 $S^{-1}M$ 作为 $S^{-1}R$-模自然同构。
