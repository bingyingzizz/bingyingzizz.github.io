# 用对角与余对角恢复态射的和
`imp.additive-iff-preserves-biproduct` · 推出 · strong 边 · 根 `../`

`def.additive-functor` 加法函子 + `def.additive-category` 加法范畴 + `def.zero-object` 零对象 + `prop.biproduct-is-product` 二元积与余积的等价性 + `prop.zero-object-final-criterion` 零对象与终对象 → `prop.additive-iff-preserves-biproduct` 加法函子的刻画

由二元双积迭代可得任意非空有限双积，零对象给出空积和空余积，故条件 2 推出条件 3 和 4。反过来，保持有限积的函子把零对象送到终对象，由 `prop.zero-object-final-criterion`，这个终对象仍是零对象。按 `def.zero-object`，零态射经零对象分解，故也被保持。双积的含入由与两个投影复合后分别得到恒等与零来刻画，所以保持积投影也保持这两个含入。保持有限余积的情形对偶。这就从条件 3 或 4 得到条件 2。

> 续见 proofs/imp.additive-iff-preserves-biproduct.3.md
