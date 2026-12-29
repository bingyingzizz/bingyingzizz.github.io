# 由流不变性得到积分曲线，再对局部交换式求导
`imp.commuting-flows` · 推出 · strong 边 · 根 `../`

`prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式 + `prop.flow-lie-derivative` 沿流拉回的时间导数 + `thm.flow-local` 局部流 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.maximal-flow` 极大流定理 + `def.tensor-pullback` 张量场的拉回 → `prop.commuting-flows` 交换向量场与流

**(3) 推出 (4)。** 两个极大流的定义域都开，流又连续，所以使 $\varphi_s(\psi_t(q))$ 有定义的 $(s,t,q)$ 组成 $\mathbb R\times\mathbb R\times M$ 的开集，它含有 $(0,0,p)$。因此有 $p$ 的开邻域 $U$ 和 $\varepsilon>0$，使 $(-\varepsilon,\varepsilon)^2\times U$ 含于其中。对每个 $q\in U$，取 $J=K=(-\varepsilon,\varepsilon)$ 应用 (3)。

> 续见 proofs/imp.commuting-flows.4.md
