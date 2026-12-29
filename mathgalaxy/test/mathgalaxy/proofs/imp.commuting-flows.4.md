# 由流不变性得到积分曲线，再对局部交换式求导
`imp.commuting-flows` · 推出 · strong 边 · 根 `../`

`prop.lie-derivative-laws` Lie 导数的张量运算律与交换子公式 + `prop.flow-lie-derivative` 沿流拉回的时间导数 + `thm.flow-local` 局部流 + `prop.differential-chain-rule` 切映射的链式法则 + `thm.maximal-flow` 极大流定理 + `def.tensor-pullback` 张量场的拉回 → `prop.commuting-flows` 交换向量场与流

**(4) 推出 (1)。** 取 $p$ 及 (4) 中的 $U,\varepsilon$。对 $|s|<\varepsilon$，将 $\varphi_s(\psi_t(p))=\psi_t(\varphi_s(p))$ 在 $t=0$ 处对 $t$ 求导，得 $(\mathrm d\varphi_s)_p(Y_p)=Y_{\varphi_s(p)}$，即 $(\varphi_s^*Y)_p=Y_p$。再在 $s=0$ 处求导，得 $(\mathcal L_XY)_p=[X,Y]_p=0$。

若两个场都完备，则所有复合处处有定义。由 (1) 推出 (3) 时取 $J=K=\mathbb R$，即得整体交换性。反过来，整体交换性蕴含 (4)，从而得 (1)。∎
