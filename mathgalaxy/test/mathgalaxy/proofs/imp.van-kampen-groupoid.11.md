# 把道路切成小段，再沿小方格比较道路同伦
`imp.van-kampen-groupoid` · 推出 · strong 边 · 根 `../`

`prop.fundamental-groupoid-functor` 基本群胚的函子性 + `def.fundamental-groupoid` 基本群胚 + `def.groupoid` 群胚 + `def.functor` 函子 + `lem.path-product` 道路拼接的算律 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.lebesgue-number` Lebesgue 数引理 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.van-kampen-groupoid` 群胚版 van Kampen 定理

**存在性。** 因此可在态射上定义 $F([\alpha])=\Phi(\alpha)$。常值道路本身就是一小段，故 $F$ 保持恒等态射。对首尾相接的 $\alpha,\beta$，取 $\alpha*\beta$ 的一个以 $1/2$ 为分点的分割，它的前后两半分别给出 $\alpha$ 和 $\beta$ 的分割，各小段也相同，故 $\Phi(\alpha*\beta)=\Phi(\beta)\circ\Phi(\alpha)$，即 $F([\beta]\circ[\alpha])=F([\beta])\circ F([\alpha])$。所以 $F$ 是函子。$U$ 中的道路可以不分割，此时 $\Phi(\alpha)=A([\alpha])$，故 

> 续见 proofs/imp.van-kampen-groupoid.12.md
