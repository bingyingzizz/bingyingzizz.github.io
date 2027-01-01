# 把作用写成单对象范畴上的预层
`imp.g-sets-topos` · 推出 · strong 边 · 根 `../`

`def.presheaf-cat` 预层范畴 + `prop.lex-reflection-topos` 预层范畴的左正合反射与拓扑斯公理 → `prop.g-sets-topos` 群作用与拓扑斯

取只有一个对象 $*$ 的小范畴 $BG$，令 $\operatorname{End}(*)=G$，复合为 $g\circ h=gh$。一个预层 $P$ 给出集合 $X=P(*)$ 和映射 $P(g):X\to X$，满足 $P(gh)=P(h)\circ P(g)$ 与 $P(1)=\mathrm{id}_X$。因此 $g\cdot x=P(g^{-1})(x)$ 是左作用。反过来，令 $P(g)(x)=g^{-1}\cdot x$ 就从左作用恢复预层。自然变换的唯一分量与每个 $P(g)$ 交换，恰好是等变映射。两种构造在对象与态射上互逆。

由 `prop.lex-reflection-topos`，取整个预层范畴为反射子范畴，含入与反射均为恒等函子，故反射保持有限极限，得到 Grothendieck 拓扑斯。最后，平凡群在每个集合上只有一种作用，所有函数都等变，故此时得到集合范畴。
