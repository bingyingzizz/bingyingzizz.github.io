# 把对象积与箭头积的等化锥送到像图
`imp.preserves-products-kernels` · 推出 · strong 边 · 根 `../`

`prop.limit-construction` 极限的构造 + `def.preserves-limit` 保极限的函子 + `def.exact-functor` 正合函子 → `prop.preserves-products-kernels` 保有限积与等化子推出左正合

给定有限图 $D:I\to\mathcal C$，在源范畴取
$$P=\prod_i D(i),\qquad Q=\prod_{u:i\to j}D(j).$$
令 $p,q:P\rightrightarrows Q$ 在 $u$ 处的分量分别为 $\pi_j$ 和 $D(u)\pi_i$。取等化子 $e:L\to P$，则由 `prop.limit-construction` 的积与等化子构造，$(L,(\pi_i e)_i)$ 是极限锥。

由保持性，$F(P)$ 和 $F(Q)$ 连同原投影的像分别是像图的对象积与箭头积。因 $F$ 保复合，$F(p),F(q)$ 在 $u$ 处的分量正是 $F(\pi_j)$ 与 $F(D(u))F(\pi_i)$。又 $F(e)$ 是这对态射的等化子。对像图再用同一构造，得到极限锥 $(F(L),(F(\pi_i e))_i)$。其他极限锥与此构造的锥唯一同构，函子保持该同构。因而 $F$ 保所有有限极限，即左正合。

> 续见 proofs/imp.preserves-products-kernels.2.md
