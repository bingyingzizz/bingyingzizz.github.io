# 在表示对象处求值保持满射
`imp.presheaf-free-projective` · 推出 · strong 边 · 根 `../`

`prop.free-abelian-sheaf-adjunction` 自由阿贝尔层的构造与投射性 + `lem.yoneda` 米田引理 + `def.projective-object` 投射 / 内射对象 + `ax.choice` 选择公理 + `def.product` 积 / 余积 + `def.mono` 单态射与满态射 + `def.kernel-cokernel` 核与余核 + `def.abelian-presheaf` 阿贝尔群预层 → `prop.presheaf-free-projective` 可表自由阿贝尔预层投射

在仅有极大筛覆盖的小景上，所有集合值预层都是层，阿贝尔群预层也都是阿贝尔层。先用自由阿贝尔层的伴随关系，再用 Yoneda 引理，得到 $\operatorname{Hom}(\mathbb Z[h_X],M)\cong M(X)$。设 $p:A\to B$ 是阿贝尔群预层的满态射。先在每个对象上取群的余核，限制态射由余核的泛性质唯一诱导。任一消去原映射的自然变换逐对象唯一地经过这些商群，分解的唯一性又保证各分量自然。余核投影与零态射预合成 $p$ 后相等，故由右消去性它本身为零。于是各分量

> 续见 proofs/imp.presheaf-free-projective.2.md
