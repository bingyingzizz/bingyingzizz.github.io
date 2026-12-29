# 递归定理 + 替换公理 $\implies$ 每个良序集有唯一序型
`imp.wellorder-ordinal` · 推出 · strong 边 · 根 `../`

`thm.recursion-wellorder` 超限递归 + `ax.repl` 替换公理模式 + `thm.noself` 无自属集合 + `thm.ordinal-trichotomy` 序数可比 + `lem.wellorder-initial-segment` 良序的初始段引理 → `thm.wellorder-ordinal` 良序集的序型

由**三歧性**，$\alpha \in \beta$、$\alpha = \beta$、$\beta \in \alpha$ 恰有一个成立。

若 $\alpha \in \beta$：由 $\beta$ 传递得 $\alpha \subseteq \beta$，且 $\alpha = \{ x \in \beta : x \in \alpha \}$ 是 $\beta$ 的**真**初始段。

于是 $\beta$ 与自己的真初始段 $\alpha$ 序同构，违反良序的初始段引理。

故 $\alpha \notin \beta$；

交换 $\alpha, \beta$ 同理得 $\beta \notin \alpha$。

于是只能 $\alpha = \beta$。
∎

> 整个证明只用 **ZF**（递归定理 + 替换公理 + 三歧性），不要选择公理。这正是 Hartogs 定理能在 ZF 里成立的原因之一。
