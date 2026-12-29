# 换元积分　`prop.integration-substitution`　·　说明
根 `../`

⭐ 它是**链式法则反着写**：$\frac{d}{dt}F(\varphi(t)) = F'(\varphi(t))\varphi'(t)$，两边用 Newton–Leibniz 即可。

所以换元公式没有独立的内容，它只是把复合求导搬过去。

⚠ $\varphi$ 不必单调：公式里的上下限按 $\varphi(\alpha)$、$\varphi(\beta)$ 取值，若 $\varphi(\beta) < \varphi(\alpha)$ 积分换限时自然变号（这正是约定 $\int_b^a = -\int_a^b$ 的用处）。

⚠ 「$\varphi'$ 连续」是充分条件而非必要：$\varphi$ 单调可导、$\varphi'$ 可积即可。
