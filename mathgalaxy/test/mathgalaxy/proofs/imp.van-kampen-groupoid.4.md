# 把道路切成小段，再沿小方格比较道路同伦
`imp.van-kampen-groupoid` · 推出 · strong 边 · 根 `../`

`prop.fundamental-groupoid-functor` 基本群胚的函子性 + `def.fundamental-groupoid` 基本群胚 + `def.groupoid` 群胚 + `def.functor` 函子 + `lem.path-product` 道路拼接的算律 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.lebesgue-number` Lebesgue 数引理 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.van-kampen-groupoid` 群胚版 van Kampen 定理

**切分道路。** 设 $\alpha$ 是 $X$ 中的道路。由 `cor.heine-borel`，$[0,1]$ 紧。对开覆盖 $\{\alpha^{-1}(U),\alpha^{-1}(V)\}$ 用 `lem.lebesgue-number`，得到分割 $0=t_0<t_1<\cdots<t_n=1$，使每个 $\alpha([t_{k-1},t_k])$ 包含在 $U$ 或 $V$ 中。令 $\alpha_k(s)=\alpha((1-s)t_{k-1}+st_k)$。依次拼接 $\alpha_1,\ldots,\alpha_n$ 所得的道路是 $\alpha$ 与一个固定 $0,1$ 的连续映射 $[0,1]\to[0,1]$ 的复合，由 `lem.path-product` 的重参数化一条，在 $\Pi_1(X)$ 中


> 续见 proofs/imp.van-kampen-groupoid.5.md
