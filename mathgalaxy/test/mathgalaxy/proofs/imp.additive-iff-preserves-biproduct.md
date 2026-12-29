# 用对角与余对角恢复态射的和
`imp.additive-iff-preserves-biproduct` · 推出 · strong 边 · 根 `../`

`def.additive-functor` 加法函子 + `def.additive-category` 加法范畴 + `def.zero-object` 零对象 + `prop.biproduct-is-product` 二元积与余积的等价性 + `prop.zero-object-final-criterion` 零对象与终对象 → `prop.additive-iff-preserves-biproduct` 加法函子的刻画

按 `def.additive-functor`，若 $F$ 加法，则 $1_{F0}=F(1_0)=0$，故进出 $F0$ 的态射与此恒等态射复合后都为零。于是 $F0$ 既始又终，即为零对象。按 `def.additive-category` 与 `prop.biproduct-is-product`，对双积的含入 $i_j$ 和投影 $p_j$，$F$ 保持关系 $p_j i_j=1$、$p_j i_k=0$（$j\ne k$）与 $i_1p_1+i_2p_2=1$。这些关系给出积和余积的泛性质。例如给定 $u_j:T\to F(X_j)$，唯一以 $u_j$ 为分量的态射为 $\sum_j F(i_j)u_j$。故条件 1 推出条件 2。

> 续见 proofs/imp.additive-iff-preserves-biproduct.2.md
