# 正则作用到单点的满态射没有等变截面
`imp.presheaf-projective-failure` · 推出 · strong 边 · 根 `../`

`lem.presheaf-mono-pointwise` 预层态射的单满按点检验 + `prop.set-mono-epi` 集合范畴中的单态射与满态射 + `def.projective-object` 投射 / 内射对象 → `ex.presheaf-projective-failure` 逐点投射的预层未必投射

在集合范畴中，沿满态射 $p:A\to B$ 提升单点到 $B$ 的映射，只需在指定点的原像中选一个元素。这由 `prop.set-mono-epi` 保证，故单点集投射。

约定 $BG$ 中 $g\circ h=gh$。取预层 $R(*)=G$，令 $R(g)(x)=xg$，则 $R(h)R(g)(x)=xgh=R(gh)(x)$。从 $R$ 到常单点预层 $1$ 的唯一自然变换逐点满射，故由 `lem.presheaf-mono-pointwise` 是满态射。

若 $1$ 投射，恒等态射 $1\to1$ 沿此满态射的提升就给出截面 $1\to R$。它选出的元素 $x\in G$ 由自然性满足每个 $g\in G$ 都有 $xg=x$，左乘 $x^{-1}$ 得 $g=1$，与群非平凡矛盾。
