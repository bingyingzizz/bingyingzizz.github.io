# 把道路切成小段，再沿小方格比较道路同伦
`imp.van-kampen-groupoid` · 推出 · strong 边 · 根 `../`

`prop.fundamental-groupoid-functor` 基本群胚的函子性 + `def.fundamental-groupoid` 基本群胚 + `def.groupoid` 群胚 + `def.functor` 函子 + `lem.path-product` 道路拼接的算律 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.lebesgue-number` Lebesgue 数引理 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.van-kampen-groupoid` 群胚版 van Kampen 定理

**与分割无关。** 在 $[t_{k-1},t_k]$ 中插入一个分点，把 $\alpha_k$ 分为 $\alpha_k'$ 和 $\alpha_k''$。同样由重参数化，在含 $\alpha_k$ 的像的那个开集内有 $\alpha_k\simeq_p\alpha_k'*\alpha_k''$，故 $\varphi(\alpha_k)=\varphi(\alpha_k'')\circ\varphi(\alpha_k')$，$\Phi(\alpha)$ 不变。任意两个分割有公共加细，所以 $\Phi(\alpha)$ 与分割无关。

> 续见 proofs/imp.van-kampen-groupoid.8.md
