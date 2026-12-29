# 按字典序挑单项式，对序数超限归纳
`imp.csz-free` · 推出 · strong 边 · 根 `../`

`def.profinite` 投射有限空间 + `thm.wellordering` 良序定理 + `def.wellorder` 良序集 + `thm.wellorder-ordinal` 良序集的序型 + `thm.ordinal-induction` 序数上的超限归纳 + `thm.stone-profinite` Stone ⟺ 投射有限 + `def.quotient-topology` 商拓扑 → `thm.csz-free` 整值连续函数群的自由性

不含 $e_{\mu}$ 的单项式都小于含 $e_{\mu}$ 的单项式 $e_{\mu} m$，且 $\delta(e_{\mu} m) = m|_{S'}$。因此 $E(S)$ 中不含 $e_{\mu}$ 的部分正是 $E(S_{\mu})$。若 $e_{\mu} m \in E(S)$，则 $m \in E(S')$：否则 $m|_{S'} = \sum c_{k} m_{k}|_{S'}$（$m_{k} < m$），函数 $e_{\mu}(m - \sum c_{k} m_{k})$ 在 $\delta$ 下为零，故是不含 $e_{\mu}$ 的单项式的组合，从而 $e_{\mu} m$ 由更小的单项式表出。

> 续见 proofs/imp.csz-free.5.md
