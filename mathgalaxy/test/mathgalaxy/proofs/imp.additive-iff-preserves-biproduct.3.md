# 用对角与余对角恢复态射的和
`imp.additive-iff-preserves-biproduct` · 推出 · strong 边 · 根 `../`

`def.additive-functor` 加法函子 + `def.additive-category` 加法范畴 + `def.zero-object` 零对象 + `prop.biproduct-is-product` 二元积与余积的等价性 + `prop.zero-object-final-criterion` 零对象与终对象 → `prop.additive-iff-preserves-biproduct` 加法函子的刻画

最后设条件 2 成立。取 $f,g:X\to Y$，令 $\Delta_X$ 为对角、$\nabla_Y$ 为余对角。由双积关系，
$$f+g=\nabla_Y(f\oplus g)\Delta_X.$$
在典范的双积同构下，$F$ 保持对角和余对角，并将逐块态射 $f\oplus g$ 送到 $F(f)\oplus F(g)$。代入上式得 $F(f+g)=F(f)+F(g)$。又因 $F$ 保零对象，它也保零态射。故 $F$ 加法。
