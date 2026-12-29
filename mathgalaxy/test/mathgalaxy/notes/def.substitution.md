# 代入　`def.substitution`　·　说明
根 `../`

在自然数的通常序中取 $\varphi=\exists y\,(y>x)$。若直接把 $x$ 换成 $y$，得到处处为假的 $\exists y\,(y>y)$，新出现的 $y$ 被捕获了。先将原来的约束变元改为 $z$，则 $\varphi[y/x]=\exists z\,(z>y)$，对每个 $y$ 都为真。自由代入与改变赋值之间的关系见 `lem.semantic-substitution`。
