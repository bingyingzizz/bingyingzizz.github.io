# 把道路切成小段，再沿小方格比较道路同伦
`imp.van-kampen-groupoid` · 推出 · strong 边 · 根 `../`

`prop.fundamental-groupoid-functor` 基本群胚的函子性 + `def.fundamental-groupoid` 基本群胚 + `def.groupoid` 群胚 + `def.functor` 函子 + `lem.path-product` 道路拼接的算律 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.lebesgue-number` Lebesgue 数引理 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.van-kampen-groupoid` 群胚版 van Kampen 定理

）为 $H$ 沿横坐标 $k/N$ 处第 $l$ 段竖边从下到上给出的道路。方格 $Q_{k,l}$ 是凸集，先走底边再走右边，与先走左边再走顶边，可由直线插值定端同伦。与 $H$ 复合后，这段同伦落在含 $H(Q_{k,l})$ 的那个开集内，故
$$\varphi(c_{k,l})\circ\varphi(b_{k,l-1})=\varphi(b_{k,l})\circ\varphi(c_{k-1,l}).$$
记 $\beta_l(t)=H(t,l/N)$，则 $\Phi(\beta_l)=\varphi(b_{N,l})\circ\cdots\circ\varphi(b_{1,l})$。对 $k=N,N-1,\ldots,1$ 依次用上式，得


> 续见 proofs/imp.van-kampen-groupoid.10.md
