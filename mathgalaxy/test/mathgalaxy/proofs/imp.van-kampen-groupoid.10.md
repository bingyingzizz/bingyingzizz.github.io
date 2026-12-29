# 把道路切成小段，再沿小方格比较道路同伦
`imp.van-kampen-groupoid` · 推出 · strong 边 · 根 `../`

`prop.fundamental-groupoid-functor` 基本群胚的函子性 + `def.fundamental-groupoid` 基本群胚 + `def.groupoid` 群胚 + `def.functor` 函子 + `lem.path-product` 道路拼接的算律 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.lebesgue-number` Lebesgue 数引理 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.van-kampen-groupoid` 群胚版 van Kampen 定理

$$\varphi(c_{N,l})\circ\Phi(\beta_{l-1})=\Phi(\beta_l)\circ\varphi(c_{0,l}).$$
$H$ 固定两端，所以 $c_{0,l}$ 与 $c_{N,l}$ 都是常值道路，它们的值是恒等态射。于是 $\Phi(\beta_{l-1})=\Phi(\beta_l)$。从 $\beta_0=\alpha$ 到 $\beta_N=\beta$ 逐行比较，得 $\Phi(\alpha)=\Phi(\beta)$。

> 续见 proofs/imp.van-kampen-groupoid.11.md
