# 把道路切成小段，再沿小方格比较道路同伦
`imp.van-kampen-groupoid` · 推出 · strong 边 · 根 `../`

`prop.fundamental-groupoid-functor` 基本群胚的函子性 + `def.fundamental-groupoid` 基本群胚 + `def.groupoid` 群胚 + `def.functor` 函子 + `lem.path-product` 道路拼接的算律 + `def.path-homotopy` 道路同伦 + `cor.heine-borel` 有界闭 ⟺ 紧（ℝⁿ） + `lem.lebesgue-number` Lebesgue 数引理 + `def.fibered-product` 纤维积 / 纤维余积 → `thm.van-kampen-groupoid` 群胚版 van Kampen 定理

**与代表无关。** 设 $H:[0,1]^2\to X$ 是从 $\alpha$ 到 $\beta$ 的道路同伦。参数方块紧，对开覆盖 $\{H^{-1}(U),H^{-1}(V)\}$ 用 `lem.lebesgue-number`，可取 $N$，使边长为 $1/N$ 的每个闭小方格都被 $H$ 映入 $U$ 或 $V$。记第 $k$ 列、第 $l$ 行的小方格为
$$Q_{k,l}=\left[\tfrac{k-1}N,\tfrac kN\right]\times\left[\tfrac{l-1}N,\tfrac lN\right],\qquad 1\le k,l\le N.$$
令 $b_{k,l}$（$0\le l\le N$）为 $H$ 沿高度 $l/N$ 处第 $k$ 段横边从左到右给出的道路，$c_{k,l}$（$0\le k\le N$

> 续见 proofs/imp.van-kampen-groupoid.9.md
