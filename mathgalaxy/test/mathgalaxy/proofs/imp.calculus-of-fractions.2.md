# 右分式演算的三条条件 $\implies$ 单屋顶分式给出局部化
`imp.calculus-of-fractions` · 推出 · strong 边 · 根 `../`

`def.localization` 范畴的局部化 + `def.right-calculus-of-fractions` 右分式演算 → `prop.calculus-of-fractions` 分式演算下的局部化

**等价关系。** 自反、对称显然。传递：设 $(a,b)$ 见证 $(s,f)\sim(t,g)$，$(c,d)$ 见证 $(t,g)\sim(u,h)$，其中 $b,c$ 指向 $(t,g)$ 的顶点 $B$。先取公共加细 $e_1,e_2$ 使 $tbe_1=tce_2\in W$；$be_1,ce_2$ 是指向 $(B,t)$ 的平行态射，再取 $k$ 使 $be_1k=ce_2k$。于是 $ae_1k$、$de_2k$ 见证 $(s,f)\sim(u,h)$。由定义还有：若 $sa\in W$，则 $(s,f)\sim(sa,fa)$。

> 续见 proofs/imp.calculus-of-fractions.3.md
