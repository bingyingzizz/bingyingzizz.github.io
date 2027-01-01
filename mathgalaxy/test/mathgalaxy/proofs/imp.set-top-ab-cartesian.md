# 相容族、商集与有限支撑和
`imp.set-top-ab-cartesian` · 推出 · strong 边 · 根 `../`

`def.limit` 极限/余极限 + `def.product` 积 / 余积 + `def.equalizer` 等化子 / 余等化子 + `prop.limit-construction` 极限的构造 + `thm.arbitrary-product` 任意族笛卡尔积存在 + `def.quotient-set` 商集与等价类 + `def.quotient-group` 商群 + `prop.preimage-operations` 原像保持并、交与补 → `prop.set-top-ab-complete` Set、Top、Ab 的完备性

**集合。** 由 `thm.arbitrary-product`，任意小族集合 $(A_i)$ 的笛卡尔积仍是集合。一族映射 $h_i:Y\to A_i$ 唯一给出映射 $y\mapsto(h_i(y))_i$，所以它是范畴中的积。平行映射 $f,g$ 的等值子集 $\{x:f(x)=g(x)\}$ 是等化子，因为满足 $fh=gh$ 的映射 $h$ 恰是像落在其中的映射。由 `prop.limit-construction`，极限存在，而且正是由相容族组成的子集。对小图 $D$，在不交并 $\coprod_iD(i)$ 上取由 $(i,x)\sim(j,D(\alpha)x)$ 生成的等价关系，其中 $\alpha:i\to j$。从商集到 $Y$ 的映射唯一对应于在各对上

> 续见 proofs/imp.set-top-ab-cartesian.2.md
