# 由流不变性得到积分曲线，再对局部交换式求导
`imp.commuting-flows` · 推出 · strong 边 · 根 `../`

`prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式 + `prop.flow-lie-derivative` 沿流拉回的时间导数 + `thm.flow-local` 局部流 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.maximal-flow` 极大流定理 + `def.tensor-pullback` 张量场的拉回 → `prop.commuting-flows` 交换向量场与流

**(2) 推出 (3)。** 固定 $s\in J$，令 $c(t)=\varphi_s(\psi_t(p))$，$t\in K$。取 $t=0$ 知 $\varphi_s(p)$ 有定义，且 $c(0)=\varphi_s(p)$。由链式法则和 (2)，
$$c'(t)=(\mathrm d\varphi_s)_{\psi_t(p)}\bigl(Y_{\psi_t(p)}\bigr)=Y_{c(t)}.$$
所以 $c$ 是 $Y$ 从 $\varphi_s(p)$ 出发、定义在 $K$ 上的积分曲线。由 `thm.maximal-flow` 的平移性质和 `thm.flow-local` 的唯一性，$\psi_t(\varphi_s(p))$ 对 $t\in K$ 有定义，并等于 $c(t)$。

> 续见 proofs/imp.commuting-flows.3.md
