# 把道路切成小段，再沿小方格比较道路同伦
`imp.van-kampen-groupoid` · 推出 · strong 边 · 根 `../`

`prop.fundamental-groupoid-functor` 基本群胚的函子性 + `def.fundamental-groupoid` 基本群胚 + `def.groupoid` 群胚 + `def.functor` 函子 + `lem.path-product` 道路拼接的算律 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.lebesgue-number` Lebesgue 数引理 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.van-kampen-groupoid` 群胚版 van Kampen 定理

**唯一性。** 若函子 $F$ 满足要求，它在每个 $[\alpha_k]$ 上的值必为 $\varphi(\alpha_k)$，在对象上的值也已确定。因此只能有
$$F([\alpha])=\Phi(\alpha):=\varphi(\alpha_n)\circ\cdots\circ\varphi(\alpha_1).$$

> 续见 proofs/imp.van-kampen-groupoid.7.md
