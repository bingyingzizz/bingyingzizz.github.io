# 由态射是否存在恢复预序
`imp.preorder-as-category` · 推出 · strong 边 · 根 `../`

`def.category` 范畴 + `def.preorder` 预序 + `def.equivalence-relation` 等价关系 + `def.ff-faithful` 忠实 / 满 / 全忠实 + `def.cat-equivalence` 范畴等价 + `def.quotient-set` 商集与等价类 + `ax.choice` 选择公理 + `def.order-preserving` 保序映射 → `prop.preorder-as-category` 预序集就是「Hom 至多一元」的小范畴

令 $x\to y$ 在 $x\le y$ 时恰有一个，否则不存在。自反性与传递性给出恒等及复合，唯一性保证范畴公理。反过来，小薄范畴以存在箭头定义预序，按此构造可恢复原范畴至同构。每个保序映射唯一延拓成函子，每个函子的对象映射也必保序，且此对应保持恒等与复合。这就给出全忠实性。本质像由同构于某个预序集的小范畴组成，而与薄范畴同构的范畴仍是薄的，所以本质像恰是全部小薄范畴。这里薄范畴指每对对象之间至多有一个态射的范畴。

> 续见 proofs/imp.preorder-as-category.2.md
