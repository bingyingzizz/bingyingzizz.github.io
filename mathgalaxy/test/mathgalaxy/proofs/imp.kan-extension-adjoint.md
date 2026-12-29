# 把 Kan 延拓读作泛箭头
`imp.kan-extension-adjoint` · 推出 · strong 边 · 根 `../`

`def.kan-extension` Kan 延拓 + `def.universal-arrow` 泛箭头 + `prop.adjunction-universal-arrows` 泛箭头与伴随 + `ax.choice` 选择公理 → `prop.kan-extension-adjoint` Kan 延拓与伴随的存在性

因 $\mathcal C,\mathcal C'$ 小而 $\mathcal D$ 局部小，两个函子范畴都局部小。固定 $F:\mathcal C\to\mathcal D$。按 `def.kan-extension`，$(p_{!}F,\eta_F)$ 是 $F$ 沿 $p$ 的左 Kan 延拓，当且仅当对每个 $G:\mathcal C'\to\mathcal D$，每个自然变换 $\gamma:F\to p^{-1}G$ 都恰由一个自然变换 $u:p_{!}F\to G$ 按
$$\gamma=(p^{-1}u)\circ\eta_F$$
给出。这正是说 $(p_{!}F,\eta_F)$ 是从对象 $F$ 到函子 $p^{-1}$ 的泛箭头。

> 续见 proofs/imp.kan-extension-adjoint.2.md
