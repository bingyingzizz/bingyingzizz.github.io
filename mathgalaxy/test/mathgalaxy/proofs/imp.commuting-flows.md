# 由流不变性得到积分曲线，再对局部交换式求导
`imp.commuting-flows` · 推出 · strong 边 · 根 `../`

`prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式 + `prop.flow-lie-derivative` 沿流拉回的时间导数 + `thm.flow-local` 局部流 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.maximal-flow` 极大流定理 + `def.tensor-pullback` 张量场的拉回 → `prop.commuting-flows` 交换向量场与流

**(1) 与 (2) 等价。** 由 `prop.lie-derivative-laws`，$\mathcal L_XY=[X,Y]$。向量场沿流的拉回为 $(\varphi_s^*Y)_p=(\mathrm d\varphi_s)_p^{-1}(Y_{\varphi_s(p)})$，所以 (2) 就是 $\varphi_s^*Y=Y$ 在 $\varphi_s$ 的定义域上成立。由 `prop.flow-lie-derivative`，它等价于 $\mathcal L_XY=0$。

> 续见 proofs/imp.commuting-flows.2.md
