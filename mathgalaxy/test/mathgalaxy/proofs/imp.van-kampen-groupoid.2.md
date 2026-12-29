# 把道路切成小段，再沿小方格比较道路同伦
`imp.van-kampen-groupoid` · 推出 · strong 边 · 根 `../`

`prop.fundamental-groupoid-functor` 基本群胚的函子性 + `def.fundamental-groupoid` 基本群胚 + `def.groupoid` 群胚 + `def.functor` 函子 + `lem.path-product` 道路拼接的算律 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.lebesgue-number` Lebesgue 数引理 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.van-kampen-groupoid` 群胚版 van Kampen 定理

**小段上的值。** 对 $x\in X$，在 $x\in U$ 时令 $F(x)=A(x)$，在 $x\in V$ 时令 $F(x)=B(x)$。相容条件保证 $x\in W$ 时两者相同。若道路 $\sigma$ 的像包含在 $U$ 中，令 $\varphi(\sigma)=A([\sigma])$。若像包含在 $V$ 中，令 $\varphi(\sigma)=B([\sigma])$。像同时包含在两者中时，$\sigma$ 是 $W$ 中的道路，由相容条件两个值仍相同。因为 $A,B$ 是函子，$\varphi$ 有下面三条性质，其中的道路和同伦都在同一个开集 $U$ 或 $V$ 内。

> 续见 proofs/imp.van-kampen-groupoid.3.md
